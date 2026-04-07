import { ClockIcon, UserGroupIcon, UserIcon } from "@heroicons/react/24/outline";
import DashboardShell from "@/components/layout/DashboardShell";
import Card from "@/components/ui/Card";
import { doctorAppointments, doctorPatients } from "@/lib/dummyData";

export const metadata = {
  title: "Doctor dashboard — mygastro",
};

export default function DoctorDashboardPage() {
  return (
    <DashboardShell
      role="doctor"
      title="Clinician workspace"
      subtitle="Dr. James Okonkwo · Gastroenterology"
    >
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Today&apos;s practice</h1>
        <p className="mt-1 text-slate-600">Schedule, panel, and profile — demo data.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card hover>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Visits today</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">8</p>
          <p className="mt-1 text-sm text-slate-600">3 telehealth · 5 in clinic</p>
        </Card>
        <Card hover>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Open results</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">5</p>
          <p className="mt-1 text-sm text-slate-600">2 require sign-off</p>
        </Card>
        <Card hover>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Panel size</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">184</p>
          <p className="mt-1 text-sm text-slate-600">Active under your care</p>
        </Card>
      </div>

      <section id="appointments" className="scroll-mt-28">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">Appointments</h2>
            <p className="text-sm text-slate-600">Next few slots on your calendar (demo).</p>
          </div>
          <button
            type="button"
            className="self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50"
          >
            Open full schedule
          </button>
        </div>
        <ul className="mt-4 space-y-3">
          {doctorAppointments.map((a) => (
            <li key={a.id}>
              <Card hover className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="rounded-lg bg-brand-50 p-2 text-brand-700">
                    <ClockIcon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{a.patient}</p>
                    <p className="text-sm text-slate-600">{a.reason}</p>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {a.date} · {a.time} · {a.type}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 sm:shrink-0">
                  <button
                    type="button"
                    className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
                  >
                    Open chart
                  </button>
                  <button
                    type="button"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    Message
                  </button>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section id="patients" className="scroll-mt-28">
        <h2 className="font-display text-lg font-semibold text-slate-900">Patient list</h2>
        <p className="mt-1 text-sm text-slate-600">Recently active patients on your panel.</p>
        <Card className="mt-4 overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Patient</th>
                  <th className="px-5 py-3">MRN</th>
                  <th className="px-5 py-3">Last visit</th>
                  <th className="px-5 py-3">Flag</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {doctorPatients.map((p) => (
                  <tr key={p.id} className="transition hover:bg-slate-50/80">
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-2 font-medium text-slate-900">
                        <UserGroupIcon className="h-4 w-4 text-slate-400" aria-hidden />
                        {p.name}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{p.mrn}</td>
                    <td className="px-5 py-4 text-slate-600">{p.lastVisit}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-900 ring-1 ring-amber-100">
                        {p.flag}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        className="text-sm font-semibold text-brand-700 hover:text-brand-800"
                      >
                        Chart
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>

      <section id="profile" className="scroll-mt-28">
        <h2 className="font-display text-lg font-semibold text-slate-900">Profile</h2>
        <p className="mt-1 text-sm text-slate-600">Provider details (demo).</p>
        <Card className="mt-4">
          <div className="flex flex-col gap-6 sm:flex-row">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-lg font-bold text-white">
              JO
            </div>
            <div className="flex-1 space-y-3">
              <p className="flex items-center gap-2 font-display text-xl font-semibold text-slate-900">
                <UserIcon className="h-5 w-5 text-slate-400" aria-hidden />
                Dr. James Okonkwo
              </p>
              <p className="text-sm text-slate-600">Gastroenterology · mygastro Medical Group</p>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  NPI · 1234567890
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  License · MD-000000
                </span>
              </div>
            </div>
          </div>
        </Card>
      </section>
    </DashboardShell>
  );
}
