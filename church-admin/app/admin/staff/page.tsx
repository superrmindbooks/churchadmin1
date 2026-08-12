import Link from "next/link";
import { listStaff } from "@/lib/data";
import { deleteStaffAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminStaffPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; updated?: string; deleted?: string }>;
}) {
  const staff = await listStaff();
  const params = await searchParams;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">Staff & leadership</h1>
        <Link
          href="/admin/staff/new"
          className="focus-ring rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-white hover:bg-brass-dark"
        >
          + Add staff member
        </Link>
      </div>

      {(params.created || params.updated || params.deleted) && (
        <div className="mt-4 border border-sage bg-sage/10 px-4 py-3 text-sm font-medium text-sage-dark">
          {params.created && "Staff member added."}
          {params.updated && "Staff member updated."}
          {params.deleted && "Staff member deleted."}
        </div>
      )}

      <div className="mt-6 overflow-hidden border border-line bg-white">
        {staff.length === 0 ? (
          <p className="p-6 text-sm text-ink/60">No staff profiles yet. Add your first one above.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-paper-dim text-xs font-semibold uppercase tracking-wide text-ink/60">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {staff.map((person) => (
                <tr key={person.id} className="border-t border-line">
                  <td className="px-4 py-3 font-medium text-ink">{person.name}</td>
                  <td className="px-4 py-3 text-ink/70">{person.role}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-3">
                      <Link href={`/admin/staff/${person.id}`} className="focus-ring rounded text-brass-dark hover:underline">
                        Edit
                      </Link>
                      <form action={deleteStaffAction}>
                        <input type="hidden" name="id" value={person.id} />
                        <button type="submit" className="focus-ring rounded text-red-600 hover:underline">
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
