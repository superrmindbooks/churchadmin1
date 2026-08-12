"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createStaffMember, updateStaffMember, deleteStaffMember } from "@/lib/data";

function readStaffForm(formData: FormData) {
  return {
    name: String(formData.get("name") || "").trim(),
    role: String(formData.get("role") || "").trim(),
    bio: String(formData.get("bio") || "").trim(),
    photo_url: String(formData.get("photo_url") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    sort_order: Number(formData.get("sort_order") || 0),
  };
}

export async function createStaffAction(formData: FormData) {
  await createStaffMember(readStaffForm(formData));
  revalidatePath("/", "layout");
  redirect("/admin/staff?created=1");
}

export async function updateStaffAction(id: number, formData: FormData) {
  await updateStaffMember(id, readStaffForm(formData));
  revalidatePath("/", "layout");
  redirect("/admin/staff?updated=1");
}

export async function deleteStaffAction(formData: FormData) {
  const id = Number(formData.get("id"));
  await deleteStaffMember(id);
  revalidatePath("/", "layout");
  redirect("/admin/staff?deleted=1");
}
