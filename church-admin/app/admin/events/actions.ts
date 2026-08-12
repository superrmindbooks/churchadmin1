"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createEvent, updateEvent, deleteEvent } from "@/lib/data";

function readEventForm(formData: FormData) {
  return {
    title: String(formData.get("title") || "").trim(),
    description: String(formData.get("description") || "").trim(),
    starts_at: String(formData.get("starts_at") || ""),
    location: String(formData.get("location") || "").trim(),
    category: String(formData.get("category") || "General").trim() || "General",
  };
}

export async function createEventAction(formData: FormData) {
  await createEvent(readEventForm(formData));
  revalidatePath("/", "layout");
  redirect("/admin/events?created=1");
}

export async function updateEventAction(id: number, formData: FormData) {
  await updateEvent(id, readEventForm(formData));
  revalidatePath("/", "layout");
  redirect("/admin/events?updated=1");
}

export async function deleteEventAction(formData: FormData) {
  const id = Number(formData.get("id"));
  await deleteEvent(id);
  revalidatePath("/", "layout");
  redirect("/admin/events?deleted=1");
}
