import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getSettings, listUpcomingEvents, listSermons, listMinistries } from "@/lib/data";

export const dynamic = "force-dynamic";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default async function HomePage() {
  const settings = await getSettings();
  const events = await listUpcomingEvents(3);
  const sermons = (await listSermons()).slice(0, 3);
  const ministries = (await listMinistries()).slice(0, 3);

  return (
    <>
      <SiteHeader churchName={settings.church_name} />
      <main className="flex-1">
        {/* Hero — service times & location are the single most important thing here */}
        <section className="border-b border-line bg-paper-dim">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[3fr_2fr] md:py-24">
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-brass-dark">
                {settings.tagline}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink md:text-6xl">
                {settings.church_name}
              </h1>
              <p className="mt-6 max-w-xl text-lg text-ink/80 whitespace-pre-line">
                {settings.service_times}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/visit"
                  className="focus-ring rounded-full bg-brass px-6 py-3 font-semibold text-white hover:bg-brass-dark"
                >
                  Plan Your Visit
                </Link>
                <Link
                  href="/live"
                  className="focus-ring rounded-full border border-ink/20 bg-white px-6 py-3 font-semibold text-ink hover:border-brass"
                >
                  Watch Live
                </Link>
              </div>
            </div>

            {/* Arch-shaped location card — the site's signature shape, echoing a chapel doorway */}
            <div className="arch-top overflow-hidden border border-line bg-white shadow-sm">
              <div className="px-6 pt-8 pb-6">
                <h2 className="font-display text-lg font-semibold text-ink">Join us</h2>
                <p className="mt-2 whitespace-pre-line text-sm text-ink/70">{settings.address}</p>
              </div>
              {settings.map_embed_url ? (
                <iframe
                  src={settings.map_embed_url}
                  className="h-56 w-full border-0"
                  loading="lazy"
                  title="Map and directions"
                />
              ) : (
                <div className="flex h-56 items-center justify-center bg-paper-dim text-sm text-muted">
                  Map will appear here once added in the admin panel
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Upcoming events */}
        <section className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-ink">Upcoming events</h2>
            <Link href="/events" className="focus-ring rounded text-sm font-semibold text-brass-dark hover:underline">
              View full calendar →
            </Link>
          </div>
          {events.length === 0 ? (
            <p className="mt-6 text-ink/60">No events scheduled yet — check back soon.</p>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {events.map((event) => (
                <div key={event.id} className="arch-top border border-line bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brass-dark">
                    {event.category}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink">{event.title}</h3>
                  <p className="mt-1 text-sm text-ink/60">{formatDate(event.starts_at)}</p>
                  {event.location && <p className="text-sm text-ink/60">{event.location}</p>}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Ministries preview */}
        {ministries.length > 0 && (
          <section className="bg-sage/10 py-16">
            <div className="mx-auto max-w-6xl px-5">
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-display text-2xl font-semibold text-ink">Ministries</h2>
                <Link
                  href="/ministries"
                  className="focus-ring rounded text-sm font-semibold text-sage-dark hover:underline"
                >
                  See all ministries →
                </Link>
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {ministries.map((m) => (
                  <div key={m.id} className="border-l-4 border-sage bg-white p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-sage-dark">
                      {m.category}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-ink">{m.name}</h3>
                    <p className="mt-2 text-sm text-ink/70 line-clamp-3">{m.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Recent sermons */}
        <section className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-ink">Recent sermons</h2>
            <Link href="/sermons" className="focus-ring rounded text-sm font-semibold text-brass-dark hover:underline">
              Visit the sermon library →
            </Link>
          </div>
          {sermons.length === 0 ? (
            <p className="mt-6 text-ink/60">No sermons added yet.</p>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {sermons.map((s) => (
                <div key={s.id} className="border border-line bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">{s.series}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm text-ink/60">
                    {s.speaker} · {new Date(s.sermon_date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Giving CTA */}
        <section className="bg-ink py-16 text-paper">
          <div className="mx-auto max-w-3xl px-5 text-center">
            <h2 className="font-display text-2xl font-semibold">Give online</h2>
            <p className="mt-3 text-paper/70">
              Support the church&apos;s ministries with a one-time or recurring gift.
            </p>
            <Link
              href="/give"
              className="focus-ring mt-6 inline-block rounded-full bg-brass px-6 py-3 font-semibold text-white hover:bg-brass-dark"
            >
              Give now
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter
        churchName={settings.church_name}
        address={settings.address}
        contactEmail={settings.contact_email}
        contactPhone={settings.contact_phone}
      />
    </>
  );
}
