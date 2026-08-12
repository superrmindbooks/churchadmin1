import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getSettings } from "@/lib/data";
import { submitPrayerRequest } from "./actions";

export const dynamic = "force-dynamic";

export default async function PrayerPage({
  searchParams,
}: {
  searchParams: Promise<{ submitted?: string; error?: string }>;
}) {
  const s = await getSettings();
  const params = await searchParams;

  return (
    <>
      <SiteHeader churchName={s.church_name} />
      <main className="flex-1">
        <section className="mx-auto max-w-2xl px-5 py-16">
          <h1 className="font-display text-4xl font-semibold text-ink">Prayer requests</h1>
          <p className="mt-3 text-ink/70">
            Share what&apos;s on your heart. Our prayer team reads every submission.
          </p>

          {params.submitted && (
            <div className="mt-6 border border-sage bg-sage/10 px-5 py-4 text-sm font-medium text-sage-dark">
              Thank you — your request has been submitted.
            </div>
          )}
          {params.error && (
            <div className="mt-6 border border-red-300 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
              Please write your prayer request before submitting.
            </div>
          )}

          <form action={submitPrayerRequest} className="mt-8 grid gap-5">
            <div>
              <label htmlFor="name" className="text-sm font-semibold text-ink">
                Name (optional)
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="focus-ring mt-1 w-full border border-line bg-white px-4 py-2.5"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-semibold text-ink">
                Email (optional — if you&apos;d like a follow-up)
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="focus-ring mt-1 w-full border border-line bg-white px-4 py-2.5"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-semibold text-ink">
                Your prayer request
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="focus-ring mt-1 w-full border border-line bg-white px-4 py-2.5"
                placeholder="Share as much or as little as you'd like..."
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-ink/70">
              <input type="checkbox" name="is_private" defaultChecked className="h-4 w-4" />
              Keep this private (visible only to our prayer team)
            </label>
            <button
              type="submit"
              className="focus-ring justify-self-start rounded-full bg-brass px-6 py-3 font-semibold text-white hover:bg-brass-dark"
            >
              Submit request
            </button>
          </form>
        </section>
      </main>
      <SiteFooter churchName={s.church_name} address={s.address} contactEmail={s.contact_email} contactPhone={s.contact_phone} />
    </>
  );
}
