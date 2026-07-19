import "server-only";

import { auth } from "../../../auth";
import type { User, UserRole } from "@/generated/prisma/client";
import { getPrismaClient } from "@/lib/prisma";
import { redirect } from "next/navigation";

export type AdminPermission =
  | "dashboard:view"
  | "leads:view"
  | "leads:manage"
  | "leads:export"
  | "plots:manage"
  | "content:manage"
  | "settings:manage"
  | "media:upload";

const rolePermissions: Record<UserRole, readonly AdminPermission[]> = {
  SUPER_ADMIN: ["dashboard:view", "leads:view", "leads:manage", "leads:export", "plots:manage", "content:manage", "settings:manage", "media:upload"],
  ADMIN: ["dashboard:view", "leads:view", "leads:manage", "leads:export", "plots:manage", "content:manage", "settings:manage", "media:upload"],
  EDITOR: ["dashboard:view", "content:manage", "media:upload"],
};

export class AdminAuthenticationError extends Error {}
export class AdminAuthorizationError extends Error {}

export function roleHasPermission(role: UserRole, permission: AdminPermission) {
  return rolePermissions[role].includes(permission);
}

export async function getCurrentAdmin(): Promise<User | null> {
  const session = await auth();
  if (!session?.user?.id) return null;

  const user = await getPrismaClient().user.findUnique({
    where: { id: session.user.id },
  });
  return user?.isActive ? user : null;
}

export async function requireAdminPermission(permission: AdminPermission) {
  const user = await getCurrentAdmin();
  if (!user) throw new AdminAuthenticationError("Authentication required");
  if (!roleHasPermission(user.role, permission)) {
    throw new AdminAuthorizationError("Permission denied");
  }
  return user;
}

export async function requireAdminPage(permission: AdminPermission) {
  try {
    return await requireAdminPermission(permission);
  } catch (error) {
    if (error instanceof AdminAuthorizationError) {
      redirect("/admin/dashboard?error=forbidden");
    }
    redirect("/admin/login?error=configuration");
  }
}
