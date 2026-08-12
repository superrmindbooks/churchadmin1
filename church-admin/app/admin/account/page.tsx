import { getSession } from "@/lib/auth";
import { changePassword } from "./actions";

export const dynamic = "force-dynamic";

const ERROR_MESSAGES: Record<string, string> = {
  "wrong-current": "Your current password wasn't correct.",
  "too-short": "New password must be at least 8 characters.",
  mismatch: "New password and confirmation don't match.",
};

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ updated?: string; error?: string }>;
}) {
  const session = await getSession();
  const params = await searchParams;

  return (
    <div className="max-w-md">
      <h1 className="font-display text-2xl font-semibold text-ink">My account</h1>
      <p className="mt-1 text-sm text-ink/60">Signed in as {session?.email}</p>

      {params.updated && (
        <div className="mt-4 border border-sage bg-sage/10 px-4 py-3 text-sm font-medium text-sage-dark">
          Password updated.
        </div>
      )}
      {params.error && (
        <div className="mt-4 border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {ERROR_MESSAGES[params.error] || "Something went wrong."}
        </div>
      )}

      <form action={changePassword} className="mt-6 grid gap-4 border border-line bg-white p-6">
        <h2 className="font-display text-lg font-semibold text-ink">Change password</h2>
        <div>
          <label htmlFor="current_password" className="text-sm font-semibold text-ink">
            Current password
          </label>
          <input
            id="current_password"
            name="current_password"
            type="password"
            required
            className="focus-ring mt-1 w-full border border-line bg-white px-4 py-2.5"
          />
        </div>
        <div>
          <label htmlFor="new_password" className="text-sm font-semibold text-ink">
            New password
          </label>
          <input
            id="new_password"
            name="new_password"
            type="password"
            required
            minLength={8}
            className="focus-ring mt-1 w-full border border-line bg-white px-4 py-2.5"
          />
        </div>
        <div>
          <label htmlFor="confirm_password" className="text-sm font-semibold text-ink">
            Confirm new password
          </label>
          <input
            id="confirm_password"
            name="confirm_password"
            type="password"
            required
            minLength={8}
            className="focus-ring mt-1 w-full border border-line bg-white px-4 py-2.5"
          />
        </div>
        <button
          type="submit"
          className="focus-ring justify-self-start rounded-full bg-brass px-6 py-3 font-semibold text-white hover:bg-brass-dark"
        >
          Update password
        </button>
      </form>
    </div>
  );
}
