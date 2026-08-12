"use server";

import { redirect } from "next/navigation";
import { createPrayerRequest } from "@/lib/data";

export async function submitPrayerRequest(formData: FormData) {
  const message = String(formData.get("message") || "").trim();
  if (!message) {
    redirect("/prayer?error=missing-message");
  }

  await createPrayerRequest({
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    message,
    is_private: formData.get("is_private") === "on",
  });

  redirect("/prayer?submitted=1");
}
