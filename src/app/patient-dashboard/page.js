import {
  CalendarIcon,
  DocumentTextIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import DashboardShell from "@/components/layout/DashboardShell";
import Card from "@/components/ui/Card";
import BookAppointmentForm from "@/components/dashboard/BookAppointmentForm";
import { patientAppointments, patientReports } from "@/lib/dummyData";

export const metadata = {
  title: "Patient dashboard — mygastro",
};

export default function PatientDashboardPage() {
  const next = patientAppointments[0];

  return (
    <DashboardShell
      role="patient"
      title="Patient portal"
      subtitle="Sarah M. · MG-10492"
    >
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Your care hub</h1>
        <p className="mt-1 text-slate-600">Upcoming visits, records, and profile — demo data.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="border-brand-100 bg-gradient-to-br from-white to-brand-50/40">
          <div className="flex items-start gap-3">
            <span className="rounded-lg bg-brand-100 p-2 text-brand-700">
              <CalendarIcon className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Next visit</p>
              <p className="mt-1 font-semibold text-slate-900">{next.doctor}</p>
              <p className="text-sm text-slate-600">
                {next.date} · {next.time}
              </p>
              <span className="mt-3 inline-flex rounded-full bg-accent-50 px-2.5 py-0.5 text-xs font-bold text-accent-800 ring-1 ring-accent-100">
                {next.status}
              </span>
            </div>
          </div>
        </Card>
        <Card>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Open tasks</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">2</p>
          <p className="mt-1 text-sm text-slate-600">Prep checklist for endoscopy · due Apr 10</p>
        </Card>
        <Card>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Messages</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">0</p>
          <p className="mt-1 text-sm text-slate-600">No unread from your care team</p>
        </Card>
      </div>

      <section id="book" className="scroll-mt-28">
        <h2 className="font-display text-lg font-semibold text-slate-900">Book appointment</h2>
        <p className="mt-1 text-sm text-slate-600">Request a new visit — we&apos;ll propose available times.</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <Card>
            <BookAppointmentForm />
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-900">Your upcoming</h3>
            <ul className="mt-4 space-y-3">
              {patientAppointments.map((a) => (
                <li
                  key={a.id}
                  className="flex flex-col gap-1 rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-3 text-sm transition hover:border-brand-100"
                >
                  <span className="font-medium text-slate-900">{a.doctor}</span>
                  <span className="text-slate-600">
                    {a.date} · {a.time} · {a.location}
                  </span>
                  <span className="text-xs font-semibold text-brand-700">{a.status}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      <section id="reports" className="scroll-mt-28">
        <h2 className="font-display text-lg font-semibold text-slate-900">Reports &amp; results</h2>
        <p className="mt-1 text-sm text-slate-600">Finalized documents available to download (demo).</p>
        <Card className="mt-4 overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Document</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Provider</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {patientReports.map((r) => (
                  <tr key={r.id} className="transition hover:bg-slate-50/80">
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-2 font-medium text-slate-900">
                        <DocumentTextIcon className="h-4 w-4 text-slate-400" aria-hidden />
                        {r.title}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{r.date}</td>
                    <td className="px-5 py-4 text-slate-600">{r.provider}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                        {r.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        className="text-sm font-semibold text-brand-700 transition hover:text-brand-800"
                      >
                        View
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
        <p className="mt-1 text-sm text-slate-600">Demographics and care preferences (read-only demo).</p>
        <Card className="mt-4">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-lg font-bold text-brand-800">
              SM
            </div>
            <div className="flex-1 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Full name</p>
                  <p className="mt-1 flex items-center gap-2 font-medium text-slate-900">
                    <UserIcon className="h-4 w-4 text-slate-400" aria-hidden />
                    Sarah M.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">MRN</p>
                  <p className="mt-1 font-medium text-slate-900">MG-10492</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Date of birth</p>
                  <p className="mt-1 text-slate-800">Jan 14, 1988</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Primary pharmacy</p>
                  <p className="mt-1 text-slate-800">Downtown Care Pharmacy</p>
                </div>
              </div>
              <button
                type="button"
                className="rounded-lg text-sm font-semibold text-brand-700 transition hover:text-brand-800"
              >
                Request profile update
              </button>
            </div>
          </div>
        </Card>
      </section>
    </DashboardShell>
  );
}
