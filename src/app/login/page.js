import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LoginForm from "@/components/auth/LoginForm";
import Logo from "@/components/ui/Logo";

export const metadata = {
  title: "Sign in — mygastro",
  description: "Sign in to mygastro as a patient, doctor, or administrator.",
};

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-4rem)] bg-surface">
        <div className="container-page grid gap-12 py-12 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
          <div className="hidden lg:block">
            <Link href="/" className="inline-flex">
              <Logo />
            </Link>
            <h1 className="mt-10 font-display text-4xl font-extrabold tracking-tight text-slate-900">
              Welcome back
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">
              Access your dashboard with role-specific tools. This is a UI demo — credentials are not
              verified.
            </p>
            <ul className="mt-10 space-y-4 text-[15px] leading-relaxed text-slate-700">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                Patients: appointments, reports, and profile.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                Doctors: today&apos;s schedule and panel.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                Admins: directory and operational analytics.
              </li>
            </ul>
          </div>
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-float sm:p-10">
              <div className="mb-8 lg:hidden">
                <Link href="/" className="inline-flex">
                  <Logo size="sm" />
                </Link>
                <h1 className="mt-6 font-display text-2xl font-bold text-slate-900">Sign in</h1>
                <p className="mt-2 text-sm text-slate-600">Choose your role and enter any valid-format credentials.</p>
              </div>
              <div className="hidden lg:block">
                <h2 className="font-display text-xl font-bold text-slate-900">Sign in</h2>
                <p className="mt-1 text-sm text-slate-600">Demo — validation only, no backend.</p>
              </div>
              <div className="mt-8">
                <LoginForm />
              </div>
            </div>
            <p className="mt-6 text-center text-xs text-slate-500">
              By continuing you agree to our{" "}
              <Link href="#" className="underline hover:text-slate-700">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="#" className="underline hover:text-slate-700">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
