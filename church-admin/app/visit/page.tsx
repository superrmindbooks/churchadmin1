import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function VisitPage() {
  const s = await getSettings();
  const blocks = [
    { title: "What to expect", body: s.whats_expected },
    { title: "Parking", body: s.parking_info },
    { title: "What to wear", body: s.dress_code },
    { title: "Kids & families", body: s.childrens_info },
  ];
  return (
    <>
      <SiteHeader churchName={s.church_name} />
      <main className="flex-1">
        <section className="border-b border-line bg-paper-dim px-5 py-16">
          <div className="mx-auto max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-brass-dark">
              I&apos;m New
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold text-ink">Plan your visit</h1>
            <p className="mt-4 text-lg text-ink/70 whitespace-pre-line">{s.service_times}</p>
            <p className="mt-2 whitespace-pre-line text-ink/70">{s.address}</p>
          </div>
        </section>
        <section className="mx-auto max-w-3xl px-5 py-16">
          <div className="grid gap-8">
            {blocks.map(
              (b) =>
                b.body && (
                  <div key={b.title} className="arch-top border border-line bg-white p-8">
                    <h2 className="font-display text-xl font-semibold text-ink">{b.title}</h2>
                    <p className="mt-3 whitespace-pre-line text-ink/70">{b.body}</p>
                  </div>
                )
            )}
          </div>
        </section>
      </main>
      <SiteFooter
        churchName={s.church_name}
        address={s.address}
        contactEmail={s.contact_email}
        contactPhone={s.contact_phone}
      />
    </>
  );
}
