"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavLinksProps = {
  className?: string;
  links: ReadonlyArray<{ label: string; href: string }>;
};

export function NavLinks({ className, links }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className={className}>
      <ul className="flex items-center justify-center gap-1 xl:gap-2">
        {links.map((link) => {
          const isActive =
            link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative inline-flex h-10 items-center whitespace-nowrap rounded-full px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:bg-[#F8F5EF] hover:text-chinar-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:px-3.5 xl:text-[12px]",
                  isActive &&
                    "bg-white text-chinar-red after:absolute after:bottom-1 after:left-1/2 after:h-px after:w-6 after:-translate-x-1/2 after:bg-accent-gold",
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
