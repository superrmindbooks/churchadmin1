import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const s = await getSettings();
  return (
    <>
      <SiteHeader churchName={s.church_name} />
      <main className="flex-1">
        <section className="border-b border-line bg-paper-dim px-5 py-16">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-display text-4xl font-semibold text-ink">About us</h1>
          </div>
        </section>
        <section className="mx-auto max-w-3xl px-5 py-16">
          <div className="grid gap-10">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">Our story</h2>
              <p className="mt-3 whitespace-pre-line text-ink/70">
                {s.about_text || "Add your church's history, mission and vision in the admin panel."}
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">What we believe</h2>
              <p className="mt-3 whitespace-pre-line text-ink/70">
                {s.beliefs_text || "Add your statement of beliefs in the admin panel."}
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter churchName={s.church_name} address={s.address} contactEmail={s.contact_email} contactPhone={s.contact_phone} />
    </>
  );
}
