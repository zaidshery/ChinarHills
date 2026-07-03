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
    <Card className={cn("border-mist-grey bg-card", className)}>
      <CardHeader className="space-y-4">
        {icon ? (
          <div className="flex size-11 items-center justify-center rounded-md border border-accent text-accent">
            {icon}
          </div>
        ) : null}
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
