import bcrypt from "bcryptjs";
import { getDb } from "./db";

export type AdminUser = {
  id: number;
  email: string;
  password_hash: string;
};

export async function findAdminByEmail(email: string): Promise<AdminUser | undefined> {
  const db = await getDb();
  const row = await db
    .prepare("SELECT * FROM admin_users WHERE email = ?")
    .bind(email.toLowerCase().trim())
    .first<AdminUser>();
  return row ?? undefined;
}

export async function countAdmins(): Promise<number> {
  const db = await getDb();
  const row = await db
    .prepare("SELECT COUNT(*) as count FROM admin_users")
    .first<{ count: number }>();
  return row?.count ?? 0;
}

export async function verifyPassword(plainPassword: string, hash: string) {
  return bcrypt.compare(plainPassword, hash);
}

export async function hashPassword(plainPassword: string) {
  return bcrypt.hash(plainPassword, 12);
}

export async function updatePassword(userId: number, newPlainPassword: string) {
  const db = await getDb();
  const hash = await hashPassword(newPlainPassword);
  await db.prepare("UPDATE admin_users SET password_hash = ? WHERE id = ?").bind(hash, userId).run();
}

export async function findAdminById(id: number): Promise<AdminUser | undefined> {
  const db = await getDb();
  const row = await db.prepare("SELECT * FROM admin_users WHERE id = ?").bind(id).first<AdminUser>();
  return row ?? undefined;
}

export { getSession, createSession, destroySession } from "./session";
