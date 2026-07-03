import { CTAButton } from "@/components/brand/CTAButton";
import { Logo } from "@/components/brand/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLinks } from "@/components/layout/NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-mist-grey bg-soft-cream/95 backdrop-blur">
      <div className="site-container flex min-h-20 items-center justify-between gap-6">
        <div className="hidden md:block">
          <Logo variant="header" />
        </div>
        <div className="md:hidden">
          <Logo variant="compact" />
        </div>

        <NavLinks className="hidden lg:flex" />

        <div className="hidden items-center gap-3 lg:flex">
          <CTAButton href="/contact" size="sm">
            Enquire
          </CTAButton>
          <CTAButton href="/contact" variant="outline" size="sm">
            WhatsApp Brochure
          </CTAButton>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
