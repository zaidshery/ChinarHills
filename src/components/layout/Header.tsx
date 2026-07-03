import { PhoneCall } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLinks } from "@/components/layout/NavLinks";
import { Button } from "@/components/ui/button";
import { CTAButton } from "@/components/brand/CTAButton";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-accent/35 bg-white/94 shadow-[0_8px_24px_rgba(45,46,51,0.055)] backdrop-blur-xl">
      <div className="site-container grid min-h-[76px] grid-cols-[44px_1fr_44px] items-center gap-2 py-2 lg:min-h-[92px] lg:grid-cols-[auto_1fr_auto] lg:gap-6 lg:py-3">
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
            sizes="164px"
            imageClassName="w-[156px] sm:w-[172px]"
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
            className="size-10 rounded-full border border-accent/35 bg-white/80 text-primary hover:bg-card hover:text-chinar-red"
          >
            <a href="/contact" aria-label="Enquire about Chinar Hills">
              <PhoneCall className="size-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
