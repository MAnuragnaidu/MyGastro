import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SignupForm from "@/components/auth/SignupForm";
import Logo from "@/components/ui/Logo";

export const metadata = {
  title: "Create account — mygastro",
  description: "Sign up for mygastro as a patient or doctor.",
};

export default function SignupPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-4rem)] bg-surface">
        <div className="container-page grid gap-12 py-12 lg:grid-cols-2 lg:items-start lg:gap-16 lg:py-20">
          <div className="hidden lg:block">
            <Link href="/" className="inline-flex">
              <Logo />
            </Link>
            <h1 className="mt-10 font-display text-4xl font-extrabold tracking-tight text-slate-900">
              Join mygastro
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">
              Create an account to book visits, message your care team, and keep prep instructions in
              one place.
            </p>
            <div className="mt-10 rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-7 text-sm text-brand-900 shadow-soft">
              <p className="font-bold">Clinicians</p>
              <p className="mt-2 leading-relaxed text-brand-800/95">
                Provider signup captures license details for demo purposes. In production, this would
                route through credentialing.
              </p>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-float sm:p-10">
              <div className="mb-6 lg:hidden">
                <Link href="/" className="inline-flex">
                  <Logo size="sm" />
                </Link>
                <h1 className="mt-6 font-display text-2xl font-bold text-slate-900">Create account</h1>
              </div>
              <div className="hidden lg:block">
                <h2 className="font-display text-xl font-bold text-slate-900">Create account</h2>
                <p className="mt-1 text-sm text-slate-600">Patients and doctors — pick your path below.</p>
              </div>
              <div className="mt-8">
                <SignupForm />
              </div>
            </div>
            <p className="mt-6 text-center text-sm text-slate-600">
              Prefer to explore first?{" "}
              <Link href="/login" className="font-semibold text-brand-700 hover:text-brand-800">
                Sign in to dashboards
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
