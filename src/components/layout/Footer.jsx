import Link from "next/link";
import {
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import Logo from "@/components/ui/Logo";

const cols = [
  {
    title: "Product",
    links: [
      { href: "/#services", label: "Services" },
      { href: "/signup", label: "Get started" },
      { href: "/login", label: "Sign in" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/#about", label: "About" },
      { href: "#", label: "Careers" },
      { href: "#", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "#", label: "Privacy" },
      { href: "#", label: "Terms" },
      { href: "#", label: "HIPAA" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="container-page section-y !pb-12 !pt-16 sm:!pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-slate-600">
              Book trusted gastroenterology care, manage records, and stay on track with prep and
              follow-ups — in one calm, modern experience.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                <span>120 Market Street, Suite 400 · San Francisco, CA</span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                <a href="tel:+18005551234" className="font-medium text-slate-800 hover:text-brand-700">
                  1-800-555-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <EnvelopeIcon className="h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                <a href="mailto:care@mygastro.health" className="font-medium text-slate-800 hover:text-brand-700">
                  care@mygastro.health
                </a>
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:justify-items-end">
            {cols.map((c) => (
              <div key={c.title} className="min-w-[8rem]">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                  {c.title}
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-[15px] font-medium text-slate-600 transition hover:text-brand-600"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-slate-200/90 pt-10 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} mygastro. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="rounded-full bg-accent-50 px-3 py-1 font-medium text-accent-800 ring-1 ring-accent-100">
              Demo UI
            </span>
            <span>No PHI stored · Not a medical device</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
