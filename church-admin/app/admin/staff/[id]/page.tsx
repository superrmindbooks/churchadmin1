import { notFound } from "next/navigation";
import { getStaffMember } from "@/lib/data";
import { TextField, TextAreaField } from "@/components/admin/field";
import { updateStaffAction } from "../actions";

export default async function EditStaffPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const person = await getStaffMember(Number(id));
  if (!person) notFound();

  const updateWithId = updateStaffAction.bind(null, person.id);

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-2xl font-semibold text-ink">Edit staff member</h1>
      <form action={updateWithId} className="mt-6 grid gap-4 border border-line bg-white p-6">
        <TextField label="Name" name="name" defaultValue={person.name} required />
        <TextField label="Role" name="role" defaultValue={person.role} />
        <TextField label="Photo URL" name="photo_url" defaultValue={person.photo_url} />
        <TextField label="Email" name="email" type="email" defaultValue={person.email} />
        <TextAreaField label="Bio" name="bio" defaultValue={person.bio} rows={4} />
        <div>
          <label htmlFor="sort_order" className="text-sm font-semibold text-ink">
            Display order
          </label>
          <input
            id="sort_order"
            name="sort_order"
            type="number"
            defaultValue={person.sort_order}
            className="focus-ring mt-1 w-32 border border-line bg-white px-4 py-2.5"
          />
        </div>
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
