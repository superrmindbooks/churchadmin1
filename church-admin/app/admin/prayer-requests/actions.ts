"use server";

import { revalidatePath } from "next/cache";
import { markPrayerRequestStatus, deletePrayerRequest } from "@/lib/data";

export async function markReadAction(formData: FormData) {
  const id = Number(formData.get("id"));
  await markPrayerRequestStatus(id, "read");
  revalidatePath("/admin/prayer-requests");
}

export async function deletePrayerRequestAction(formData: FormData) {
  const id = Number(formData.get("id"));
  await deletePrayerRequest(id);
  revalidatePath("/admin/prayer-requests");
}
