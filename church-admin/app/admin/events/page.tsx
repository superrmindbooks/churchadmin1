import Link from "next/link";
import { listEvents } from "@/lib/data";
import { deleteEventAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminEventsPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; updated?: string; deleted?: string }>;
}) {
  const events = await listEvents();
  const params = await searchParams;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">Events</h1>
        <Link
          href="/admin/events/new"
          className="focus-ring rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-white hover:bg-brass-dark"
        >
          + Add event
        </Link>
      </div>

      {(params.created || params.updated || params.deleted) && (
        <div className="mt-4 border border-sage bg-sage/10 px-4 py-3 text-sm font-medium text-sage-dark">
          {params.created && "Event added."}
          {params.updated && "Event updated."}
          {params.deleted && "Event deleted."}
        </div>
      )}

      <div className="mt-6 overflow-hidden border border-line bg-white">
        {events.length === 0 ? (
          <p className="p-6 text-sm text-ink/60">No events yet. Add your first one above.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-paper-dim text-xs font-semibold uppercase tracking-wide text-ink/60">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((e) => (
                <tr key={e.id} className="border-t border-line">
                  <td className="px-4 py-3 font-medium text-ink">{e.title}</td>
                  <td className="px-4 py-3 text-ink/70">{new Date(e.starts_at).toLocaleString()}</td>
                  <td className="px-4 py-3 text-ink/70">{e.category}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-3">
                      <Link href={`/admin/events/${e.id}`} className="focus-ring rounded text-brass-dark hover:underline">
                        Edit
                      </Link>
                      <form action={deleteEventAction}>
                        <input type="hidden" name="id" value={e.id} />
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
