import Image from "next/image";
import { Camera, Construction, Images, Map } from "lucide-react";
import { galleryPreview } from "@/data/site-content";
import { revealDelay } from "@/lib/reveal";

const galleryIcons = [Camera, Construction, Images, Map];

export function GalleryPreview() {
  return (
    <section id="gallery" className="section-y bg-background">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase text-chinar-red">
              Gallery Preview
            </p>
            <h2 className="text-4xl leading-tight md:text-5xl">
              Prepared for Future Project Visuals
            </h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">
              A visual frame for verified project imagery, designed to receive
              approved site, progress, amenity, and location assets later.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-4 lg:grid-rows-2">
          {galleryPreview.map((item, index) => {
            const Icon = galleryIcons[index];
            const isFeature = index === 0;

            return (
              <article
                key={item.category}
                data-reveal-stagger
                style={revealDelay(index, 90)}
                className={
                  isFeature
                    ? "group overflow-hidden rounded-lg border border-accent bg-card shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:col-span-2 lg:row-span-2"
                    : "group overflow-hidden rounded-lg border border-mist-grey bg-card shadow-sm"
                }
              >
                <div
                  className={
                    isFeature
                      ? "relative aspect-[4/3] overflow-hidden border-b border-mist-grey bg-muted/20 lg:aspect-auto lg:h-full lg:min-h-96"
                      : "relative aspect-[4/3] overflow-hidden border-b border-mist-grey bg-muted/20"
                  }
                >
                  {item.imageSrc ? (
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes={
                        isFeature
                          ? "(max-width: 1024px) 100vw, 50vw"
                          : "(max-width: 1024px) 50vw, 25vw"
                      }
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="grid h-full place-items-center bg-[linear-gradient(135deg,rgba(2,19,50,0.12),rgba(255,255,255,0.80)),repeating-linear-gradient(45deg,rgba(200,162,90,0.20)_0,rgba(200,162,90,0.20)_1px,transparent_1px,transparent_32px)]">
                      <div className="grid size-16 place-items-center rounded-lg border border-accent bg-card text-accent shadow-sm">
                        <Icon
                          className={isFeature ? "size-8" : "size-7"}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-primary-navy/18 to-transparent" />
                </div>
                <div className={isFeature ? "p-7" : "p-5"}>
                  <h3 className={isFeature ? "text-3xl" : "text-2xl"}>
                    {item.category}
                  </h3>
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
