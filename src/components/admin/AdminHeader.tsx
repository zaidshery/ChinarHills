import { LogOut } from "lucide-react";
import type { User } from "@/generated/prisma/client";
import { adminLogoutAction } from "@/server/actions/admin-auth";

export function AdminHeader({ user }: { user: User }) {
  return (
    <header className="flex flex-col gap-3 border-b border-mist-grey bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-semibold text-primary-navy">{user.name}</p>
        <p className="text-xs text-charcoal/60">{user.role.replaceAll("_", " ")} · {user.email}</p>
      </div>
      <form action={adminLogoutAction}>
        <button type="submit" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-mist-grey px-4 text-xs font-semibold text-primary-navy hover:border-accent-gold">
          <LogOut className="size-4" aria-hidden="true" /> Sign out
        </button>
      </form>
    </header>
  );
}
