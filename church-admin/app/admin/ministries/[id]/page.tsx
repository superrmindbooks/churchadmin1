import { notFound } from "next/navigation";
import { getMinistry } from "@/lib/data";
import { TextField, TextAreaField } from "@/components/admin/field";
import { updateMinistryAction } from "../actions";

export default async function EditMinistryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ministry = await getMinistry(Number(id));
  if (!ministry) notFound();

  const updateWithId = updateMinistryAction.bind(null, ministry.id);

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-2xl font-semibold text-ink">Edit ministry</h1>
      <form action={updateWithId} className="mt-6 grid gap-4 border border-line bg-white p-6">
        <TextField label="Name" name="name" defaultValue={ministry.name} required />
        <TextField label="Category" name="category" defaultValue={ministry.category} />
        <TextAreaField label="Description" name="description" defaultValue={ministry.description} rows={4} />
        <TextField label="Contact info" name="contact_info" defaultValue={ministry.contact_info} />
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
