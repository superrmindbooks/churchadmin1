"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { updateSettings } from "@/lib/data";

export async function saveSettings(formData: FormData) {
  const field = (name: string) => String(formData.get(name) || "").trim();

  await updateSettings({
    church_name: field("church_name") || "Your Church",
    tagline: field("tagline"),
    address: field("address"),
    map_embed_url: field("map_embed_url"),
    service_times: field("service_times"),
    whats_expected: field("whats_expected"),
    parking_info: field("parking_info"),
    dress_code: field("dress_code"),
    childrens_info: field("childrens_info"),
    about_text: field("about_text"),
    beliefs_text: field("beliefs_text"),
    livestream_embed_url: field("livestream_embed_url"),
    giving_url: field("giving_url"),
    contact_email: field("contact_email"),
    contact_phone: field("contact_phone"),
  });

  // Clear cached copies of every public page so changes show up right away.
  revalidatePath("/", "layout");
  redirect("/admin/settings?saved=1");
}
