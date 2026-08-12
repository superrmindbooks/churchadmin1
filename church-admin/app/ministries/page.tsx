import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getSettings, listMinistries } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function MinistriesPage() {
  const s = await getSettings();
  const ministries = await listMinistries();
  const byCategory = ministries.reduce<Record<string, typeof ministries>>((acc, m) => {
    (acc[m.category] ??= []).push(m);
    return acc;
  }, {});

  return (
    <>
      <SiteHeader churchName={s.church_name} />
      <main className="flex-1">
        <section className="border-b border-line bg-paper-dim px-5 py-16">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-display text-4xl font-semibold text-ink">Ministries</h1>
            <p className="mt-3 text-ink/70">Kids, youth, adults, men&apos;s/women&apos;s groups, worship and missions.</p>
          </div>
        </section>
        <section className="mx-auto max-w-4xl px-5 py-16">
          {Object.keys(byCategory).length === 0 ? (
            <p className="text-ink/60">No ministries added yet.</p>
          ) : (
            Object.entries(byCategory).map(([category, items]) => (
              <div key={category} className="mb-12">
                <h2 className="font-display text-lg font-semibold uppercase tracking-wide text-sage-dark">
                  {category}
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {items.map((m) => (
                    <div key={m.id} className="border-l-4 border-sage bg-white p-5">
                      <h3 className="font-display text-lg font-semibold text-ink">{m.name}</h3>
                      <p className="mt-2 text-sm text-ink/70">{m.description}</p>
                      {m.contact_info && <p className="mt-2 text-sm font-medium text-ink/60">{m.contact_info}</p>}
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </section>
      </main>
      <SiteFooter churchName={s.church_name} address={s.address} contactEmail={s.contact_email} contactPhone={s.contact_phone} />
    </>
  );
}
