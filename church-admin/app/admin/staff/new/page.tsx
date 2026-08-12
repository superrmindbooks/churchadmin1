import { TextField, TextAreaField } from "@/components/admin/field";
import { createStaffAction } from "../actions";

export default function NewStaffPage() {
  return (
    <div className="max-w-xl">
      <h1 className="font-display text-2xl font-semibold text-ink">Add staff member</h1>
      <form action={createStaffAction} className="mt-6 grid gap-4 border border-line bg-white p-6">
        <TextField label="Name" name="name" required />
        <TextField label="Role" name="role" placeholder="Lead Pastor" />
        <TextField label="Photo URL" name="photo_url" placeholder="https://..." />
        <p className="-mt-2 text-xs text-muted">
          Upload a photo somewhere like Imgur or your own hosting, then paste the link here.
        </p>
        <TextField label="Email" name="email" type="email" />
        <TextAreaField label="Bio" name="bio" rows={4} />
        <div>
          <label htmlFor="sort_order" className="text-sm font-semibold text-ink">
            Display order
          </label>
          <input
            id="sort_order"
            name="sort_order"
            type="number"
            defaultValue={0}
            className="focus-ring mt-1 w-32 border border-line bg-white px-4 py-2.5"
          />
          <p className="text-xs text-muted">Lower numbers appear first.</p>
        </div>
        <button
          type="submit"
          className="focus-ring justify-self-start rounded-full bg-brass px-6 py-3 font-semibold text-white hover:bg-brass-dark"
        >
          Add staff member
        </button>
      </form>
    </div>
  );
}
