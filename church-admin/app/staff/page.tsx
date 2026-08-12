import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getSettings, listStaff } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function StaffPage() {
  const s = await getSettings();
  const staff = await listStaff();

  return (
    <>
      <SiteHeader churchName={s.church_name} />
      <main className="flex-1">
        <section className="border-b border-line bg-paper-dim px-5 py-16">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-display text-4xl font-semibold text-ink">Staff & leadership</h1>
            <p className="mt-3 text-ink/70">Meet the pastors and staff who lead our church family.</p>
          </div>
        </section>
        <section className="mx-auto max-w-5xl px-5 py-16">
          {staff.length === 0 ? (
            <p className="text-ink/60">No staff profiles added yet.</p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
              {staff.map((person) => (
                <div key={person.id} className="text-center">
                  <div className="arch-top mx-auto h-40 w-40 overflow-hidden border border-line bg-paper-dim">
                    {person.photo_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={person.photo_url} alt={person.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-display text-3xl text-muted">
                        {person.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <h2 className="mt-4 font-display text-lg font-semibold text-ink">{person.name}</h2>
                  <p className="text-sm font-medium text-brass-dark">{person.role}</p>
                  {person.bio && <p className="mt-2 text-sm text-ink/70">{person.bio}</p>}
                  {person.email && (
                    <a href={`mailto:${person.email}`} className="focus-ring mt-2 inline-block rounded text-sm text-ink/60 hover:text-brass-dark">
                      {person.email}
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      <SiteFooter churchName={s.church_name} address={s.address} contactEmail={s.contact_email} contactPhone={s.contact_phone} />
    </>
  );
}
