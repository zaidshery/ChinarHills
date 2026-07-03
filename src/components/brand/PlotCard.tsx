import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CTAButton } from "@/components/brand/CTAButton";
import { cn } from "@/lib/utils";

type PlotCardProps = {
  size: string;
  description: string;
  status?: string;
  className?: string;
};

export function PlotCard({
  size,
  description,
  status = "Details pending confirmation",
  className,
}: PlotCardProps) {
  return (
    <Card className={cn("border-mist-grey bg-card", className)}>
      <CardHeader>
        <p className="text-sm font-semibold uppercase text-chinar-red">
          Residential Plot
        </p>
        <CardTitle>{size}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
        <p className="text-sm font-semibold text-primary">{status}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <CTAButton href="/contact" size="sm">
            Enquire
          </CTAButton>
          <CTAButton href="/contact" variant="outline" size="sm">
            WhatsApp
          </CTAButton>
        </div>
      </CardContent>
    </Card>
  );
}
