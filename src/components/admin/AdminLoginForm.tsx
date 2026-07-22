"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff, LoaderCircle, LockKeyhole, Mail } from "lucide-react";
import { adminLoginAction, type AdminLoginState } from "@/server/actions/admin-auth";

const initialAdminLoginState: AdminLoginState = { error: "", email: "" };

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(adminLoginAction, initialAdminLoginState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={action} className="mt-6 grid gap-5">
      <div className="grid gap-1.5">
        <label htmlFor="admin-email" className="text-xs font-bold uppercase tracking-wider text-primary-navy">
          Email Address
        </label>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-charcoal/40" aria-hidden="true" />
          <input
            id="admin-email"
            name="email"
            type="email"
            autoComplete="username"
            required
            defaultValue={state.email}
            disabled={pending}
            placeholder="admin@chinarhills.com"
            className="min-h-12 w-full rounded-xl border border-mist-grey/80 bg-white pl-10 pr-4 text-sm font-medium text-charcoal outline-none transition-all focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 disabled:bg-gray-50"
          />
        </div>
      </div>

      <div className="grid gap-1.5">
        <label htmlFor="admin-password" className="text-xs font-bold uppercase tracking-wider text-primary-navy">
          Password
        </label>
        <div className="relative">
          <LockKeyhole className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-charcoal/40" aria-hidden="true" />
          <input
            id="admin-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            minLength={12}
            disabled={pending}
            placeholder="••••••••••••"
            className="min-h-12 w-full rounded-xl border border-mist-grey/80 bg-white pl-10 pr-10 text-sm font-medium text-charcoal outline-none transition-all focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 disabled:bg-gray-50"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-charcoal focus:outline-none"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
      </div>

      {state.error ? (
        <div role="alert" className="rounded-xl border border-chinar-red/30 bg-chinar-red/10 p-3 text-xs font-medium text-chinar-red">
          {state.error}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary-navy px-5 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-primary-navy/20 transition-all hover:bg-primary-navy/90 hover:shadow-xl active:scale-[0.99] disabled:opacity-70"
      >
        {pending ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <LockKeyhole className="size-4" aria-hidden="true" />}
        {pending ? "Signing in..." : "Sign In to Dashboard"}
      </button>
    </form>
  );
}
