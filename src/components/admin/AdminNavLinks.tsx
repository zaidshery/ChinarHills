"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleHelp, Construction, Images, LayoutDashboard, Map, Settings, Sparkles, Users } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  iconName: string;
};

const iconMap = {
  LayoutDashboard,
  Users,
  Map,
  Images,
  Construction,
  Sparkles,
  CircleHelp,
  Settings,
};

export function AdminNavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-1">
      {items.map((item) => {
        const Icon = iconMap[item.iconName as keyof typeof iconMap] || LayoutDashboard;
        const isActive = pathname === item.href || (item.href !== "/admin/dashboard" && pathname?.startsWith(`${item.href}`));
        
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className={`flex min-h-11 items-center gap-3 rounded-xl px-3.5 text-sm font-medium transition-all ${
                isActive
                  ? "bg-accent-gold text-primary-navy font-semibold shadow-md shadow-accent-gold/20"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className={`size-4 ${isActive ? "text-primary-navy" : "text-accent-gold"}`} aria-hidden="true" />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
