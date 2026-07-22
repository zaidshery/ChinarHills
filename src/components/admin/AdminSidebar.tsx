import { ListChecks } from "lucide-react";
import type { UserRole } from "@/generated/prisma/client";
import { roleHasPermission, type AdminPermission } from "@/lib/admin/authorization";
import { AdminNavLinks, type NavItem } from "@/components/admin/AdminNavLinks";

const links: Array<{ label: string; href: string; iconName: string; permission: AdminPermission }> = [
  { label: "Dashboard", href: "/admin/dashboard", iconName: "LayoutDashboard", permission: "dashboard:view" },
  { label: "Leads", href: "/admin/leads", iconName: "Users", permission: "leads:view" },
  { label: "Plots", href: "/admin/plots", iconName: "Map", permission: "plots:manage" },
  { label: "Gallery", href: "/admin/gallery", iconName: "Images", permission: "content:manage" },
  { label: "Construction", href: "/admin/construction", iconName: "Construction", permission: "content:manage" },
  { label: "Amenities", href: "/admin/amenities", iconName: "Sparkles", permission: "content:manage" },
  { label: "FAQ", href: "/admin/faq", iconName: "CircleHelp", permission: "content:manage" },
  { label: "Settings", href: "/admin/settings", iconName: "Settings", permission: "settings:manage" },
];

export function AdminSidebar({ role }: { role: UserRole }) {
  const allowedItems: NavItem[] = links
    .filter((link) => roleHasPermission(role, link.permission))
    .map(({ label, href, iconName }) => ({ label, href, iconName }));

  return (
    <aside className="hidden lg:flex w-64 shrink-0 border-r border-white/10 bg-primary-navy p-6 text-white min-h-[calc(100vh-64px)] flex-col justify-between">
      <div>
        <nav aria-label="Admin navigation">
          <p className="px-3 mb-3 text-[10px] font-bold uppercase tracking-widest text-white/40">Navigation</p>
          <AdminNavLinks items={allowedItems} />
        </nav>
      </div>

      {/* Footer Info */}
      <div className="mt-8 mb-6 border-t border-white/10 pt-4 text-[11px] text-white/60 flex items-center gap-2 px-1">
        <ListChecks className="size-4 shrink-0 text-accent-gold" aria-hidden="true" />
        <span className="font-medium truncate">Server-Verified Security</span>
      </div>
    </aside>
  );
}
