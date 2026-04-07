"use client";

import { useState } from "react";
import Spinner from "@/components/ui/Spinner";

export default function BookAppointmentForm() {
  const [date, setDate] = useState("");
  const [provider, setProvider] = useState("okonkwo");
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    const next = {};
    if (!date) next.date = "Pick a date";
    if (!String(reason || "").trim()) next.reason = "Add a short reason";
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1100);
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-accent-200 bg-gradient-to-br from-accent-50 to-white p-5 text-sm text-accent-900 shadow-soft">
        <p className="font-bold">Request received</p>
        <p className="mt-1 text-accent-800/90">
          We&apos;ll confirm your slot by email. (Demo — no request is sent.)
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
          Preferred date
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="mt-1.5 h-11 w-full rounded-2xl border border-slate-200 px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
        />
        {errors.date && <p className="mt-1 text-xs text-red-600">{errors.date}</p>}
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
          Provider
        </label>
        <select
          value={provider}
          onChange={(e) => setProvider(e.target.value)}
          className="mt-1.5 h-11 w-full rounded-2xl border border-slate-200 px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
        >
          <option value="okonkwo">Dr. James Okonkwo · GI</option>
          <option value="nair">Dr. Priya Nair · Hepatology</option>
        </select>
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
          Reason for visit
        </label>
        <textarea
          rows={3}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g. follow-up, new symptoms, procedure prep question"
          className="mt-1.5 w-full resize-none rounded-2xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
        />
        {errors.reason && <p className="mt-1 text-xs text-red-600">{errors.reason}</p>}
      </div>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 text-sm font-bold text-white shadow-md shadow-brand-600/20 transition hover:bg-brand-700 disabled:opacity-70"
      >
        {loading && <Spinner className="h-4 w-4 text-white" />}
        {loading ? "Submitting…" : "Request appointment"}
      </button>
    </form>
  );
}
