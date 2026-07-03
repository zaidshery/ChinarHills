import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type AmenityCardProps = {
  title: string;
  description: string;
  icon?: ReactNode;
  className?: string;
};

export function AmenityCard({
  title,
  description,
  icon,
  className,
}: AmenityCardProps) {
  return (
    <Card
      className={cn(
        "group border-mist-grey bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-md",
        className,
      )}
    >
      <CardHeader className="space-y-5 p-6">
        {icon ? (
          <div className="flex size-12 items-center justify-center rounded-md border border-accent text-accent transition-colors group-hover:bg-soft-cream">
            {icon}
          </div>
        ) : null}
        <CardTitle className="text-2xl leading-tight">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
