import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function GivePage() {
  const s = await getSettings();
  return (
    <>
      <SiteHeader churchName={s.church_name} />
      <main className="flex-1">
        <section className="mx-auto max-w-2xl px-5 py-24 text-center">
          <h1 className="font-display text-4xl font-semibold text-ink">Give online</h1>
          <p className="mt-4 text-ink/70">
            We use a secure third-party giving platform to process one-time and recurring gifts.
          </p>
          {s.giving_url ? (
            <a
              href={s.giving_url}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring mt-8 inline-block rounded-full bg-brass px-8 py-4 font-semibold text-white hover:bg-brass-dark"
            >
              Continue to secure giving page →
            </a>
          ) : (
            <p className="mt-8 text-sm text-muted">
              Giving link hasn&apos;t been set up yet — add it in the admin panel.
            </p>
          )}
        </section>
      </main>
      <SiteFooter churchName={s.church_name} address={s.address} contactEmail={s.contact_email} contactPhone={s.contact_phone} />
    </>
  );
}
