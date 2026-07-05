import { cn } from "@/lib/utils";

type GoldOrnamentProps = {
  className?: string;
  showLines?: boolean;
};

export function GoldOrnament({ className, showLines = true }: GoldOrnamentProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center justify-center gap-4 text-accent-gold", className)}
    >
      {showLines && <span className="h-px bg-accent-gold/45 w-12 sm:w-16" />}
      <svg
        viewBox="0 0 24 24"
        className="size-5 fill-accent-gold flex-shrink-0"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Symmetric luxury leaf/flower motif */}
        <path d="M12 2C11.5 5 9.5 7 8 8C6 9 3 9 2 10.5C1 12 2.5 13.5 4.5 13C6.5 12.5 8 13.5 9 14.5C10 15.5 11 17.5 11.5 21C11.8 22 12.2 22 12.5 21C13 17.5 14 15.5 15 14.5C16 13.5 17.5 12.5 19.5 13C21.5 13.5 23 12 22 10.5C21 9 18 9 16 8C14.5 7 12.5 5 12 2Z" />
      </svg>
      {showLines && <span className="h-px bg-accent-gold/45 w-12 sm:w-16" />}
    </div>
  );
}
