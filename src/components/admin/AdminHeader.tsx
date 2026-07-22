import type { User } from "@/generated/prisma/client";
import { roleHasPermission, type AdminPermission } from "@/lib/admin/authorization";
import { AdminHeaderClient, type NavItem } from "@/components/admin/AdminHeaderClient";

const navItems: Array<{ label: string; href: string; iconName: string; permission: AdminPermission }> = [
  { label: "Dashboard", href: "/admin/dashboard", iconName: "LayoutDashboard", permission: "dashboard:view" },
  { label: "Leads", href: "/admin/leads", iconName: "Users", permission: "leads:view" },
  { label: "Plots", href: "/admin/plots", iconName: "Map", permission: "plots:manage" },
  { label: "Gallery", href: "/admin/gallery", iconName: "Images", permission: "content:manage" },
  { label: "Construction", href: "/admin/construction", iconName: "Construction", permission: "content:manage" },
  { label: "Amenities", href: "/admin/amenities", iconName: "Sparkles", permission: "content:manage" },
  { label: "FAQ", href: "/admin/faq", iconName: "CircleHelp", permission: "content:manage" },
  { label: "Settings", href: "/admin/settings", iconName: "Settings", permission: "settings:manage" },
];

export function AdminHeader({ user }: { user: User }) {
  const allowedNav: NavItem[] = navItems
    .filter((item) => roleHasPermission(user.role, item.permission))
    .map(({ label, href, iconName }) => ({ label, href, iconName }));

  return (
    <AdminHeaderClient
      user={{ name: user.name, email: user.email, role: user.role }}
      allowedNav={allowedNav}
    />
  );
}
