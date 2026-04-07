import { StarIcon } from "@heroicons/react/24/solid";
import { ChatBubbleBottomCenterTextIcon } from "@heroicons/react/24/outline";
import Card from "@/components/ui/Card";
import { testimonials } from "@/lib/dummyData";

export default function Testimonials() {
  return (
    <section className="border-t border-slate-200/80 bg-white section-y">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">Reviews</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Loved by patients and care teams
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Clear communication, less back-and-forth, and a modern portal that finally feels
              trustworthy.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex items-center gap-1 rounded-2xl bg-amber-50 px-4 py-2.5 ring-1 ring-amber-100">
              {[1, 2, 3, 4, 5].map((s) => (
                <StarIcon key={s} className="h-5 w-5 text-amber-400" aria-hidden />
              ))}
              <span className="ml-2 text-sm font-bold text-amber-900">4.9</span>
            </div>
            <p className="text-sm font-medium text-slate-500">Based on demo testimonials</p>
          </div>
        </div>
        <ul className="mt-14 grid gap-6 sm:gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.id}>
              <Card className="relative flex h-full flex-col overflow-hidden" hover>
                <ChatBubbleBottomCenterTextIcon
                  className="absolute right-5 top-5 h-10 w-10 text-brand-100"
                  aria-hidden
                />
                <p className="relative text-[15px] leading-relaxed text-slate-700">&ldquo;{t.quote}&rdquo;</p>
                <div className="relative mt-8 flex items-center gap-4 border-t border-slate-100 pt-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white shadow-md">
                    {t.initials}
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{t.name}</p>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
