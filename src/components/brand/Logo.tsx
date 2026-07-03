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
    imageClassName: "w-[160px] sm:w-[190px] lg:w-[238px] xl:w-[252px]",
  },
  body: {
    src: "/images/brand/logo/chinar-hills-body.png",
    width: 2048,
    height: 682,
    imageClassName: "w-[150px] sm:w-[190px]",
  },
  footer: {
    src: "/images/brand/logo/chinar-hills-footer.png",
    width: 2048,
    height: 682,
    imageClassName: "w-[200px] sm:w-[238px]",
  },
  icon: {
    src: "/images/brand/logo/chinar-hills-icon.png",
    width: 1254,
    height: 1254,
    imageClassName: "w-10 sm:w-11",
  },
  loading: {
    src: "/images/brand/logo/chinar-hills-loading.png",
    width: 1448,
    height: 1086,
    imageClassName: "w-[180px] sm:w-[220px]",
  },
};

function LogoFallback({ variant }: { variant: LogoVariant }) {
  const onDark = variant === "footer";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 font-heading font-semibold text-primary",
        onDark && "text-white",
      )}
    >
      <span className="text-2xl leading-none">Chinar</span>
      <span className={cn("text-2xl leading-none text-chinar-red", onDark && "text-accent")}>
        Hills
      </span>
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
    variant === "icon" && "size-11 justify-center",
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
