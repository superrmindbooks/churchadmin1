import { getSettings } from "@/lib/data";
import { login } from "./actions";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const s = await getSettings();
  const params = await searchParams;
  const next = params.next || "/admin";

  return (
    <main className="flex min-h-screen items-center justify-center bg-paper-dim px-5">
      <div className="w-full max-w-sm">
        <p className="text-center font-display text-lg font-semibold text-ink">{s.church_name}</p>
        <div className="arch-top mt-4 border border-line bg-white px-8 pb-8 pt-10 shadow-sm">
          <h1 className="text-center font-display text-2xl font-semibold text-ink">Admin sign in</h1>

          {params.error && (
            <div className="mt-4 border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              That email or password isn&apos;t right. Please try again.
            </div>
          )}

          <form action={login} className="mt-6 grid gap-4">
            <input type="hidden" name="next" value={next} />
            <div>
              <label htmlFor="email" className="text-sm font-semibold text-ink">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoFocus
                className="focus-ring mt-1 w-full border border-line bg-white px-4 py-2.5"
              />
            </div>
            <div>
              <label htmlFor="password" className="text-sm font-semibold text-ink">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="focus-ring mt-1 w-full border border-line bg-white px-4 py-2.5"
              />
            </div>
            <button
              type="submit"
              className="focus-ring mt-2 rounded-full bg-brass px-6 py-3 font-semibold text-white hover:bg-brass-dark"
            >
              Sign in
            </button>
          </form>
        </div>
        <p className="mt-4 text-center text-xs text-muted">
          No account yet? Run <code>npm run create-admin</code> to set one up.
        </p>
      </div>
    </main>
  );
}
