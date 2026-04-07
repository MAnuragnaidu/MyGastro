"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRightOnRectangleIcon,
  CalendarDaysIcon,
  ChartBarSquareIcon,
  DocumentTextIcon,
  Squares2X2Icon,
  UserGroupIcon,
  UserIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import Logo from "@/components/ui/Logo";

const roleLinks = {
  patient: [
    { href: "/patient-dashboard", label: "Overview" },
    { href: "/patient-dashboard#book", label: "Book appointment" },
    { href: "/patient-dashboard#reports", label: "Reports" },
    { href: "/patient-dashboard#profile", label: "Profile" },
  ],
  doctor: [
    { href: "/doctor-dashboard", label: "Overview" },
    { href: "/doctor-dashboard#appointments", label: "Appointments" },
    { href: "/doctor-dashboard#patients", label: "Patients" },
    { href: "/doctor-dashboard#profile", label: "Profile" },
  ],
  admin: [
    { href: "/admin-dashboard", label: "Overview" },
    { href: "/admin-dashboard#doctors", label: "Manage doctors" },
    { href: "/admin-dashboard#patients", label: "Manage patients" },
    { href: "/admin-dashboard#analytics", label: "Analytics overview" },
  ],
};

const roleIcons = {
  patient: [Squares2X2Icon, CalendarDaysIcon, DocumentTextIcon, UserIcon],
  doctor: [Squares2X2Icon, CalendarDaysIcon, UserGroupIcon, UserIcon],
  admin: [Squares2X2Icon, UsersIcon, UserGroupIcon, ChartBarSquareIcon],
};

export default function DashboardShell({ role, title, subtitle, children }) {
  const pathname = usePathname();
  const links = roleLinks[role] || [];
  const icons = roleIcons[role] || roleIcons.patient;

  return (
    <div className="min-h-screen bg-surface">
      <div className="border-b border-slate-200/80 bg-white/95 shadow-nav backdrop-blur-md">
        <div className="container-page flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <Link href="/" className="shrink-0 rounded-xl outline-none ring-brand-500/0 focus-visible:ring-2">
              <Logo size="sm" />
            </Link>
            <div className="hidden h-10 w-px shrink-0 bg-slate-200 sm:block" aria-hidden />
            <div className="min-w-0">
              <p className="truncate text-xs font-bold uppercase tracking-[0.12em] text-brand-600">{title}</p>
              <p className="truncate text-sm font-medium text-slate-600">{subtitle}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
            >
              <Squares2X2Icon className="h-4 w-4 text-slate-500" aria-hidden />
              Website
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 active:scale-[0.98]"
            >
              <ArrowRightOnRectangleIcon className="h-4 w-4" aria-hidden />
              Sign out
            </Link>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-8 py-8 lg:grid-cols-[260px_1fr] lg:gap-10 lg:py-10">
        <aside className="hidden lg:block">
          <nav
            className="sticky top-28 space-y-1 rounded-2xl border border-slate-200/90 bg-white p-2 shadow-card"
            aria-label="Dashboard"
          >
            {links.map((l, i) => {
              const active = pathname === l.href.split("#")[0];
              const Icon = icons[i] || Squares2X2Icon;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-brand-50 text-brand-900 shadow-sm ring-1 ring-brand-100"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 ${active ? "text-brand-600" : "text-slate-400"}`}
                    aria-hidden
                  />
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <div className="min-w-0 space-y-10">
          <nav className="flex flex-wrap gap-2 lg:hidden" aria-label="Dashboard mobile">
            {links.map((l, i) => {
              const Icon = icons[i] || Squares2X2Icon;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-sm transition hover:border-brand-200 hover:text-brand-800"
                >
                  <Icon className="h-3.5 w-3.5 text-brand-500" aria-hidden />
                  {l.label}
                </Link>
              );
            })}
          </nav>
          {children}
        </div>
      </div>
    </div>
  );
}
