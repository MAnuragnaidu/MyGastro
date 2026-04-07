"use client";

import { useState } from "react";
import Link from "next/link";
import { validateSignup } from "@/lib/validation";
import Spinner from "@/components/ui/Spinner";

const ROLES = [
  { id: "patient", label: "Patient" },
  { id: "doctor", label: "Doctor" },
];

export default function SignupForm() {
  const [role, setRole] = useState("patient");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [license, setLicense] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const next = validateSignup({
      name,
      email,
      password,
      confirm,
      roleExtra: role === "doctor" ? { license } : {},
    });
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 1000);
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-accent-200 bg-gradient-to-br from-accent-50 to-white p-7 text-center shadow-soft">
        <p className="font-display text-lg font-bold text-accent-900">Check your inbox</p>
        <p className="mt-2 text-sm leading-relaxed text-accent-900/85">
          We&apos;ve sent a confirmation link to <span className="font-semibold">{email}</span>. This is
          a demo — no email is actually sent.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex h-12 items-center justify-center rounded-2xl bg-brand-600 px-6 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700"
        >
          Go to login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <p className="text-sm font-medium text-slate-700">I am signing up as</p>
        <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-1.5">
          {ROLES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRole(r.id)}
              className={`rounded-xl px-2 py-2.5 text-sm font-bold transition ${
                role === r.id
                  ? "bg-white text-brand-800 shadow-md ring-1 ring-slate-200/90"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-700">
          Full name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 shadow-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
        />
        {errors.name && <p className="mt-1.5 text-sm text-red-600">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="signup-email" className="block text-sm font-medium text-slate-700">
          Email
        </label>
        <input
          id="signup-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 shadow-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
        />
        {errors.email && <p className="mt-1.5 text-sm text-red-600">{errors.email}</p>}
      </div>

      {role === "doctor" && (
        <div>
          <label htmlFor="license" className="block text-sm font-medium text-slate-700">
            Medical license number
          </label>
          <input
            id="license"
            name="license"
            value={license}
            onChange={(e) => setLicense(e.target.value)}
            className="mt-1.5 h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 shadow-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
          />
          {errors.license && <p className="mt-1.5 text-sm text-red-600">{errors.license}</p>}
        </div>
      )}

      <div>
        <label htmlFor="signup-password" className="block text-sm font-medium text-slate-700">
          Password
        </label>
        <input
          id="signup-password"
          name="password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 shadow-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
        />
        {errors.password && <p className="mt-1.5 text-sm text-red-600">{errors.password}</p>}
      </div>

      <div>
        <label htmlFor="confirm" className="block text-sm font-medium text-slate-700">
          Confirm password
        </label>
        <input
          id="confirm"
          name="confirm"
          type="password"
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          className="mt-1.5 h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 shadow-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
        />
        {errors.confirm && <p className="mt-1.5 text-sm text-red-600">{errors.confirm}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 hover:shadow-xl disabled:pointer-events-none disabled:opacity-70"
      >
        {loading && <Spinner className="h-4 w-4 text-white" />}
        {loading ? "Creating account…" : "Create account"}
      </button>

      <p className="text-center text-sm text-slate-600">
        Already registered?{" "}
        <Link href="/login" className="font-semibold text-brand-700 hover:text-brand-800">
          Sign in
        </Link>
      </p>
    </form>
  );
}
