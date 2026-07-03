"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { CTAButton } from "@/components/brand/CTAButton";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks, siteContent } from "@/data/site-content";

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-10 rounded-full border border-accent/35 bg-white/80 text-primary hover:bg-card hover:text-chinar-red lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="size-4.5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="bg-white">
        <SheetHeader>
          <Logo
            variant="horizontal"
            sizes="210px"
          />
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SheetDescription className="sr-only">
            {siteContent.name} primary navigation menu
          </SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile primary navigation" className="mt-8">
          <ul className="grid gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-md border border-transparent px-3 py-3 text-sm font-semibold text-primary transition-colors hover:border-accent hover:bg-card hover:text-chinar-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 grid gap-3">
          <CTAButton href="/contact">Enquire</CTAButton>
          <CTAButton href="/contact" variant="outline">
            WhatsApp Brochure
          </CTAButton>
        </div>
      </SheetContent>
    </Sheet>
  );
}
