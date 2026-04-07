import Link from "next/link";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FeatureGrid from "@/components/home/FeatureGrid";
import Testimonials from "@/components/home/Testimonials";
import HeroMockup from "@/components/home/HeroMockup";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-hidden">
        <section className="relative bg-hero-mesh bg-white">
          <div
            className="pointer-events-none absolute inset-0 bg-grid-faint bg-grid opacity-[0.35]"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgb(255_255_255/0.2),rgb(246_248_252))]" aria-hidden />

          <div className="container-page relative pb-20 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
            <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-12 xl:gap-16">
              <div className="max-w-xl lg:max-w-none">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-200/90 bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-800 shadow-sm backdrop-blur">
                  <SparklesIcon className="h-4 w-4 text-brand-600" aria-hidden />
                  Trusted care network · AI-assisted workflows
                </div>
                <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 text-balance sm:text-5xl xl:text-[3.25rem]">
                  AI-powered Gastro Care
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 text-balance sm:text-xl">
                  Find specialists, book visits in minutes, and keep prep &amp; follow-ups organized —
                  the way leading healthcare apps do.
                </p>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <Link
                    href="/signup"
                    className="group inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-brand-600 px-8 text-base font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 hover:shadow-xl active:scale-[0.99]"
                  >
                    Book a consultation
                    <ArrowRightIcon className="h-5 w-5 transition group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                  <Link
                    href="/login"
                    className="inline-flex h-14 items-center justify-center rounded-2xl border border-slate-200/90 bg-white px-8 text-base font-semibold text-slate-800 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.99]"
                  >
                    Provider login
                  </Link>
                </div>
                <dl className="mt-12 grid grid-cols-2 gap-6 sm:mt-14 sm:flex sm:flex-wrap sm:gap-10">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Patients</dt>
                    <dd className="mt-1 font-display text-2xl font-bold text-slate-900">12k+</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Specialists</dt>
                    <dd className="mt-1 font-display text-2xl font-bold text-slate-900">180+</dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Cities</dt>
                    <dd className="mt-1 font-display text-2xl font-bold text-slate-900">24</dd>
                  </div>
                </dl>
                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-8 text-sm font-medium text-slate-600">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheckIcon className="h-5 w-5 text-brand-600" aria-hidden />
                    Secure &amp; HIPAA-minded UX
                  </span>
                  <span className="hidden h-4 w-px bg-slate-200 sm:block" aria-hidden />
                  <span className="inline-flex items-center gap-2">
                    <CheckBadgeIcon className="h-5 w-5 text-accent-600" aria-hidden />
                    Verified providers
                  </span>
                  <span className="hidden h-4 w-px bg-slate-200 lg:block" aria-hidden />
                  <span className="inline-flex items-center gap-2">
                    <UserGroupIcon className="h-5 w-5 text-slate-400" aria-hidden />
                    Video &amp; clinic visits
                  </span>
                </div>
              </div>

              <div className="relative flex justify-center pb-10 sm:pb-14 lg:justify-end lg:pb-6">
                <HeroMockup />
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-24 border-y border-slate-200/80 bg-white section-y">
          <div className="container-page">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16 xl:gap-20">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">Why mygastro</p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Care that feels coordinated — not fragmented
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-slate-600">
                  We combine structured intake, transparent scheduling, and clear visit summaries so
                  you always know the next step — similar to how top healthcare platforms guide
                  patients end-to-end.
                </p>
                <ul className="mt-10 space-y-5">
                  {[
                    "Guided intake mapped to GI-specific protocols",
                    "Prep & post-visit instructions in plain language",
                    "Dashboards for patients, clinicians, and operations",
                  ].map((line) => (
                    <li key={line} className="flex gap-4 text-[15px] leading-relaxed text-slate-700">
                      <span
                        className="mt-1.5 flex h-2 w-2 shrink-0 rounded-full bg-brand-500 ring-4 ring-brand-100"
                        aria-hidden
                      />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-br from-white via-brand-50/30 to-accent-50/40 p-8 shadow-soft sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-700">Snapshot</p>
                <dl className="mt-8 space-y-6">
                  <div className="flex items-baseline justify-between gap-4 border-b border-slate-200/70 pb-6">
                    <dt className="text-sm font-medium text-slate-600">Time to first available slot</dt>
                    <dd className="font-display text-3xl font-bold tabular-nums text-slate-900">36h</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-slate-200/70 pb-6">
                    <dt className="text-sm font-medium text-slate-600">No-show reduction (pilot)</dt>
                    <dd className="font-display text-3xl font-bold tabular-nums text-accent-700">−18%</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-sm font-medium text-slate-600">Patient comprehension score</dt>
                    <dd className="font-display text-3xl font-bold tabular-nums text-slate-900">92</dd>
                  </div>
                </dl>
                <p className="mt-8 text-xs font-medium text-slate-500">Illustrative metrics · demo only</p>
              </div>
            </div>
          </div>
        </section>

        <FeatureGrid />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
