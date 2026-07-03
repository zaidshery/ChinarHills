"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/site-content";
import { cn } from "@/lib/utils";

type NavLinksProps = {
  className?: string;
};

export function NavLinks({ className }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className={className}>
      <ul className="flex items-center gap-2 xl:gap-3">
        {navLinks.map((link) => {
          const isActive =
            link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative rounded-md px-2.5 py-2 text-sm font-semibold text-primary transition-colors hover:text-chinar-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:px-3",
                  isActive &&
                    "bg-white text-chinar-red after:absolute after:inset-x-3 after:-bottom-1 after:h-px after:bg-accent",
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
