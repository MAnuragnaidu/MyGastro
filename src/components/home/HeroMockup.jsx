import {
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  ClockIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";

export default function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:mx-0">
      <div
        className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand-500/15 via-transparent to-accent-400/10 blur-2xl"
        aria-hidden
      />
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-float ring-1 ring-slate-900/5">
        <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50/90 to-white px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Next appointment</p>
              <p className="mt-1 font-display text-lg font-bold text-slate-900">Dr. James Okonkwo</p>
              <p className="text-sm text-slate-600">Gastroenterology · Downtown Clinic</p>
            </div>
            <span className="rounded-full bg-accent-50 px-3 py-1 text-xs font-bold text-accent-800 ring-1 ring-accent-100">
              Confirmed
            </span>
          </div>
        </div>
        <div className="space-y-4 p-5">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50/90 p-4 ring-1 ring-slate-100">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm ring-1 ring-slate-100">
              <CalendarDaysIcon className="h-6 w-6" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900">Apr 12, 2026</p>
              <p className="text-xs text-slate-500">10:30 AM · In person</p>
            </div>
            <ClockIcon className="h-5 w-5 shrink-0 text-slate-400" aria-hidden />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex flex-col items-start gap-2 rounded-2xl border border-slate-200/90 bg-white p-4 text-left transition hover:border-brand-200 hover:shadow-md"
            >
              <ChatBubbleLeftRightIcon className="h-5 w-5 text-brand-500" aria-hidden />
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500">Message</span>
              <span className="text-sm font-semibold text-slate-900">Care team</span>
            </button>
            <button
              type="button"
              className="flex flex-col items-start gap-2 rounded-2xl border border-slate-200/90 bg-white p-4 text-left transition hover:border-brand-200 hover:shadow-md"
            >
              <ShieldCheckIcon className="h-5 w-5 text-accent-600" aria-hidden />
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500">Records</span>
              <span className="text-sm font-semibold text-slate-900">View reports</span>
            </button>
          </div>
          <div className="rounded-2xl bg-brand-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-md shadow-brand-600/25">
            Reschedule or add telehealth
          </div>
        </div>
      </div>
      {/* floating stat pills — Practo-style trust */}
      <div className="pointer-events-none absolute -bottom-6 left-4 right-4 flex flex-wrap justify-center gap-2 sm:-bottom-8 sm:justify-end">
        <span className="pointer-events-auto rounded-full border border-white/80 bg-white/95 px-4 py-2 text-xs font-semibold text-slate-700 shadow-lg shadow-slate-900/10 backdrop-blur">
          4.9 ★ · 2.4k reviews
        </span>
        <span className="pointer-events-auto rounded-full border border-white/80 bg-white/95 px-4 py-2 text-xs font-semibold text-slate-700 shadow-lg shadow-slate-900/10 backdrop-blur">
          Verified specialists
        </span>
      </div>
    </div>
  );
}
