import { TextField, TextAreaField } from "@/components/admin/field";
import { SelectField } from "@/components/admin/select-field";
import { createSermonAction } from "../actions";

export default function NewSermonPage() {
  return (
    <div className="max-w-xl">
      <h1 className="font-display text-2xl font-semibold text-ink">Add sermon</h1>
      <form action={createSermonAction} className="mt-6 grid gap-4 border border-line bg-white p-6">
        <TextField label="Title" name="title" required />
        <TextField label="Speaker" name="speaker" />
        <TextField label="Series" name="series" placeholder="e.g. Book of James" />
        <div>
          <label htmlFor="sermon_date" className="text-sm font-semibold text-ink">
            Date
          </label>
          <input
            id="sermon_date"
            name="sermon_date"
            type="date"
            required
            className="focus-ring mt-1 w-full border border-line bg-white px-4 py-2.5"
          />
        </div>
        <SelectField
          label="Media type"
          name="media_type"
          defaultValue="video"
          options={[
            { value: "video", label: "Video" },
            { value: "audio", label: "Audio" },
          ]}
        />
        <TextField
          label="Media URL"
          name="media_url"
          placeholder="https://youtube.com/watch?v=..."
        />
        <TextAreaField label="Description" name="description" rows={4} />
        <button
          type="submit"
          className="focus-ring justify-self-start rounded-full bg-brass px-6 py-3 font-semibold text-white hover:bg-brass-dark"
        >
          Add sermon
        </button>
      </form>
    </div>
  );
}
