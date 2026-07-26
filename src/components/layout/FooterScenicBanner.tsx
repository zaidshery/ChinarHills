"use client";

import React from "react";

export function FooterScenicBanner() {
  return (
    <div className="relative w-full overflow-hidden bg-[#06182B] pointer-events-none select-none m-0 p-0">
      {/* SCENIC BANNER IMAGE (WITH APPROVED GOLD CURVE TRANSITION BAKED IN) */}
      <div className="relative w-full h-auto">
        <picture className="block w-full">
          <source
            media="(min-width: 1024px)"
            srcSet="/images/chinar-hills/footer/footer-scenic-desktop.webp"
          />
          <source
            media="(min-width: 640px)"
            srcSet="/images/chinar-hills/footer/footer-scenic-tablet.webp"
          />
          <img
            src="/images/chinar-hills/footer/footer-scenic-mobile.webp"
            alt="Chinar Hills township scenic mountain background"
            className="block w-full h-auto object-cover object-top"
            loading="eager"
            decoding="async"
          />
        </picture>
      </div>
    </div>
  );
}
