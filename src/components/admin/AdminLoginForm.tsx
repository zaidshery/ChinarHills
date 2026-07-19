"use client";

import { useActionState } from "react";
import { LoaderCircle, LockKeyhole } from "lucide-react";
import {
  adminLoginAction,
} from "@/server/actions/admin-auth";
import type { AdminLoginState } from "@/server/actions/admin-auth";

const initialAdminLoginState: AdminLoginState = { error: "", email: "" };

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(
    adminLoginAction,
    initialAdminLoginState,
  );

  return (
    <form action={action} className="mt-7 grid gap-5">
      <div className="grid gap-2">
        <label htmlFor="admin-email" className="text-sm font-semibold text-primary-navy">
          Email address
        </label>
        <input
          id="admin-email"
          name="email"
          type="email"
          autoComplete="username"
          required
          defaultValue={state.email}
          disabled={pending}
          className="min-h-12 rounded-xl border border-mist-grey px-4 outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/25"
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="admin-password" className="text-sm font-semibold text-primary-navy">
          Password
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={12}
          disabled={pending}
          className="min-h-12 rounded-xl border border-mist-grey px-4 outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/25"
        />
      </div>
      {state.error ? (
        <p role="alert" className="rounded-xl border border-chinar-red/30 bg-chinar-red/[0.06] p-3 text-sm text-charcoal">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary-navy px-5 text-sm font-semibold text-white hover:bg-primary-navy/90 disabled:opacity-70"
      >
        {pending ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <LockKeyhole className="size-4" aria-hidden="true" />}
        {pending ? "Signing in..." : "Sign in securely"}
      </button>
    </form>
  );
}
