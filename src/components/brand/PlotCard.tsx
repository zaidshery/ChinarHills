import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CTAButton } from "@/components/brand/CTAButton";
import { Badge } from "@/components/ui/badge";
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
  status = "Current enquiry option",
  className,
}: PlotCardProps) {
  return (
    <Card
      className={cn(
        "relative overflow-hidden border-mist-grey bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg",
        className,
      )}
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-1 bg-mist-grey",
          status === "Current enquiry option" && "bg-accent",
        )}
      />
      <CardHeader className="space-y-4 p-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase text-chinar-red">
            Residential Plot
          </p>
          <Badge variant="outline">{status}</Badge>
        </div>
        <CardTitle className="text-4xl leading-none">{size}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 px-6 pb-6">
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
        <p className="text-sm font-semibold text-primary">{status}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <CTAButton href="/contact?intent=plot-enquiry" size="sm">
            Enquire
          </CTAButton>
          <CTAButton href="/contact?intent=brochure" variant="outline" size="sm">
            Request Brochure
          </CTAButton>
        </div>
      </CardContent>
    </Card>
  );
}
