"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const SECTIONS = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/settings", label: "Church settings" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/sermons", label: "Sermons" },
  { href: "/admin/staff", label: "Staff" },
  { href: "/admin/ministries", label: "Ministries" },
  { href: "/admin/prayer-requests", label: "Prayer requests" },
  { href: "/admin/account", label: "My account" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 p-4">
      {SECTIONS.map((item) => {
        const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`focus-ring rounded px-3 py-2 text-sm font-medium ${
              active ? "bg-brass text-white" : "text-ink/75 hover:bg-paper-dim"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
