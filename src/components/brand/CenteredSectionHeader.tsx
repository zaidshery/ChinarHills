import { cn } from "@/lib/utils";

type CenteredSectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "center" | "left";
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  eyebrowClassName?: string;
  ornamentClassName?: string;
  accentLineClassName?: string;
};

export function CenteredSectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  titleClassName,
  descriptionClassName,
  eyebrowClassName,
  ornamentClassName,
  accentLineClassName,
}: CenteredSectionHeaderProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "max-w-4xl",
        centered ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "flex items-center gap-4 text-accent-gold",
          centered ? "justify-center" : "justify-start",
          ornamentClassName,
        )}
      >
        <span className={cn("h-px w-16 bg-accent-gold/65 sm:w-20", accentLineClassName)} />
        <span className="size-2 rotate-45 bg-accent-gold" />
        <span className={cn("h-px w-16 bg-accent-gold/65 sm:w-20", accentLineClassName)} />
      </div>

      <p
        className={cn(
          "mt-3 text-xs font-semibold uppercase tracking-[0.42em] text-chinar-red sm:text-sm",
          eyebrowClassName,
        )}
      >
        {eyebrow}
      </p>

      <h2
        className={cn(
          "mt-4 max-w-4xl text-4xl leading-[0.98] text-primary-navy sm:text-6xl lg:text-7xl",
          centered && "mx-auto",
          titleClassName,
        )}
      >
        {title}
      </h2>

      <div
        aria-hidden="true"
        className={cn(
          "mt-5 flex items-center gap-3 text-accent-gold",
          centered ? "mx-auto justify-center" : "justify-start",
        )}
      >
        <span className="h-px w-10 bg-accent-gold/75" />
        <span className="size-1.5 rotate-45 bg-accent-gold" />
        <span className="h-px w-10 bg-accent-gold/75" />
      </div>

      <p
        className={cn(
          "mt-5 max-w-2xl text-base leading-8 text-charcoal/80 md:text-lg",
          centered && "mx-auto",
          descriptionClassName,
        )}
      >
        {description}
      </p>
    </div>
  );
}
