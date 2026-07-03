import { cn } from "@/lib/utils";

type BrandDividerProps = {
  className?: string;
};

export function BrandDivider({ className }: BrandDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center gap-3 text-accent", className)}
    >
      <span className="h-px w-20 bg-accent" />
      <span className="size-2 rotate-45 border border-accent bg-soft-cream" />
      <span className="h-px w-8 bg-accent" />
    </div>
  );
}
