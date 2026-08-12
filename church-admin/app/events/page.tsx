import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getSettings, listEvents } from "@/lib/data";

export const dynamic = "force-dynamic";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default async function EventsPage() {
  const s = await getSettings();
  const events = await listEvents();
  const now = Date.now();
  const upcoming = events.filter((e) => new Date(e.starts_at).getTime() >= now);
  const past = events.filter((e) => new Date(e.starts_at).getTime() < now);

  return (
    <>
      <SiteHeader churchName={s.church_name} />
      <main className="flex-1">
        <section className="border-b border-line bg-paper-dim px-5 py-16">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-display text-4xl font-semibold text-ink">Events</h1>
            <p className="mt-3 text-ink/70">
              Services, Bible studies, youth groups, retreats, and community events.
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-4xl px-5 py-16">
          {upcoming.length === 0 ? (
            <p className="text-ink/60">No upcoming events yet — check back soon.</p>
          ) : (
            <ul className="grid gap-4">
              {upcoming.map((e) => (
                <li key={e.id} className="flex flex-col gap-2 border border-line bg-white p-6 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-brass-dark">{e.category}</p>
                    <h2 className="mt-1 font-display text-xl font-semibold text-ink">{e.title}</h2>
                    {e.description && <p className="mt-2 max-w-xl text-sm text-ink/70">{e.description}</p>}
                  </div>
                  <div className="shrink-0 text-sm font-medium text-ink/70 sm:text-right">
                    <p>{formatDate(e.starts_at)}</p>
                    {e.location && <p className="text-ink/50">{e.location}</p>}
                  </div>
                </li>
              ))}
            </ul>
          )}

          {past.length > 0 && (
            <details className="mt-12">
              <summary className="cursor-pointer font-display text-lg font-semibold text-ink">
                Past events
              </summary>
              <ul className="mt-4 grid gap-3">
                {past.map((e) => (
                  <li key={e.id} className="border border-line bg-paper-dim p-4 text-sm text-ink/60">
                    <span className="font-semibold text-ink/80">{e.title}</span> — {formatDate(e.starts_at)}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>
      </main>
      <SiteFooter churchName={s.church_name} address={s.address} contactEmail={s.contact_email} contactPhone={s.contact_phone} />
    </>
  );
}
