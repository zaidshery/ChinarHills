import { PhoneCall } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLinks } from "@/components/layout/NavLinks";
import { CTAButton } from "@/components/brand/CTAButton";
import { GoldOrnament } from "@/components/brand/GoldOrnament";
import { allNavLinks } from "@/data/site-content";
import { getPublicCmsContent } from "@/lib/cms/public-content";
import fs from "fs/promises";
import path from "path";

export async function Header() {
  const content = await getPublicCmsContent();
  const contactPhone = content.settings.contactPhone?.trim() || process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "";
  // Check for local gallery images in `public/chinar-hills/gallery` so the
  // Gallery nav link appears even when CMS has no published items.
  const publicGalleryDir = path.join(process.cwd(), "public", "chinar-hills", "gallery");
  let localGalleryCount = 0;
  try {
    const files = await fs.readdir(publicGalleryDir);
    localGalleryCount = files.filter((f) => /\.(jpe?g|png|webp|gif|avif)$/i.test(f)).length;
  } catch (e) {
    localGalleryCount = 0;
  }

  const links = allNavLinks.filter((link) => link.href !== "/gallery" || content.gallery.length > 0 || localGalleryCount > 0);
  const phoneHref = contactPhone
    ? `tel:${contactPhone.replace(/[^\d+]/g, "")}`
    : "/contact";

  return (
    <header className="sticky top-0 z-50 border-b border-mist-grey/75 bg-white/98 shadow-[0_6px_18px_rgba(45,46,51,0.04)] backdrop-blur-xl lg:border-accent/30 lg:shadow-[0_8px_22px_rgba(45,46,51,0.05)]">
      {/* Main header row */}
      <div className="site-container grid min-h-[64px] grid-cols-[44px_minmax(0,1fr)_44px] items-center gap-2 py-2 sm:min-h-[68px] xl:flex xl:min-h-[74px] xl:justify-between xl:gap-5 xl:py-2.5">
        
        {/* Mobile menu (Left on Mobile/Tablet) */}
        <div className="flex justify-start xl:hidden">
           <MobileNav links={links} cmsPhone={content.settings.contactPhone || ""} cmsWhatsApp={content.settings.whatsappNumber || ""} />
        </div>

        {/* Logo Left / Center */}
        <Logo
          variant="horizontal"
          priority
          sizes="(max-width: 640px) 156px, (max-width: 1024px) 176px, 224px"
          imageClassName="h-[36px] w-auto sm:h-[39px] xl:h-[44px]"
          className="justify-self-center xl:justify-self-auto"
        />

        {/* Navigation Center (Desktop only) */}
        <NavLinks links={links} className="hidden mx-auto xl:flex flex-1 justify-center" />

        {/* Phone CTA (Tablet + Mobile) */}
        <div className="flex justify-end xl:hidden">
          {contactPhone ? (
            <a
              href={phoneHref}
              aria-label="Call Chinar Hills"
              className="grid size-11 place-items-center rounded-md text-primary transition-colors hover:bg-[#F5F7FA] hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:opacity-75"
            >
              <PhoneCall className="size-[21px]" aria-hidden="true" />
            </a>
          ) : (
            <div className="size-11" />
          )}
        </div>

        {/* Action CTA Right (Desktop only) */}
        <div className="hidden shrink-0 items-center gap-2.5 xl:flex">
          {/* Book Site Visit Red CTA */}
          <CTAButton
            href="/contact?intent=site-visit"
            className="h-10 rounded-lg bg-chinar-red px-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_8px_18px_rgba(230,69,69,0.18)] hover:bg-chinar-red/90"
          >
            Book Site Visit
          </CTAButton>
        </div>
      </div>

      {/* Centered Gold Leaf Ornament (Desktop only, absolutely positioned over border) */}
      <div className="pointer-events-none absolute left-0 right-0 -bottom-[8px] hidden xl:block">
        <div className="flex justify-center">
          <GoldOrnament showLines={false} className="scale-90 bg-white px-2.5" />
        </div>
      </div>
    </header>
  );
}
