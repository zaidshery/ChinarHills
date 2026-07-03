import Link from "next/link";
import { siteContent } from "@/data/site-content";
import { cn } from "@/lib/utils";

type LogoProps = {
  href?: string;
  variant?: "header" | "compact" | "footer";
  className?: string;
};

export function Logo({ href = "/", variant = "header", className }: LogoProps) {
  const isCompact = variant === "compact";
  const isFooter = variant === "footer";

  const logo = (
    <span
      className={cn(
        "inline-flex items-center gap-3 text-primary",
        isFooter && "flex-col gap-4 text-center",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative grid size-11 place-items-center rounded-md border border-accent bg-soft-cream text-sm font-bold text-primary shadow-sm",
          isFooter && "size-14",
        )}
      >
        <span className="absolute -top-1 left-3 size-3 rotate-45 rounded-sm bg-primary" />
        <span className="absolute -top-1 right-3 size-3 rotate-45 rounded-sm bg-chinar-red" />
        CH
      </span>
      {!isCompact ? (
        <span className="leading-none">
          <span
            className={cn(
              "block font-heading text-2xl font-semibold text-primary",
              isFooter && "text-soft-cream",
            )}
          >
            Chinar
          </span>
          <span
            className={cn(
              "block font-heading text-xl font-semibold text-chinar-red",
              isFooter && "text-accent",
            )}
          >
            Hills
          </span>
        </span>
      ) : null}
    </span>
  );

  return (
    <Link href={href} aria-label={`${siteContent.name} home`}>
      {logo}
    </Link>
  );
}
