"use server";

import { redirect } from "next/navigation";
import { findAdminByEmail, verifyPassword, createSession } from "@/lib/auth";

export async function login(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const next = String(formData.get("next") || "/admin");

  const user = await findAdminByEmail(email);

  // Always run a comparison even if no user was found, so that the response
  // time doesn't reveal whether an email address exists in the system.
  const validPassword = user
    ? await verifyPassword(password, user.password_hash)
    : await verifyPassword(password, "$2a$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinva");

  if (!user || !validPassword) {
    redirect(`/login?error=1&next=${encodeURIComponent(next)}`);
  }

  await createSession(user.id, user.email);
  redirect(next.startsWith("/") ? next : "/admin");
}
