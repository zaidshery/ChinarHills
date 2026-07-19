import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="bg-[#f7f5f1] px-4 py-14 sm:py-20">
      <section className="mx-auto max-w-md rounded-[1.5rem] border border-mist-grey bg-white p-6 shadow-[0_18px_50px_rgba(2,19,50,0.1)] sm:p-8">
        <span className="grid size-12 place-items-center rounded-full bg-primary-navy text-accent-gold">
          <ShieldCheck className="size-6" aria-hidden="true" />
        </span>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-chinar-red">Protected CMS</p>
        <h1 className="mt-2 text-4xl text-primary-navy">Administrator Sign In</h1>
        <p className="mt-3 text-sm leading-6 text-charcoal">
          Access is limited to active Chinar Hills administrators and editors.
        </p>
        {error === "configuration" ? (
          <p role="alert" className="mt-5 rounded-xl border border-accent-gold/45 bg-[#f7f2e8] p-3 text-sm leading-6 text-charcoal">
            Admin authentication requires the production database and Auth.js secret to be configured.
          </p>
        ) : null}
        <AdminLoginForm />
      </section>
    </main>
  );
}
