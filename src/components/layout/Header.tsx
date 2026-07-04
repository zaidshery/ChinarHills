import { PhoneCall } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLinks } from "@/components/layout/NavLinks";
import { Button } from "@/components/ui/button";
import { CTAButton } from "@/components/brand/CTAButton";

export function Header() {
  const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ?? "";
  const phoneHref = `tel:${contactPhone.replace(/[^\d+]/g, "")}`;

  return (
    <header className="sticky top-0 z-50 border-b border-mist-grey/80 bg-white shadow-[0_6px_18px_rgba(45,46,51,0.045)] backdrop-blur-xl lg:border-accent/35 lg:bg-white/94 lg:shadow-[0_8px_24px_rgba(45,46,51,0.055)]">
      <div className="site-container grid min-h-[80px] grid-cols-[44px_1fr_44px] items-center gap-2 py-2 lg:min-h-[92px] lg:grid-cols-[auto_1fr_auto] lg:gap-6 lg:py-3">
        <div className="flex justify-start lg:hidden">
          <MobileNav />
        </div>

        <div className="hidden lg:block">
          <Logo
            variant="horizontal"
            priority
            sizes="252px"
          />
        </div>
        <div className="flex justify-center lg:hidden">
          <Logo
            variant="horizontal"
            priority
            sizes="180px"
            imageClassName="h-[46px] w-auto sm:h-12"
          />
        </div>

        <NavLinks className="hidden justify-center lg:flex" />

        <div className="hidden items-center gap-3 lg:flex">
          <CTAButton href="/contact" size="sm">
            Enquire
          </CTAButton>
          <CTAButton
            href="/contact"
            variant="outline"
            size="sm"
            className="hidden xl:inline-flex"
          >
            WhatsApp Brochure
          </CTAButton>
        </div>

        <div className="flex justify-end lg:hidden">
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="size-11 rounded-md p-0 text-primary hover:bg-[#F5F7FA] hover:text-[#D7262D] active:opacity-75"
          >
            <a href={phoneHref} aria-label="Call Chinar Hills">
              <PhoneCall className="size-[21px]" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
