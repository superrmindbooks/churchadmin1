import { listPrayerRequests } from "@/lib/data";
import { markReadAction, deletePrayerRequestAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminPrayerRequestsPage() {
  const requests = await listPrayerRequests();

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink">Prayer requests</h1>
      <p className="mt-1 text-sm text-ink/60">
        Submitted through the public prayer request form. Not shown anywhere on the public site.
      </p>

      <div className="mt-6 grid gap-4">
        {requests.length === 0 ? (
          <p className="text-sm text-ink/60">No prayer requests yet.</p>
        ) : (
          requests.map((r) => (
            <div
              key={r.id}
              className={`border p-5 ${r.status === "new" ? "border-brass bg-brass/5" : "border-line bg-white"}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm font-semibold text-ink">
                  {r.name || "Anonymous"}
                  {r.email && <span className="ml-2 font-normal text-ink/60">{r.email}</span>}
                </div>
                <div className="flex items-center gap-3 text-xs">
                  {r.status === "new" && (
                    <span className="rounded-full bg-brass px-2.5 py-1 font-semibold text-white">New</span>
                  )}
                  <span className="text-ink/50">{new Date(r.created_at).toLocaleString()}</span>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-line text-sm text-ink/80">{r.message}</p>
              <div className="mt-4 flex gap-4 text-sm">
                {r.status === "new" && (
                  <form action={markReadAction}>
                    <input type="hidden" name="id" value={r.id} />
                    <button type="submit" className="focus-ring rounded font-semibold text-brass-dark hover:underline">
                      Mark as read
                    </button>
                  </form>
                )}
                <form action={deletePrayerRequestAction}>
                  <input type="hidden" name="id" value={r.id} />
                  <button type="submit" className="focus-ring rounded font-semibold text-red-600 hover:underline">
                    Delete
                  </button>
                </form>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
