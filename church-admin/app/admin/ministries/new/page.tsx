import { TextField, TextAreaField } from "@/components/admin/field";
import { createMinistryAction } from "../actions";

export default function NewMinistryPage() {
  return (
    <div className="max-w-xl">
      <h1 className="font-display text-2xl font-semibold text-ink">Add ministry</h1>
      <form action={createMinistryAction} className="mt-6 grid gap-4 border border-line bg-white p-6">
        <TextField label="Name" name="name" required placeholder="Youth Group" />
        <TextField
          label="Category"
          name="category"
          placeholder="Kids, Youth, Adults, Men's, Women's, Worship, Missions..."
        />
        <TextAreaField label="Description" name="description" rows={4} />
        <TextField label="Contact info" name="contact_info" placeholder="Contact Jane at jane@church.org" />
        <button
          type="submit"
          className="focus-ring justify-self-start rounded-full bg-brass px-6 py-3 font-semibold text-white hover:bg-brass-dark"
        >
          Add ministry
        </button>
      </form>
    </div>
  );
}
