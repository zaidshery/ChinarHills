import type { Metadata } from "next";
import { PlotsClient } from "@/app/plots/PlotsClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Residential Plot Options in Indore",
  description:
    "Explore 1000, 1500, and 1800 sq.ft residential plot enquiry options within the 105.5-acre Chinar Hills township in Indore.",
  path: "/plots",
});

export default function PlotsPage() {
  return <PlotsClient />;
}
