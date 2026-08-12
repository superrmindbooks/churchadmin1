import Link from "next/link";
import AdminSidebar from "@/components/admin/sidebar";
import { getSession } from "@/lib/auth";
import { logout } from "./actions";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Middleware already blocks unauthenticated requests, but we read the
  // session here too so we can show who's logged in.
  const session = await getSession();

  return (
    <div className="min-h-screen bg-paper-dim">
      <header className="flex items-center justify-between border-b border-line bg-white px-5 py-3">
        <Link href="/" className="font-display text-lg font-semibold text-ink">
          Admin panel
        </Link>
        <div className="flex items-center gap-4 text-sm text-ink/70">
          <span>{session?.email}</span>
          <form action={logout}>
            <button type="submit" className="focus-ring rounded border border-line px-3 py-1.5 hover:bg-paper-dim">
              Log out
            </button>
          </form>
        </div>
      </header>
      <div className="mx-auto flex max-w-6xl">
        <aside className="w-56 shrink-0 border-r border-line bg-white">
          <AdminSidebar />
        </aside>
        <main className="min-w-0 flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
