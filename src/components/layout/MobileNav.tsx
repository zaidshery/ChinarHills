"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, PhoneCall } from "lucide-react";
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
import { siteContent } from "@/data/site-content";
import { cn } from "@/lib/utils";

const drawerId = "mobile-navigation-drawer";

const mobileNavLinks = [
  { label: "Home", href: "/" },
  { label: "About Chinar Hills", href: "/about" },
  { label: "Location", href: "/location" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Plot Details", href: "/plots" },
  { label: "Contact", href: "/contact" },
] as const;

function normalizePhoneNumber(value: string) {
  return value.replace(/[^\d+]/g, "");
}

function getWhatsAppHref(value: string) {
  const digitsOnly = value.replace(/\D/g, "");

  return digitsOnly ? `https://wa.me/${digitsOnly}` : "/contact";
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ?? "";
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "";
  const phoneHref = `tel:${normalizePhoneNumber(contactPhone)}`;
  const whatsappHref = getWhatsAppHref(whatsappNumber);
  const phoneLabel = contactPhone || siteContent.contactLabel;
  const whatsappLabel = whatsappNumber || "WhatsApp number pending confirmation";
  const closeDrawer = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-11 rounded-md p-0 text-primary hover:bg-[#F5F7FA] hover:text-primary active:opacity-75 xl:hidden"
          aria-label="Open navigation menu"
          aria-controls={drawerId}
          aria-expanded={open}
        >
          <Menu className="size-6" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent
        id={drawerId}
        side="left"
        className="w-[82vw] max-w-[340px] overflow-y-auto border-accent/35 bg-[#F8F5EF] px-5 pb-7 pt-6 sm:w-[340px]"
      >
        <SheetHeader className="pr-12">
          <Logo
            variant="horizontal"
            sizes="210px"
            imageClassName="h-[52px] w-auto"
          />
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SheetDescription className="sr-only">
            {siteContent.name} primary navigation menu
          </SheetDescription>
        </SheetHeader>

        <nav aria-label="Mobile primary navigation" className="mt-9">
          <ul className="grid gap-1.5">
            {mobileNavLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={closeDrawer}
                    className={cn(
                      "flex items-center justify-between rounded-md border border-transparent px-3 py-3.5 text-[15px] font-semibold text-primary transition-colors hover:border-accent/35 hover:bg-white/80 hover:text-[#D7262D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive &&
                        "border-accent/45 bg-white text-[#D7262D] shadow-[0_8px_22px_rgba(45,46,51,0.06)]",
                    )}
                  >
                    <span>{link.label}</span>
                    <span
                      className={cn(
                        "h-px w-5 bg-accent opacity-0 transition-opacity",
                        isActive && "opacity-100",
                      )}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-8">
          <CTAButton href="/contact" className="h-11 w-full" onClick={closeDrawer}>
            Book Site Visit
          </CTAButton>
        </div>

        <div className="mt-7 border-t border-accent/35 pt-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary/70">
            Contact
          </p>
          <div className="grid gap-2.5">
            <a
              href={phoneHref}
              onClick={closeDrawer}
              className="flex items-center gap-3 rounded-md bg-white/80 p-3 text-sm text-primary transition-colors hover:bg-white hover:text-[#D7262D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="grid size-9 place-items-center rounded-md border border-accent/35 text-primary">
                <PhoneCall className="size-4.5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-primary/55">
                  Call
                </span>
                <span className="block break-words font-semibold leading-5">
                  {phoneLabel}
                </span>
              </span>
            </a>
            <a
              href={whatsappHref}
              target={whatsappNumber ? "_blank" : undefined}
              rel={whatsappNumber ? "noreferrer" : undefined}
              onClick={closeDrawer}
              className="flex items-center gap-3 rounded-md bg-white/80 p-3 text-sm text-primary transition-colors hover:bg-white hover:text-[#D7262D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="grid size-9 place-items-center rounded-md border border-accent/35 text-primary">
                <MessageCircle className="size-4.5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-primary/55">
                  WhatsApp
                </span>
                <span className="block break-words font-semibold leading-5">
                  {whatsappLabel}
                </span>
              </span>
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
