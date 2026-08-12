import Link from "next/link";
import { listSermons } from "@/lib/data";
import { deleteSermonAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminSermonsPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; updated?: string; deleted?: string }>;
}) {
  const sermons = await listSermons();
  const params = await searchParams;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">Sermons</h1>
        <Link
          href="/admin/sermons/new"
          className="focus-ring rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-white hover:bg-brass-dark"
        >
          + Add sermon
        </Link>
      </div>

      {(params.created || params.updated || params.deleted) && (
        <div className="mt-4 border border-sage bg-sage/10 px-4 py-3 text-sm font-medium text-sage-dark">
          {params.created && "Sermon added."}
          {params.updated && "Sermon updated."}
          {params.deleted && "Sermon deleted."}
        </div>
      )}

      <div className="mt-6 overflow-hidden border border-line bg-white">
        {sermons.length === 0 ? (
          <p className="p-6 text-sm text-ink/60">No sermons yet. Add your first one above.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-paper-dim text-xs font-semibold uppercase tracking-wide text-ink/60">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Speaker</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Series</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sermons.map((s) => (
                <tr key={s.id} className="border-t border-line">
                  <td className="px-4 py-3 font-medium text-ink">{s.title}</td>
                  <td className="px-4 py-3 text-ink/70">{s.speaker}</td>
                  <td className="px-4 py-3 text-ink/70">{new Date(s.sermon_date).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-ink/70">{s.series}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-3">
                      <Link href={`/admin/sermons/${s.id}`} className="focus-ring rounded text-brass-dark hover:underline">
                        Edit
                      </Link>
                      <form action={deleteSermonAction}>
                        <input type="hidden" name="id" value={s.id} />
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
