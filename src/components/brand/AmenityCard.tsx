import Image from "next/image";
import type { ReactNode } from "react";
import { Image as ImageIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type AmenityCardProps = {
  title: string;
  description: string;
  icon?: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

export function AmenityCard({
  title,
  description,
  icon,
  imageSrc,
  imageAlt,
  className,
}: AmenityCardProps) {
  return (
    <Card
      className={cn(
        "group overflow-hidden border-mist-grey bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-md",
        className,
      )}
    >
      <div className="relative aspect-[1.52] overflow-hidden bg-muted/25">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt ?? title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-[linear-gradient(135deg,rgba(2,19,50,0.04),rgba(200,162,90,0.16))] px-6 text-center text-accent-gold">
            <ImageIcon className="size-8 stroke-[1.5]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-navy/70">
              Amenity visual pending
            </p>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-primary-navy/22 to-transparent" />
      </div>

      <CardHeader className="space-y-5 p-6">
        <div className="flex items-center justify-between gap-4">
          {icon ? (
            <div className="flex size-12 items-center justify-center rounded-md border border-accent text-accent transition-colors group-hover:bg-muted/30">
              {icon}
            </div>
          ) : null}
          <span className="h-px flex-1 bg-accent-gold/45" />
          <div className="size-1.5 rotate-45 bg-accent-gold" aria-hidden="true" />
        </div>
        <CardTitle className="text-2xl leading-tight">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
