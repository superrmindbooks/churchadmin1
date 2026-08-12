import { getSettings } from "@/lib/data";
import { TextField, TextAreaField } from "@/components/admin/field";
import { saveSettings } from "./actions";

export const dynamic = "force-dynamic";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const s = await getSettings();
  const params = await searchParams;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink">Church settings</h1>
      <p className="mt-1 text-sm text-ink/60">
        This information appears across your public site — home page, Plan Your Visit, About, and the footer.
      </p>

      {params.saved && (
        <div className="mt-4 border border-sage bg-sage/10 px-4 py-3 text-sm font-medium text-sage-dark">
          Settings saved.
        </div>
      )}

      <form action={saveSettings} className="mt-6 grid max-w-2xl gap-8">
        <section className="grid gap-4 border border-line bg-white p-6">
          <h2 className="font-display text-lg font-semibold text-ink">Basics</h2>
          <TextField label="Church name" name="church_name" defaultValue={s.church_name} required />
          <TextField
            label="Tagline"
            name="tagline"
            defaultValue={s.tagline}
            placeholder="e.g. A place to belong"
          />
          <TextField label="Contact email" name="contact_email" type="email" defaultValue={s.contact_email} />
          <TextField label="Contact phone" name="contact_phone" defaultValue={s.contact_phone} />
        </section>

        <section className="grid gap-4 border border-line bg-white p-6">
          <h2 className="font-display text-lg font-semibold text-ink">Service times & location</h2>
          <TextAreaField
            label="Service times"
            name="service_times"
            defaultValue={s.service_times}
            placeholder={"Sundays at 9:00 AM & 11:00 AM\nWednesday Bible study at 7:00 PM"}
            hint="Shown prominently on the home page. One per line."
          />
          <TextAreaField
            label="Address"
            name="address"
            defaultValue={s.address}
            rows={3}
            placeholder={"123 Main Street\nSpringfield, IL 62704"}
          />
          <TextField
            label="Google Maps embed URL"
            name="map_embed_url"
            defaultValue={s.map_embed_url}
            placeholder="https://www.google.com/maps/embed?..."
          />
          <p className="text-xs text-muted">
            In Google Maps: Share → Embed a map → copy the URL inside <code>src=&quot;...&quot;</code> and paste it above.
          </p>
        </section>

        <section className="grid gap-4 border border-line bg-white p-6">
          <h2 className="font-display text-lg font-semibold text-ink">I&apos;m New / Plan Your Visit</h2>
          <TextAreaField
            label="What to expect"
            name="whats_expected"
            defaultValue={s.whats_expected}
            rows={4}
          />
          <TextAreaField label="Parking" name="parking_info" defaultValue={s.parking_info} rows={3} />
          <TextAreaField label="What to wear" name="dress_code" defaultValue={s.dress_code} rows={2} />
          <TextAreaField
            label="Kids & families"
            name="childrens_info"
            defaultValue={s.childrens_info}
            rows={3}
          />
        </section>

        <section className="grid gap-4 border border-line bg-white p-6">
          <h2 className="font-display text-lg font-semibold text-ink">About / beliefs</h2>
          <TextAreaField label="Our story" name="about_text" defaultValue={s.about_text} rows={5} />
          <TextAreaField label="What we believe" name="beliefs_text" defaultValue={s.beliefs_text} rows={5} />
        </section>

        <section className="grid gap-4 border border-line bg-white p-6">
          <h2 className="font-display text-lg font-semibold text-ink">Livestream & giving</h2>
          <TextField
            label="Livestream embed URL"
            name="livestream_embed_url"
            defaultValue={s.livestream_embed_url}
            placeholder="https://www.youtube.com/embed/..."
          />
          <p className="text-xs text-muted">
            On YouTube: Share → Embed → copy the URL inside <code>src=&quot;...&quot;</code>.
          </p>
          <TextField
            label="Online giving URL"
            name="giving_url"
            defaultValue={s.giving_url}
            placeholder="https://giving-platform.com/your-church"
          />
          <p className="text-xs text-muted">
            Link to your donation processor (e.g. Tithe.ly, Pushpay, PayPal Giving Fund). This site links out to
            it rather than processing payments directly.
          </p>
        </section>

        <button
          type="submit"
          className="focus-ring justify-self-start rounded-full bg-brass px-6 py-3 font-semibold text-white hover:bg-brass-dark"
        >
          Save settings
        </button>
      </form>
    </div>
  );
}
