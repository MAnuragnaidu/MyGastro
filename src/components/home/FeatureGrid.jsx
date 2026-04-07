import {
  CpuChipIcon,
  CalendarDaysIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import Card from "@/components/ui/Card";

const items = [
  {
    icon: CpuChipIcon,
    title: "AI-assisted triage",
    description:
      "Structured symptom intake and evidence-based prompts help clinicians prioritize what matters before the visit.",
    accent: "from-brand-500/10 to-brand-600/5",
    iconClass: "text-brand-600",
  },
  {
    icon: CalendarDaysIcon,
    title: "Frictionless scheduling",
    description:
      "Real-time availability, reminders, and telehealth — tuned for GI workflows, prep, and procedure pathways.",
    accent: "from-accent-500/15 to-accent-600/5",
    iconClass: "text-accent-600",
  },
  {
    icon: UserGroupIcon,
    title: "Expert specialists",
    description:
      "Board-certified gastroenterologists and hepatologists with shared care plans and clear visit summaries.",
    accent: "from-slate-500/10 to-brand-500/5",
    iconClass: "text-slate-700",
  },
];

export default function FeatureGrid() {
  return (
    <section id="services" className="scroll-mt-24 bg-surface section-y">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">Platform</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything in one healthcare-grade experience
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Purpose-built modules that mirror how real clinics operate — not generic widgets pasted on a
            landing page.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:gap-8 md:grid-cols-3">
          {items.map((item) => (
            <Card key={item.title} hover className="relative flex flex-col overflow-hidden">
              <div
                className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${item.accent} blur-2xl`}
                aria-hidden
              />
              <span
                className={`relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-md ring-1 ring-slate-200/80 ${item.iconClass}`}
              >
                <item.icon className="h-7 w-7" aria-hidden />
              </span>
              <h3 className="relative mt-6 font-display text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="relative mt-3 flex-1 text-[15px] leading-relaxed text-slate-600">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
