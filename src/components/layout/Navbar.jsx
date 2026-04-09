"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Bars3Icon, MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Logo from "@/components/ui/Logo";

const nav = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
];

const SEARCH_ITEMS = [
  { label: "AI diagnosis", href: "/#services", keywords: ["ai", "diagnosis", "triage"] },
  { label: "Appointment booking", href: "/#services", keywords: ["appointment", "booking", "schedule"] },
  { label: "Expert doctors", href: "/#services", keywords: ["doctor", "specialist", "expert"] },
  { label: "Patient login", href: "/login", keywords: ["patient", "login", "signin"] },
  { label: "Doctor login", href: "/login", keywords: ["doctor", "login", "signin"] },
  { label: "Admin login", href: "/login", keywords: ["admin", "login", "signin"] },
  { label: "Create account", href: "/signup", keywords: ["signup", "register", "join"] },
  { label: "Patient dashboard", href: "/patient-dashboard", keywords: ["patient", "dashboard", "reports"] },
  { label: "Doctor dashboard", href: "/doctor-dashboard", keywords: ["doctor", "dashboard", "appointments"] },
  { label: "Admin dashboard", href: "/admin-dashboard", keywords: ["admin", "dashboard", "analytics"] },
];

function scoreItem(item, q) {
  const text = `${item.label} ${item.keywords.join(" ")}`.toLowerCase();
  if (text.includes(q)) return 3;
  const tokens = q.split(/\s+/).filter(Boolean);
  const tokenHits = tokens.filter((t) => text.includes(t)).length;
  if (tokenHits > 0) return 2;
  return 0;
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileQuery, setMobileQuery] = useState("");

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCH_ITEMS.slice(0, 5);
    return SEARCH_ITEMS.map((item) => ({ item, score: scoreItem(item, q) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item)
      .slice(0, 6);
  }, [query]);

  const mobileSuggestions = useMemo(() => {
    const q = mobileQuery.trim().toLowerCase();
    if (!q) return SEARCH_ITEMS.slice(0, 4);
    return SEARCH_ITEMS.map((item) => ({ item, score: scoreItem(item, q) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item)
      .slice(0, 5);
  }, [mobileQuery]);

  function navigateFromSearch(item) {
    if (item.href.startsWith("/#")) {
      if (pathname === "/") {
        const id = item.href.replace("/#", "");
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        router.push(item.href);
      }
    } else {
      router.push(item.href);
    }
    setQuery("");
    setMobileQuery("");
    setOpen(false);
  }

  function handleDesktopSubmit(e) {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    const best = suggestions[0];
    if (best) return navigateFromSearch(best);
    if (q.includes("login") || q.includes("sign")) return navigateFromSearch({ href: "/login" });
    if (q.includes("doctor")) return navigateFromSearch({ href: "/doctor-dashboard" });
    if (q.includes("patient")) return navigateFromSearch({ href: "/patient-dashboard" });
    if (q.includes("admin")) return navigateFromSearch({ href: "/admin-dashboard" });
    navigateFromSearch({ href: "/#services" });
  }

  function handleMobileSubmit(e) {
    e.preventDefault();
    const q = mobileQuery.trim().toLowerCase();
    const best = mobileSuggestions[0];
    if (best) return navigateFromSearch(best);
    if (q.includes("login") || q.includes("sign")) return navigateFromSearch({ href: "/login" });
    if (q.includes("doctor")) return navigateFromSearch({ href: "/doctor-dashboard" });
    if (q.includes("patient")) return navigateFromSearch({ href: "/patient-dashboard" });
    if (q.includes("admin")) return navigateFromSearch({ href: "/admin-dashboard" });
    navigateFromSearch({ href: "/#services" });
  }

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

          {/* Search */}
          <div className="hidden min-w-0 flex-1 max-w-xl md:block">
            <form className="relative" onSubmit={handleDesktopSubmit}>
              <label className="relative block">
                <span className="sr-only">Search doctors, specialties</span>
                <MagnifyingGlassIcon
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                  aria-hidden
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search doctors, specialties, clinics…"
                  className="w-full rounded-2xl border border-slate-200/90 bg-slate-50/80 py-3 pl-12 pr-14 text-sm text-slate-800 shadow-inner shadow-slate-900/5 outline-none ring-brand-500/0 transition placeholder:text-slate-400 focus:border-brand-300 focus:bg-white focus:ring-2 focus:ring-brand-500/15"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-brand-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
                >
                  Go
                </button>
              </label>
              {query.trim().length > 0 && (
                <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-float">
                  <ul className="max-h-72 overflow-auto p-1.5">
                    {suggestions.map((item) => (
                      <li key={`${item.label}-${item.href}`}>
                        <button
                          type="button"
                          onClick={() => navigateFromSearch(item)}
                          className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm text-slate-700 transition hover:bg-slate-50"
                        >
                          <MagnifyingGlassIcon className="h-4 w-4 text-slate-400" aria-hidden />
                          {item.label}
                        </button>
                      </li>
                    ))}
                    {!suggestions.length && (
                      <li className="px-3 py-2 text-sm text-slate-500">No results found.</li>
                    )}
                  </ul>
                </div>
              )}
            </form>
          </div>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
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
            <form className="relative" onSubmit={handleMobileSubmit}>
              <MagnifyingGlassIcon
                className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-slate-400"
                aria-hidden
              />
              <input
                type="search"
                value={mobileQuery}
                onChange={(e) => setMobileQuery(e.target.value)}
                placeholder="Search…"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-14 text-sm outline-none"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 rounded-md bg-brand-600 px-2.5 py-1.5 text-xs font-semibold text-white"
              >
                Go
              </button>
              {mobileQuery.trim().length > 0 && (
                <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-soft">
                  <ul className="max-h-56 overflow-auto p-1">
                    {mobileSuggestions.map((item) => (
                      <li key={`mobile-${item.label}-${item.href}`}>
                        <button
                          type="button"
                          onClick={() => navigateFromSearch(item)}
                          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50"
                        >
                          <MagnifyingGlassIcon className="h-4 w-4 text-slate-400" aria-hidden />
                          {item.label}
                        </button>
                      </li>
                    ))}
                    {!mobileSuggestions.length && (
                      <li className="px-3 py-2 text-sm text-slate-500">No results found.</li>
                    )}
                  </ul>
                </div>
              )}
            </form>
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
