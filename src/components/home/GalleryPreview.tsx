import { Camera, Construction, Images, Map } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { galleryPreview } from "@/data/site-content";

const galleryIcons = [Camera, Construction, Images, Map];

export function GalleryPreview() {
  return (
    <section className="section-y bg-background">
      <div className="site-container">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase text-chinar-red">
              Gallery Preview
            </p>
            <h2 className="text-4xl leading-tight md:text-5xl">
              Prepared for Future Project Visuals
            </h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">
              Gallery cards are structured for future DigitalOcean Spaces images
              once verified assets are available.
            </p>
          </div>
          <Badge variant="outline">DigitalOcean Ready</Badge>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryPreview.map((item, index) => {
            const Icon = galleryIcons[index];

            return (
              <article
                key={item.category}
                className="group overflow-hidden rounded-lg border border-mist-grey bg-card shadow-sm"
              >
                <div className="grid aspect-[4/3] place-items-center border-b border-mist-grey bg-soft-cream">
                  <div className="grid size-16 place-items-center rounded-lg border border-accent text-accent">
                    <Icon className="size-7" aria-hidden="true" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-2xl">{item.category}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
