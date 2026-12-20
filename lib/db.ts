import "server-only";
import mysql from "mysql2/promise";

/** MySQL on the same Hostinger server. Credentials come only from environment variables. */
let pool: mysql.Pool | null = null;
let ready: Promise<void> | null = null;

export const dbConfigured = () => !!(process.env.DB_NAME && process.env.DB_USER && process.env.DB_PASSWORD);

export function db() {
  pool ??= mysql.createPool({
    host: process.env.DB_HOST || "127.0.0.1", port: 3306,
    database: process.env.DB_NAME, user: process.env.DB_USER, password: process.env.DB_PASSWORD,
    connectionLimit: 4, charset: "utf8mb4",
  });
  ready ??= init(pool).catch((e) => { ready = null; throw e; });
  return ready.then(() => pool!);
}

/** Creates the tables. Old seeded demo rows (is_demo = 1) stay in the database but are never shown or used. */
async function init(p: mysql.Pool) {
  await p.query(`CREATE TABLE IF NOT EXISTS demo_institutions (
    id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(160) NOT NULL UNIQUE, type VARCHAR(20) NOT NULL,
    district VARCHAR(80) NOT NULL, students INT NOT NULL DEFAULT 0, is_demo TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP) CHARACTER SET utf8mb4`);
  await p.query(`CREATE TABLE IF NOT EXISTS demo_students (
    id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL, institution VARCHAR(160) NOT NULL,
    type VARCHAR(20) NOT NULL, cls VARCHAR(80) NOT NULL, programme VARCHAR(60) NOT NULL, age VARCHAR(20) NOT NULL,
    aadhaar_last4 CHAR(4) NULL, is_demo TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP) CHARACTER SET utf8mb4`);
  await p.query(`CREATE TABLE IF NOT EXISTS demo_teachers (
    id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL, subjects VARCHAR(160) NOT NULL,
    qualification VARCHAR(60) NOT NULL, experience VARCHAR(30) NOT NULL, institution VARCHAR(160) NOT NULL DEFAULT '',
    district VARCHAR(80) NOT NULL, is_demo TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP) CHARACTER SET utf8mb4`);
  // Secure store for teacher identity data. Every *_enc column is AES-256-GCM ciphertext (see lib/vault.ts).
  await p.query(`CREATE TABLE IF NOT EXISTS teacher_vault (
    teacher_id INT PRIMARY KEY, aadhaar_enc VARBINARY(128) NOT NULL, pan_enc VARBINARY(128) NOT NULL,
    phone_enc VARBINARY(128) NOT NULL, whatsapp_enc VARBINARY(128) NOT NULL, state VARCHAR(80) NOT NULL DEFAULT '',
    areas VARCHAR(255) NOT NULL DEFAULT '', pincode CHAR(6) NOT NULL DEFAULT '', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP) CHARACTER SET utf8mb4`);
  // Every other answer and every upload on the institution and student forms, encrypted like the teacher vault.
  // kind is "institution" or "student"; signup_id is the row id in demo_institutions or demo_students.
  await p.query(`CREATE TABLE IF NOT EXISTS signup_details (
    id INT AUTO_INCREMENT PRIMARY KEY, kind VARCHAR(20) NOT NULL, signup_id INT NOT NULL, details_enc MEDIUMBLOB NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, INDEX (kind, signup_id)) CHARACTER SET utf8mb4`);
  await p.query(`CREATE TABLE IF NOT EXISTS signup_docs (
    id INT AUTO_INCREMENT PRIMARY KEY, kind VARCHAR(20) NOT NULL, signup_id INT NOT NULL, field VARCHAR(20) NOT NULL, mime VARCHAR(40) NOT NULL,
    data_enc LONGBLOB NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, INDEX (kind, signup_id)) CHARACTER SET utf8mb4`);
  // Data fixes, safe to run on every start. Test sign-ups (names starting "TEST ") are hidden like the old demo rows, not deleted.
  await p.query("UPDATE demo_institutions SET is_demo = 1 WHERE is_demo = 0 AND name LIKE 'TEST %'");
  await p.query("UPDATE demo_students SET is_demo = 1 WHERE is_demo = 0 AND (name LIKE 'TEST %' OR institution LIKE 'TEST %')");
  // 20 Dec 2026: a test sign-up sent by mistake while testing the main site's forms. Hidden like the other test rows.
  await p.query("UPDATE demo_institutions SET is_demo = 1 WHERE is_demo = 0 AND name = 'Main Site Test High School' AND district = 'Nagaon'");
  // 18 Dec 2026: correct the name of the first school that signed up (and its students' records).
  for (const [from, to] of [["Kalyani balya Bhawani", "Kalyani Balya Bhawan Senior Secondary School"]]) {
    await p.query("UPDATE demo_institutions SET name = ? WHERE name = ?", [to, from]).catch((e: { errno?: number }) => { if (e?.errno !== 1062) throw e; });
    await p.query("UPDATE demo_students SET institution = ? WHERE institution = ?", [to, from]);
  }
  // Tables made before the PIN code field existed get the column once (1060 = it is already there).
  await p.query("ALTER TABLE teacher_vault ADD COLUMN pincode CHAR(6) NOT NULL DEFAULT '' AFTER areas").catch((e: { errno?: number }) => { if (e?.errno !== 1060) throw e; });
  await p.query(`CREATE TABLE IF NOT EXISTS teacher_docs (
    id INT AUTO_INCREMENT PRIMARY KEY, teacher_id INT NOT NULL, kind VARCHAR(20) NOT NULL, mime VARCHAR(40) NOT NULL,
    data_enc LONGBLOB NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, INDEX (teacher_id)) CHARACTER SET utf8mb4`);
  // Which website a sign-up came from: "main" (iskulindia.org) or "agri" (agri.iskulindia.org). Added 20 Dec 2026 (1060 = already there).
  for (const t of ["demo_institutions", "demo_students", "demo_teachers"])
    await p.query(`ALTER TABLE ${t} ADD COLUMN site VARCHAR(10) NOT NULL DEFAULT ''`).catch((e: { errno?: number }) => { if (e?.errno !== 1060) throw e; });
  // Older rows: only AGRIKUL's forms saved the full answers, and only the main site has a teacher form. The rest stay unknown ('').
  await p.query("UPDATE demo_institutions x SET site = 'agri' WHERE site = '' AND EXISTS (SELECT 1 FROM signup_details d WHERE d.kind = 'institution' AND d.signup_id = x.id)");
  await p.query("UPDATE demo_students x SET site = 'agri' WHERE site = '' AND EXISTS (SELECT 1 FROM signup_details d WHERE d.kind = 'student' AND d.signup_id = x.id)");
  await p.query("UPDATE demo_teachers SET site = 'main' WHERE site = ''");
  // Admin panel (/admin/). See lib/admin.ts. pw_hash is scrypt, never the password; ver changes with each new password.
  await p.query(`CREATE TABLE IF NOT EXISTS admins (
    email VARCHAR(160) PRIMARY KEY, pw_hash VARCHAR(255) NOT NULL, ver INT NOT NULL DEFAULT 1, must_change TINYINT(1) NOT NULL DEFAULT 1,
    active TINYINT(1) NOT NULL DEFAULT 1, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, last_login TIMESTAMP NULL) CHARACTER SET utf8mb4`);
  // First admin, added once. The starting password was given to its owner privately and must be changed at first login.
  await p.query("INSERT IGNORE INTO admins (email, pw_hash, must_change) VALUES (?, ?, 1)", ["rishav00roy@gmail.com",
    "scrypt$16384$8$1$rM5VhI9H46P615dPYXIHdA==$quIfi1ux+wwXNp4aKjMfym/0u3EASWdfduI9LUvaYZsNejo3qjcUxS9oKI3ULfNEaneH2iJnYVD0zrU1Bmn0XA=="]);
  // Optional end date for an account, in UTC (NULL = no end). 1060 = the column is already there.
  await p.query("ALTER TABLE admins ADD COLUMN expires_at DATETIME NULL").catch((e: { errno?: number }) => { if (e?.errno !== 1060) throw e; });
  // Helper account Claude uses, only with Rishav's OK, for a one-off task (20 Dec: add a student's documents; later 20 Dec:
  // download the sign-up lists). Each use sets a new password and a short end date (UTC); it cannot log in after that.
  await p.query("INSERT INTO admins (email, pw_hash, must_change, expires_at) VALUES (?, ?, 0, '2026-12-20 20:40:00') ON DUPLICATE KEY UPDATE pw_hash = VALUES(pw_hash), expires_at = VALUES(expires_at)",
    ["claude-helper@iskulindia.org", "scrypt$16384$8$1$aeP1E5kcLGkvNq7aLaZKEg==$sXVtJ47RC5qDKc4LJ+qNA9k4xbruXrk55eU8ZgQgnXI0s1mEL84It+qJLkT7P1fq8P+0a9u1KgTc6CmP6Npmdg=="]);
  // Review status and a private note for each sign-up. kind is "institution", "student" or "teacher". No row = "New".
  await p.query(`CREATE TABLE IF NOT EXISTS signup_status (
    kind VARCHAR(20) NOT NULL, signup_id INT NOT NULL, status VARCHAR(20) NOT NULL DEFAULT 'New', note VARCHAR(500) NOT NULL DEFAULT '',
    updated_by VARCHAR(160) NOT NULL DEFAULT '', updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (kind, signup_id)) CHARACTER SET utf8mb4`);
  await p.query(`CREATE TABLE IF NOT EXISTS admin_log (
    id INT AUTO_INCREMENT PRIMARY KEY, admin_email VARCHAR(160) NOT NULL, action VARCHAR(40) NOT NULL, target VARCHAR(120) NOT NULL DEFAULT '',
    ip VARCHAR(64) NOT NULL DEFAULT '', at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, INDEX (at)) CHARACTER SET utf8mb4`);
}
