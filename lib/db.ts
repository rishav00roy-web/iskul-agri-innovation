import "server-only";
import mysql from "mysql2/promise";
import { DEMO_INSTITUTIONS, DEMO_STUDENTS } from "@/lib/demo";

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

/** Creates the tables, adds any missing demo institutions, and seeds the demo students the first time. */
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
  // Names are unique, so demo institutions added to the list later are inserted on the next start.
  await p.query("INSERT IGNORE INTO demo_institutions (name,type,district,students,is_demo) VALUES ?", [DEMO_INSTITUTIONS.map((i) => [i.name, i.type, i.district, i.students, 1])]);
  const [[{ n }]] = await p.query<mysql.RowDataPacket[]>("SELECT COUNT(*) AS n FROM demo_students");
  if (n === 0) {
    await p.query("INSERT INTO demo_students (name,institution,type,cls,programme,age,aadhaar_last4,is_demo) VALUES ?", [DEMO_STUDENTS.map((s) => [s.name, s.institution, s.type, s.cls, s.programme, s.age, s.aadhaar.slice(-4), 1])]);
  }
}
