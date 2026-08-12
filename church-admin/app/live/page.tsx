import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function LivePage() {
  const s = await getSettings();
  return (
    <>
      <SiteHeader churchName={s.church_name} />
      <main className="flex-1">
        <section className="mx-auto max-w-4xl px-5 py-16">
          <h1 className="font-display text-4xl font-semibold text-ink">Watch live</h1>
          <p className="mt-3 text-ink/70">Join our service live, or catch up any time.</p>
          <div className="mt-8 aspect-video w-full overflow-hidden border border-line bg-black">
            {s.livestream_embed_url ? (
              <iframe
                src={s.livestream_embed_url}
                title="Livestream"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm text-white/60">
                Livestream link hasn&apos;t been set up yet — add it in the admin panel.
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter churchName={s.church_name} address={s.address} contactEmail={s.contact_email} contactPhone={s.contact_phone} />
    </>
  );
}
