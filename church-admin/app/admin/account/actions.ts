"use server";

import { redirect } from "next/navigation";
import { getSession, findAdminById, verifyPassword, updatePassword } from "@/lib/auth";

export async function changePassword(formData: FormData) {
  const session = await getSession();
  if (!session) redirect("/login");

  const currentPassword = String(formData.get("current_password") || "");
  const newPassword = String(formData.get("new_password") || "");
  const confirmPassword = String(formData.get("confirm_password") || "");

  const user = await findAdminById(session.userId);
  if (!user) redirect("/login");

  const valid = await verifyPassword(currentPassword, user.password_hash);
  if (!valid) {
    redirect("/admin/account?error=wrong-current");
  }

  if (newPassword.length < 8) {
    redirect("/admin/account?error=too-short");
  }

  if (newPassword !== confirmPassword) {
    redirect("/admin/account?error=mismatch");
  }

  await updatePassword(user.id, newPassword);
  redirect("/admin/account?updated=1");
}
