import Link from "next/link";
import { listEvents, listSermons, listStaff, listMinistries, listPrayerRequests } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const events = await listEvents();
  const sermons = await listSermons();
  const staff = await listStaff();
  const ministries = await listMinistries();
  const prayerRequests = await listPrayerRequests();
  const newRequests = prayerRequests.filter((p) => p.status === "new").length;

  const cards = [
    { label: "Events", count: events.length, href: "/admin/events" },
    { label: "Sermons", count: sermons.length, href: "/admin/sermons" },
    { label: "Staff profiles", count: staff.length, href: "/admin/staff" },
    { label: "Ministries", count: ministries.length, href: "/admin/ministries" },
    {
      label: "New prayer requests",
      count: newRequests,
      href: "/admin/prayer-requests",
      highlight: newRequests > 0,
    },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink">Welcome back</h1>
      <p className="mt-1 text-sm text-ink/60">Here&apos;s what&apos;s on your site right now.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className={`focus-ring block border p-5 hover:border-brass ${
              c.highlight ? "border-brass bg-brass/5" : "border-line bg-white"
            }`}
          >
            <p className="text-3xl font-semibold text-ink">{c.count}</p>
            <p className="mt-1 text-sm font-medium text-ink/70">{c.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 border border-line bg-white p-6">
        <h2 className="font-display text-lg font-semibold text-ink">Start here</h2>
        <p className="mt-2 text-sm text-ink/70">
          Head to <Link href="/admin/settings" className="font-semibold text-brass-dark hover:underline">Church settings</Link>{" "}
          first to set your service times, address, and about/beliefs text — those show up across the whole
          site. Then add events, sermons, staff, and ministries from the sections on the left.
        </p>
      </div>
    </div>
  );
}
