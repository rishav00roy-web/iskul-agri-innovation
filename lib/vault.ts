import "server-only";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

/**
 * Encryption for identity data (Aadhaar, PAN, phone numbers, ID images).
 * AES-256-GCM. The key is VAULT_KEY: 32 random bytes, base64, set only as a server environment variable.
 * Generate one with: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
 * Losing the key makes the stored data unreadable; keep a copy somewhere safe, offline.
 * Stored format: 12-byte IV | 16-byte auth tag | ciphertext.
 */
const key = () => {
  const k = Buffer.from(process.env.VAULT_KEY ?? "", "base64");
  if (k.length !== 32) throw new Error("VAULT_KEY must be 32 bytes, base64");
  return k;
};

export const vaultConfigured = () => Buffer.from(process.env.VAULT_KEY ?? "", "base64").length === 32;

export function seal(data: Buffer | string): Buffer {
  const iv = randomBytes(12), c = createCipheriv("aes-256-gcm", key(), iv);
  const ct = Buffer.concat([c.update(typeof data === "string" ? Buffer.from(data, "utf8") : data), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), ct]);
}

/** For a future admin tool only. Nothing in the website reads the vault back. */
export function open(blob: Buffer): Buffer {
  const d = createDecipheriv("aes-256-gcm", key(), blob.subarray(0, 12));
  d.setAuthTag(blob.subarray(12, 28));
  return Buffer.concat([d.update(blob.subarray(28)), d.final()]);
}
