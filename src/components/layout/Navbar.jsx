"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bars3Icon, MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Logo from "@/components/ui/Logo";

const nav = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 shadow-nav backdrop-blur-xl">
      <div className="container-page">
        <div className="flex h-[4.25rem] items-center justify-between gap-3 sm:h-[4.5rem] lg:gap-6">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 rounded-xl outline-none ring-brand-500/0 transition hover:opacity-95 focus-visible:ring-2"
            onClick={() => setOpen(false)}
          >
            <Logo size="sm" />
          </Link>

          {/* Practo-style search affordance — UI only */}
          <div className="hidden min-w-0 flex-1 max-w-xl lg:block">
            <label className="relative block">
              <span className="sr-only">Search doctors, specialties</span>
              <MagnifyingGlassIcon
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                aria-hidden
              />
              <input
                type="search"
                readOnly
                placeholder="Search doctors, specialties, clinics…"
                className="w-full cursor-default rounded-2xl border border-slate-200/90 bg-slate-50/80 py-3 pl-12 pr-4 text-sm text-slate-800 shadow-inner shadow-slate-900/5 outline-none ring-brand-500/0 transition placeholder:text-slate-400 focus:border-brand-300 focus:bg-white focus:ring-2 focus:ring-brand-500/15"
              />
            </label>
          </div>

          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main">
            {nav.map((item) => {
              const isActive = item.href === "/" ? pathname === "/" : false;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-brand-50 text-brand-800"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 sm:flex">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition hover:bg-brand-700 hover:shadow-lg active:scale-[0.98]"
            >
              Sign up
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex rounded-xl p-2.5 text-slate-700 transition hover:bg-slate-100 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Toggle menu</span>
            {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-slate-100 bg-white px-4 py-5 md:hidden">
          <div className="mb-4">
            <div className="relative">
              <MagnifyingGlassIcon
                className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                aria-hidden
              />
              <input
                type="search"
                readOnly
                placeholder="Search…"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none"
              />
            </div>
          </div>
          <div className="flex flex-col gap-0.5">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <hr className="my-3 border-slate-100" />
            <Link
              href="/login"
              className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              onClick={() => setOpen(false)}
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="rounded-xl bg-brand-600 px-3 py-3 text-center text-sm font-semibold text-white hover:bg-brand-700"
              onClick={() => setOpen(false)}
            >
              Sign up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
