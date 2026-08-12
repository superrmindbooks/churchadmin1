import { notFound } from "next/navigation";
import { getSermon } from "@/lib/data";
import { TextField, TextAreaField } from "@/components/admin/field";
import { SelectField } from "@/components/admin/select-field";
import { updateSermonAction } from "../actions";

export default async function EditSermonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sermon = await getSermon(Number(id));
  if (!sermon) notFound();

  const updateWithId = updateSermonAction.bind(null, sermon.id);

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-2xl font-semibold text-ink">Edit sermon</h1>
      <form action={updateWithId} className="mt-6 grid gap-4 border border-line bg-white p-6">
        <TextField label="Title" name="title" defaultValue={sermon.title} required />
        <TextField label="Speaker" name="speaker" defaultValue={sermon.speaker} />
        <TextField label="Series" name="series" defaultValue={sermon.series} />
        <div>
          <label htmlFor="sermon_date" className="text-sm font-semibold text-ink">
            Date
          </label>
          <input
            id="sermon_date"
            name="sermon_date"
            type="date"
            defaultValue={sermon.sermon_date}
            required
            className="focus-ring mt-1 w-full border border-line bg-white px-4 py-2.5"
          />
        </div>
        <SelectField
          label="Media type"
          name="media_type"
          defaultValue={sermon.media_type}
          options={[
            { value: "video", label: "Video" },
            { value: "audio", label: "Audio" },
          ]}
        />
        <TextField label="Media URL" name="media_url" defaultValue={sermon.media_url} />
        <TextAreaField label="Description" name="description" defaultValue={sermon.description} rows={4} />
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
