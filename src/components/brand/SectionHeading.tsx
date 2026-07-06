import { BrandDivider } from "@/components/brand/BrandDivider";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={cn(centered && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase text-chinar-red md:text-sm">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "max-w-4xl text-3xl leading-tight sm:text-4xl md:text-5xl",
          centered && "mx-auto",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8",
            centered && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
      <BrandDivider className={cn("mt-6", centered && "justify-center")} />
    </div>
  );
}
