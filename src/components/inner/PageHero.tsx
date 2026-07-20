import Image from "next/image";
import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  actions?: ReactNode;
};

export function PageHero({ eyebrow, title, description, imageSrc, imageAlt = "", actions }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-mist-grey bg-[#f8f5ef]">
      <div className={`site-container grid items-center gap-8 py-14 md:py-16 ${imageSrc ? "md:min-h-[34rem] md:grid-cols-[0.95fr_1.05fr] lg:min-h-[39rem] lg:gap-14" : "min-h-[20rem] md:min-h-[25rem] text-center"}`}>
        <div className={`relative z-10 max-w-2xl ${imageSrc ? "" : "mx-auto"}`}>
          <div className={`flex items-center gap-3 text-accent-gold ${imageSrc ? "" : "justify-center"}`}><span className="h-px w-10 bg-accent-gold" aria-hidden="true" /><p className="text-xs font-semibold uppercase tracking-[0.22em]">{eyebrow}</p></div>
          <h1 className="mt-5 text-[2.7rem] leading-[1.05] text-primary-navy sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 text-[15px] leading-7 text-charcoal sm:text-base sm:leading-8">{description}</p>
          {actions ? <div className={`mt-7 flex flex-col gap-3 sm:flex-row ${imageSrc ? "" : "justify-center"}`}>{actions}</div> : null}
        </div>
        {imageSrc ? <div className="relative aspect-[16/9] md:aspect-[5/4] lg:aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-mist-grey bg-white shadow-xl shadow-primary-navy/10"><Image src={imageSrc} alt={imageAlt} fill sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1280px) 50vw, 600px" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-primary-navy/18 via-transparent to-transparent" aria-hidden="true" /></div> : null}
      </div>
    </section>
  );
}
