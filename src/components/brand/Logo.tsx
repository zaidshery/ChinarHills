"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { siteContent } from "@/data/site-content";
import { cn } from "@/lib/utils";

type LogoVariant = "horizontal" | "body" | "footer" | "icon" | "loading";

type LogoProps = {
  href?: string | null;
  variant?: LogoVariant;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
};

const logoAssets: Record<
  LogoVariant,
  {
    src: string;
    width: number;
    height: number;
    imageClassName: string;
  }
> = {
  horizontal: {
    src: "/images/brand/logo/chinar-hills-horizontal.png",
    width: 2048,
    height: 682,
    imageClassName: "w-[188px] sm:w-[214px] lg:w-[232px]",
  },
  body: {
    src: "/images/brand/logo/chinar-hills-body.png",
    width: 2048,
    height: 682,
    imageClassName: "w-[170px] sm:w-[210px]",
  },
  footer: {
    src: "/images/brand/logo/chinar-hills-footer.png",
    width: 2048,
    height: 682,
    imageClassName: "w-[210px] sm:w-[250px]",
  },
  icon: {
    src: "/images/brand/logo/chinar-hills-icon.png",
    width: 1254,
    height: 1254,
    imageClassName: "w-12",
  },
  loading: {
    src: "/images/brand/logo/chinar-hills-loading.png",
    width: 1448,
    height: 1086,
    imageClassName: "w-[180px] sm:w-[220px]",
  },
};

function LogoFallback({ variant }: { variant: LogoVariant }) {
  const iconOnly = variant === "icon";
  const onDark = variant === "footer";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 text-primary",
        onDark && "text-soft-cream",
      )}
    >
      <span className="relative grid size-12 place-items-center rounded-md border border-accent bg-soft-cream text-sm font-bold text-primary shadow-sm">
        <span className="absolute -top-1 left-3 size-3 rotate-45 rounded-sm bg-primary" />
        <span className="absolute -top-1 right-3 size-3 rotate-45 rounded-sm bg-chinar-red" />
        CH
      </span>
      {!iconOnly ? (
        <span className="leading-none">
          <span className="block font-heading text-3xl font-semibold leading-none">
            Chinar
          </span>
          <span className="block font-heading text-2xl font-semibold leading-none text-chinar-red">
            Hills
          </span>
        </span>
      ) : null}
    </span>
  );
}

export function Logo({
  href = "/",
  variant = "horizontal",
  className,
  imageClassName,
  priority = false,
  sizes,
}: LogoProps) {
  const [hasImageError, setHasImageError] = useState(false);
  const asset = logoAssets[variant];

  const content = hasImageError ? (
    <LogoFallback variant={variant} />
  ) : (
    <Image
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt="Chinar Hills"
      priority={priority}
      sizes={sizes}
      className={cn(
        "block h-auto max-w-full object-contain",
        asset.imageClassName,
        imageClassName,
      )}
      onError={() => setHasImageError(true)}
    />
  );

  const wrapperClassName = cn(
    "inline-flex shrink-0 items-center",
    variant === "icon" && "size-12 justify-center",
    className,
  );

  if (!href) {
    return (
      <span className={wrapperClassName} aria-label={siteContent.name}>
        {content}
      </span>
    );
  }

  return (
    <Link
      href={href}
      aria-label={`${siteContent.name} home`}
      className={wrapperClassName}
    >
      {content}
    </Link>
  );
}
