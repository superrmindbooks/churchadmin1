"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createMinistry, updateMinistry, deleteMinistry } from "@/lib/data";

function readMinistryForm(formData: FormData) {
  return {
    name: String(formData.get("name") || "").trim(),
    category: String(formData.get("category") || "General").trim() || "General",
    description: String(formData.get("description") || "").trim(),
    contact_info: String(formData.get("contact_info") || "").trim(),
  };
}

export async function createMinistryAction(formData: FormData) {
  await createMinistry(readMinistryForm(formData));
  revalidatePath("/", "layout");
  redirect("/admin/ministries?created=1");
}

export async function updateMinistryAction(id: number, formData: FormData) {
  await updateMinistry(id, readMinistryForm(formData));
  revalidatePath("/", "layout");
  redirect("/admin/ministries?updated=1");
}

export async function deleteMinistryAction(formData: FormData) {
  const id = Number(formData.get("id"));
  await deleteMinistry(id);
  revalidatePath("/", "layout");
  redirect("/admin/ministries?deleted=1");
}
