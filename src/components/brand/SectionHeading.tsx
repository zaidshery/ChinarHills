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
        <p className="mb-3 text-sm font-semibold uppercase text-chinar-red">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-4xl leading-tight md:text-5xl">{title}</h2>
      {description ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-8 text-muted-foreground",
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
