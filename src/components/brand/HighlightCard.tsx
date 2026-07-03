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
        "border-mist-grey bg-card transition-colors hover:border-accent",
        className,
      )}
    >
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <Badge variant="outline">{label}</Badge>
          {icon ? <div className="text-accent">{icon}</div> : null}
        </div>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
