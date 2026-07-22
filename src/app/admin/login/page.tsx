import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const metadata: Metadata = {
  title: "Admin Sign In | Chinar Hills CMS",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-primary-navy font-body text-white">
      {/* Premium ambient lighting */}
      <div className="pointer-events-none absolute -top-40 -left-40 size-[600px] rounded-full bg-[radial-gradient(circle,rgba(200,162,90,0.12)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 size-[600px] rounded-full bg-[radial-gradient(circle,rgba(230,69,69,0.12)_0%,transparent_70%)]" />
      
      {/* Top Header Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between p-6 sm:px-10">
        <div className="inline-flex items-center rounded-2xl bg-white px-4 py-2 shadow-md">
          <Logo
            variant="horizontal"
            priority
            sizes="200px"
            imageClassName="h-8 sm:h-9 w-auto object-contain"
          />
        </div>
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold tracking-wider text-white/90 transition-all hover:border-accent-gold hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          Back to Website
        </Link>
      </header>

      {/* Main Login Card Container */}
      <section className="relative z-10 mx-auto my-auto w-full max-w-md px-4 py-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white p-7 text-charcoal shadow-[0_25px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-10">
          {/* Top Gold Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-accent-gold via-[#e8c886] to-accent-gold" />
          
          <div className="flex items-center justify-between">
            <span className="grid size-12 place-items-center rounded-2xl bg-primary-navy text-accent-gold shadow-md">
              <ShieldCheck className="size-6" aria-hidden="true" />
            </span>
            <span className="rounded-full bg-chinar-red/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-chinar-red">
              Protected CMS
            </span>
          </div>

          <h1 className="mt-6 font-heading text-3xl font-bold tracking-tight text-primary-navy sm:text-4xl">
            Admin Sign In
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
            Welcome to the Chinar Hills Township Management Portal.
          </p>

          {error === "configuration" ? (
            <div role="alert" className="mt-4 rounded-xl border border-chinar-red/30 bg-chinar-red/10 p-3.5 text-xs font-medium text-chinar-red">
              Admin authentication requires production database credentials and AUTH_SECRET to be configured in .env.
            </div>
          ) : null}

          <AdminLoginForm />
        </div>
      </section>

      {/* Footer info */}
      <footer className="relative z-10 p-6 text-center text-xs text-white/50">
        <p>© {new Date().getFullYear()} Chinar Hills Township. Secure Administrator Portal.</p>
      </footer>
    </main>
  );
}
