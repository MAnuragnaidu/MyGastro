export default function Loading() {
  return (
    <div className="min-h-screen animate-pulse bg-slate-50">
      <div className="h-16 border-b border-slate-200 bg-white" />
      <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
        <div className="h-8 w-56 rounded-lg bg-slate-200" />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80" />
          ))}
        </div>
        <div className="mt-8 space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80" />
          ))}
        </div>
      </div>
    </div>
  );
}
