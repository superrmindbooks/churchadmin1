import Link from "next/link";
import { listMinistries } from "@/lib/data";
import { deleteMinistryAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminMinistriesPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; updated?: string; deleted?: string }>;
}) {
  const ministries = await listMinistries();
  const params = await searchParams;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">Ministries</h1>
        <Link
          href="/admin/ministries/new"
          className="focus-ring rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-white hover:bg-brass-dark"
        >
          + Add ministry
        </Link>
      </div>

      {(params.created || params.updated || params.deleted) && (
        <div className="mt-4 border border-sage bg-sage/10 px-4 py-3 text-sm font-medium text-sage-dark">
          {params.created && "Ministry added."}
          {params.updated && "Ministry updated."}
          {params.deleted && "Ministry deleted."}
        </div>
      )}

      <div className="mt-6 overflow-hidden border border-line bg-white">
        {ministries.length === 0 ? (
          <p className="p-6 text-sm text-ink/60">No ministries yet. Add your first one above.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-paper-dim text-xs font-semibold uppercase tracking-wide text-ink/60">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {ministries.map((m) => (
                <tr key={m.id} className="border-t border-line">
                  <td className="px-4 py-3 font-medium text-ink">{m.name}</td>
                  <td className="px-4 py-3 text-ink/70">{m.category}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-3">
                      <Link href={`/admin/ministries/${m.id}`} className="focus-ring rounded text-brass-dark hover:underline">
                        Edit
                      </Link>
                      <form action={deleteMinistryAction}>
                        <input type="hidden" name="id" value={m.id} />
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
