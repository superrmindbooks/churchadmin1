"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSermon, updateSermon, deleteSermon } from "@/lib/data";

function readSermonForm(formData: FormData) {
  return {
    title: String(formData.get("title") || "").trim(),
    speaker: String(formData.get("speaker") || "").trim(),
    series: String(formData.get("series") || "").trim(),
    sermon_date: String(formData.get("sermon_date") || ""),
    media_url: String(formData.get("media_url") || "").trim(),
    media_type: String(formData.get("media_type") || "video"),
    description: String(formData.get("description") || "").trim(),
  };
}

export async function createSermonAction(formData: FormData) {
  await createSermon(readSermonForm(formData));
  revalidatePath("/", "layout");
  redirect("/admin/sermons?created=1");
}

export async function updateSermonAction(id: number, formData: FormData) {
  await updateSermon(id, readSermonForm(formData));
  revalidatePath("/", "layout");
  redirect("/admin/sermons?updated=1");
}

export async function deleteSermonAction(formData: FormData) {
  const id = Number(formData.get("id"));
  await deleteSermon(id);
  revalidatePath("/", "layout");
  redirect("/admin/sermons?deleted=1");
}
