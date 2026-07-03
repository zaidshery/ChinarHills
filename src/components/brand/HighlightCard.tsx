import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type HighlightCardProps = {
  label: string;
  title: string;
  description: string;
  icon?: ReactNode;
  className?: string;
};

export function HighlightCard({
  label,
  title,
  description,
  icon,
  className,
}: HighlightCardProps) {
  return (
    <Card
      className={cn(
        "group relative overflow-hidden border-mist-grey bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg",
        className,
      )}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-accent opacity-80" />
      <CardHeader className="space-y-5 p-6 md:p-7">
        <div className="flex items-center justify-between gap-4">
          <Badge variant="outline">{label}</Badge>
          {icon ? (
            <div className="grid size-12 place-items-center rounded-md border border-accent text-accent transition-colors group-hover:bg-soft-cream">
              {icon}
            </div>
          ) : null}
        </div>
        <CardTitle className="text-3xl leading-tight">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-6 pb-7 md:px-7">
        <p className="text-sm leading-7 text-muted-foreground sm:text-base">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
