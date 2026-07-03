import { CTAButton } from "@/components/brand/CTAButton";
import { Logo } from "@/components/brand/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLinks } from "@/components/layout/NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-accent/40 bg-soft-cream/92 shadow-[0_10px_30px_rgba(45,46,51,0.06)] backdrop-blur-xl">
      <div className="site-container grid min-h-18 grid-cols-[auto_1fr_auto] items-center gap-4 py-3 lg:min-h-24 lg:gap-6">
        <div className="hidden md:block">
          <Logo variant="horizontal" priority sizes="232px" />
        </div>
        <div className="md:hidden">
          <Logo variant="icon" priority sizes="48px" />
        </div>

        <NavLinks className="hidden justify-center lg:flex" />

        <div className="hidden items-center gap-3 xl:flex">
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
