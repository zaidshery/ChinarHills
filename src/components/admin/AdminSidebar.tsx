import Link from "next/link";
import { CircleHelp, Construction, Images, LayoutDashboard, ListChecks, Map, Settings, Sparkles, Users } from "lucide-react";
import type { UserRole } from "@/generated/prisma/client";
import { roleHasPermission, type AdminPermission } from "@/lib/admin/authorization";

const links: Array<{ label: string; href: string; icon: typeof LayoutDashboard; permission: AdminPermission }> = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard, permission: "dashboard:view" },
  { label: "Leads", href: "/admin/leads", icon: Users, permission: "leads:view" },
  { label: "Plots", href: "/admin/plots", icon: Map, permission: "plots:manage" },
  { label: "Gallery", href: "/admin/gallery", icon: Images, permission: "content:manage" },
  { label: "Construction", href: "/admin/construction", icon: Construction, permission: "content:manage" },
  { label: "Amenities", href: "/admin/amenities", icon: Sparkles, permission: "content:manage" },
  { label: "FAQ", href: "/admin/faq", icon: CircleHelp, permission: "content:manage" },
  { label: "Settings", href: "/admin/settings", icon: Settings, permission: "settings:manage" },
];

export function AdminSidebar({ role }: { role: UserRole }) {
  return (
    <aside className="border-b border-white/10 bg-primary-navy p-4 text-white lg:min-h-[calc(100vh-74px)] lg:w-64 lg:border-b-0 lg:border-r lg:p-5">
      <p className="px-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent-gold">Chinar Hills CMS</p>
      <nav aria-label="Admin navigation" className="mt-4">
        <ul className="grid grid-cols-2 gap-1 sm:grid-cols-4 lg:grid-cols-1">
          {links.filter((link) => roleHasPermission(role, link.permission)).map((link) => {
            const Icon = link.icon;
            return (
              <li key={link.href}>
                <Link href={link.href} className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm text-white/85 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold">
                  <Icon className="size-4 text-accent-gold" aria-hidden="true" />
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="mt-5 border-t border-white/10 pt-4 text-xs leading-5 text-white/55">
        <ListChecks className="mb-2 size-4 text-accent-gold" aria-hidden="true" />
        Changes are permission-checked again on the server.
      </div>
    </aside>
  );
}
