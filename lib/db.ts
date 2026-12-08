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
}
