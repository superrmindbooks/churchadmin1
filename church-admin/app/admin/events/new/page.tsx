import { TextField, TextAreaField } from "@/components/admin/field";
import { createEventAction } from "../actions";

export default function NewEventPage() {
  return (
    <div className="max-w-xl">
      <h1 className="font-display text-2xl font-semibold text-ink">Add event</h1>
      <form action={createEventAction} className="mt-6 grid gap-4 border border-line bg-white p-6">
        <TextField label="Title" name="title" required placeholder="Fall Retreat" />
        <div>
          <label htmlFor="starts_at" className="text-sm font-semibold text-ink">
            Date & time
          </label>
          <input
            id="starts_at"
            name="starts_at"
            type="datetime-local"
            required
            className="focus-ring mt-1 w-full border border-line bg-white px-4 py-2.5"
          />
        </div>
        <TextField label="Location" name="location" placeholder="Main sanctuary" />
        <TextField
          label="Category"
          name="category"
          placeholder="Service, Bible study, youth group, retreat, community..."
        />
        <TextAreaField label="Description" name="description" rows={4} />
        <button
          type="submit"
          className="focus-ring justify-self-start rounded-full bg-brass px-6 py-3 font-semibold text-white hover:bg-brass-dark"
        >
          Add event
        </button>
      </form>
    </div>
  );
}
