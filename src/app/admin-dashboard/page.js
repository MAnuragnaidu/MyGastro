import {
  ArrowTrendingUpIcon,
  UserGroupIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import DashboardShell from "@/components/layout/DashboardShell";
import Card from "@/components/ui/Card";
import { adminAnalytics, adminDoctors, adminPatients } from "@/lib/dummyData";

export const metadata = {
  title: "Admin dashboard — mygastro",
};

export default function AdminDashboardPage() {
  return (
    <DashboardShell
      role="admin"
      title="Operations"
      subtitle="System administrator · demo"
    >
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Network overview</h1>
        <p className="mt-1 text-slate-600">Directory management and high-level analytics — demo data.</p>
      </div>

      <section id="doctors" className="scroll-mt-28">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">Manage doctors</h2>
            <p className="text-sm text-slate-600">Specialists connected to the network.</p>
          </div>
          <button
            type="button"
            className="self-start rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Invite provider
          </button>
        </div>
        <Card className="mt-4 overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Specialty</th>
                  <th className="px-5 py-3">Panel</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {adminDoctors.map((d) => (
                  <tr key={d.id} className="transition hover:bg-slate-50/80">
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-2 font-medium text-slate-900">
                        <UsersIcon className="h-4 w-4 text-slate-400" aria-hidden />
                        {d.name}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{d.specialty}</td>
                    <td className="px-5 py-4 text-slate-600">{d.patients}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${
                          d.status === "Active"
                            ? "bg-accent-50 text-accent-800 ring-accent-100"
                            : "bg-slate-100 text-slate-700 ring-slate-200"
                        }`}
                      >
                        {d.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        className="text-sm font-semibold text-brand-700 hover:text-brand-800"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>

      <section id="patients" className="scroll-mt-28">
        <h2 className="font-display text-lg font-semibold text-slate-900">Manage patients</h2>
        <p className="mt-1 text-sm text-slate-600">Engagement and coverage snapshot.</p>
        <Card className="mt-4 overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Patient</th>
                  <th className="px-5 py-3">Plan</th>
                  <th className="px-5 py-3">Last active</th>
                  <th className="px-5 py-3">Risk</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {adminPatients.map((p) => (
                  <tr key={p.id} className="transition hover:bg-slate-50/80">
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-2 font-medium text-slate-900">
                        <UserGroupIcon className="h-4 w-4 text-slate-400" aria-hidden />
                        {p.name}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{p.plan}</td>
                    <td className="px-5 py-4 text-slate-600">{p.lastActive}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                        {p.risk}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        className="text-sm font-semibold text-brand-700 hover:text-brand-800"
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

      <section id="analytics" className="scroll-mt-28">
        <h2 className="font-display text-lg font-semibold text-slate-900">Analytics overview</h2>
        <p className="mt-1 text-sm text-slate-600">Key operational indicators (illustrative).</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {adminAnalytics.map((a) => (
            <Card key={a.label} hover>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{a.label}</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">{a.value}</p>
                </div>
                <span className="rounded-xl bg-accent-50 p-2.5 text-accent-700 ring-1 ring-accent-100">
                  <ArrowTrendingUpIcon className="h-5 w-5" aria-hidden />
                </span>
              </div>
              <p className="mt-3 text-sm font-bold text-accent-700">{a.delta}</p>
              <p className="text-xs text-slate-500">vs. prior period</p>
            </Card>
          ))}
        </div>
      </section>
    </DashboardShell>
  );
}
