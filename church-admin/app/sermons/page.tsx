import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getSettings, listSermons } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function SermonsPage() {
  const s = await getSettings();
  const sermons = await listSermons();

  return (
    <>
      <SiteHeader churchName={s.church_name} />
      <main className="flex-1">
        <section className="border-b border-line bg-paper-dim px-5 py-16">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-display text-4xl font-semibold text-ink">Sermon library</h1>
            <p className="mt-3 text-ink/70">Video and audio messages, organized by speaker, date and series.</p>
          </div>
        </section>
        <section className="mx-auto max-w-4xl px-5 py-16">
          {sermons.length === 0 ? (
            <p className="text-ink/60">No sermons added yet.</p>
          ) : (
            <ul className="grid gap-6">
              {sermons.map((sermon) => (
                <li key={sermon.id} className="border border-line bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    {sermon.series || "Sermon"} · {sermon.media_type}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-semibold text-ink">{sermon.title}</h2>
                  <p className="mt-1 text-sm text-ink/60">
                    {sermon.speaker} · {new Date(sermon.sermon_date).toLocaleDateString()}
                  </p>
                  {sermon.description && <p className="mt-3 text-sm text-ink/70">{sermon.description}</p>}
                  {sermon.media_url && (
                    <a
                      href={sermon.media_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring mt-4 inline-block rounded-full border border-brass px-4 py-2 text-sm font-semibold text-brass-dark hover:bg-brass hover:text-white"
                    >
                      {sermon.media_type === "audio" ? "Listen" : "Watch"} →
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
      <SiteFooter churchName={s.church_name} address={s.address} contactEmail={s.contact_email} contactPhone={s.contact_phone} />
    </>
  );
}
