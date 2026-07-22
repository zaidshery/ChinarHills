"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ExternalLink,
  LogOut,
  Menu,
  X,
  LayoutDashboard,
  Users,
  Map,
  Images,
  Construction,
  Sparkles,
  CircleHelp,
  Settings,
  ListChecks,
} from "lucide-react";
import { adminLogoutAction } from "@/server/actions/admin-auth";

export interface NavItem {
  label: string;
  href: string;
  iconName: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Users,
  Map,
  Images,
  Construction,
  Sparkles,
  CircleHelp,
  Settings,
};

export function AdminHeaderClient({
  user,
  allowedNav,
}: {
  user: { name: string; email: string; role: string };
  allowedNav: NavItem[];
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* ONE Continuous Single Nav Bar */}
      <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-mist-grey/80 bg-white px-4 sm:px-8 shadow-xs backdrop-blur-md">
        {/* Mobile / Tablet Left: Hamburger Menu Button */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="grid size-10 place-items-center rounded-xl border border-mist-grey bg-gray-50/80 text-primary-navy transition-colors hover:bg-white focus-visible:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Desktop Left: Logo + Title Badge */}
        <div className="hidden items-center gap-3.5 lg:flex">
          <Link href="/admin/dashboard" className="flex items-center">
            <Image
              src="/images/brand/logo/desktop-header-logo-480x100.png"
              width={480}
              height={100}
              alt="Chinar Hills"
              priority
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </Link>
          <span className="h-5 w-px bg-mist-grey" aria-hidden="true" />
          <span className="rounded-full bg-primary-navy/5 px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-primary-navy">
            CMS Portal
          </span>
        </div>

        {/* Mobile / Tablet Center: Centered Logo */}
        <div className="flex justify-center lg:hidden flex-1">
          <Link href="/admin/dashboard">
            <Image
              src="/images/brand/logo/desktop-header-logo-480x100.png"
              width={480}
              height={100}
              alt="Chinar Hills"
              priority
              className="h-7 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Right side: User Profile & Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 place-items-center rounded-full bg-primary-navy text-accent-gold text-xs font-bold shadow-xs">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-xs font-bold leading-none text-primary-navy">{user.name}</p>
              <p className="mt-1 text-[10px] text-charcoal/60 leading-none">
                <span className="font-semibold text-chinar-red uppercase tracking-wider text-[9px] bg-chinar-red/10 px-1 py-0.5 rounded-xs mr-1">
                  {user.role.replaceAll("_", " ")}
                </span>
                {user.email}
              </p>
            </div>
          </div>

          <span className="hidden h-5 w-px bg-mist-grey sm:block" aria-hidden="true" />

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg border border-mist-grey bg-gray-50/60 px-3 text-xs font-semibold text-primary-navy transition-all hover:border-accent-gold hover:bg-white"
            >
              <span>View Website</span>
              <ExternalLink className="size-3.5 text-charcoal/60" aria-hidden="true" />
            </Link>

            <form action={adminLogoutAction}>
              <button
                type="submit"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-chinar-red/10 px-3 text-xs font-semibold text-chinar-red transition-all hover:bg-chinar-red hover:text-white"
              >
                <LogOut className="size-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Navigation Overlay Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-primary-navy/70 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer content */}
          <div className="relative z-10 w-4/5 max-w-xs bg-primary-navy p-6 text-white shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="rounded-full bg-accent-gold/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-gold">
                  CMS Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="grid size-8 place-items-center rounded-lg bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="size-5" />
                </button>
              </div>

              <nav className="mt-6 space-y-1.5">
                {allowedNav.map((item) => {
                  const Icon = iconMap[item.iconName] || LayoutDashboard;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                        isActive
                          ? "bg-accent-gold text-primary-navy font-bold shadow-md"
                          : "text-white/80 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <Icon className="size-5" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-white/10 pt-4 text-xs text-white/50 flex items-center gap-2">
              <ListChecks className="size-4 text-accent-gold" />
              <span>Server-Verified Security</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
