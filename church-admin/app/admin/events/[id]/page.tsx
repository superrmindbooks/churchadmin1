import { notFound } from "next/navigation";
import { getEvent } from "@/lib/data";
import { TextField, TextAreaField } from "@/components/admin/field";
import { updateEventAction } from "../actions";

function toLocalInputValue(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(
    d.getMinutes()
  )}`;
}

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await getEvent(Number(id));
  if (!event) notFound();

  const updateWithId = updateEventAction.bind(null, event.id);

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-2xl font-semibold text-ink">Edit event</h1>
      <form action={updateWithId} className="mt-6 grid gap-4 border border-line bg-white p-6">
        <TextField label="Title" name="title" defaultValue={event.title} required />
        <div>
          <label htmlFor="starts_at" className="text-sm font-semibold text-ink">
            Date & time
          </label>
          <input
            id="starts_at"
            name="starts_at"
            type="datetime-local"
            defaultValue={toLocalInputValue(event.starts_at)}
            required
            className="focus-ring mt-1 w-full border border-line bg-white px-4 py-2.5"
          />
        </div>
        <TextField label="Location" name="location" defaultValue={event.location} />
        <TextField label="Category" name="category" defaultValue={event.category} />
        <TextAreaField label="Description" name="description" defaultValue={event.description} rows={4} />
        <button
          type="submit"
          className="focus-ring justify-self-start rounded-full bg-brass px-6 py-3 font-semibold text-white hover:bg-brass-dark"
        >
          Save changes
        </button>
      </form>
    </div>
  );
}
