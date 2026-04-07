"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { validateLogin } from "@/lib/validation";
import Spinner from "@/components/ui/Spinner";

const ROLES = [
  { id: "patient", label: "Patient" },
  { id: "doctor", label: "Doctor" },
  { id: "admin", label: "Admin" },
];

const destinations = {
  patient: "/patient-dashboard",
  doctor: "/doctor-dashboard",
  admin: "/admin-dashboard",
};

export default function LoginForm() {
  const router = useRouter();
  const [role, setRole] = useState("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const next = validateLogin({ email, password });
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      router.push(destinations[role] || "/patient-dashboard");
    }, 900);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div>
        <p className="text-sm font-medium text-slate-700">Sign in as</p>
        <div
          className="mt-2 grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-1.5"
          role="tablist"
          aria-label="Login role"
        >
          {ROLES.map((r) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={role === r.id}
              onClick={() => setRole(r.id)}
              className={`rounded-xl px-2 py-2.5 text-center text-sm font-bold transition ${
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
        <label htmlFor="email" className="block text-sm font-medium text-slate-700">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
          placeholder="you@example.com"
        />
        {errors.email && <p className="mt-1.5 text-sm text-red-600">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-slate-700">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
          placeholder="••••••••"
        />
        {errors.password && <p className="mt-1.5 text-sm text-red-600">{errors.password}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 hover:shadow-xl active:scale-[0.99] disabled:pointer-events-none disabled:opacity-70"
      >
        {loading && <Spinner className="h-4 w-4 text-white" />}
        {loading ? "Signing in…" : `${ROLES.find((r) => r.id === role)?.label} login`}
      </button>

      <p className="text-center text-sm text-slate-600">
        No account?{" "}
        <Link href="/signup" className="font-semibold text-brand-700 hover:text-brand-800">
          Create one
        </Link>
      </p>
    </form>
  );
}
