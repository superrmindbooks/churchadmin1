import Link from "next/link";

export default function SiteFooter({
  churchName,
  address,
  contactEmail,
  contactPhone,
}: {
  churchName: string;
  address: string;
  contactEmail: string;
  contactPhone: string;
}) {
  return (
    <footer className="mt-auto border-t border-line bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold">{churchName}</p>
          {address && <p className="mt-2 text-sm text-paper/70 whitespace-pre-line">{address}</p>}
        </div>
        <div className="text-sm text-paper/70">
          {contactEmail && (
            <p>
              <a className="focus-ring rounded hover:text-brass" href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
            </p>
          )}
          {contactPhone && <p className="mt-1">{contactPhone}</p>}
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper/70 md:justify-end">
          <Link className="focus-ring rounded hover:text-brass" href="/visit">
            Plan a visit
          </Link>
          <Link className="focus-ring rounded hover:text-brass" href="/prayer">
            Prayer requests
          </Link>
          <Link className="focus-ring rounded hover:text-brass" href="/give">
            Give online
          </Link>
          <Link className="focus-ring rounded hover:text-brass" href="/login">
            Admin
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-paper/50">
        © {new Date().getFullYear()} {churchName}
      </div>
    </footer>
  );
}
