import Link from "next/link";

const NAV_LINKS = [
  { href: "/visit", label: "I'm New" },
  { href: "/events", label: "Events" },
  { href: "/sermons", label: "Sermons" },
  { href: "/ministries", label: "Ministries" },
  { href: "/staff", label: "Staff" },
  { href: "/about", label: "About" },
  { href: "/prayer", label: "Prayer" },
];

export default function SiteHeader({ churchName }: { churchName: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight text-ink">
          {churchName}
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-ink/80 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="focus-ring rounded hover:text-brass-dark">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/give"
          className="focus-ring rounded-full bg-brass px-4 py-2 text-sm font-semibold text-white hover:bg-brass-dark"
        >
          Give
        </Link>
      </div>
      <nav className="flex flex-wrap gap-x-4 gap-y-1 border-t border-line px-5 py-2 text-xs font-medium text-ink/70 md:hidden">
        {NAV_LINKS.map((link) => (
          <Link key={link.href} href={link.href} className="focus-ring rounded">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
