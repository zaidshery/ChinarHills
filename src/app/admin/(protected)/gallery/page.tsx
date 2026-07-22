import Image from "next/image";
import { CheckCircle2, ImagePlus, Images, UploadCloud } from "lucide-react";
import { getPrismaClient } from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin/authorization";
import { createGalleryImageAction, updateGalleryImageAction } from "@/server/actions/admin-cms";

const categories = ["SITE_PHOTOS", "CONSTRUCTION_PROGRESS", "AMENITIES", "LOCATION", "LIFESTYLE"] as const;

export default async function AdminGalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requireAdminPage("content:manage");
  const notice = await searchParams;
  const items = await getPrismaClient().galleryImage.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <main className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-chinar-red">Media Library</p>
        <h1 className="mt-1 font-heading text-3xl sm:text-4xl font-bold text-primary-navy">
          Gallery Management
        </h1>
        <p className="mt-1 text-sm text-charcoal/70">
          Upload and manage township media stored in DigitalOcean Spaces CDN.
        </p>
      </div>

      {notice.saved ? (
        <div role="status" className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="size-4 text-emerald-600" />
          <span>Gallery changes saved successfully.</span>
        </div>
      ) : null}

      {notice.error ? (
        <div role="alert" className="rounded-xl border border-chinar-red/30 bg-chinar-red/10 p-4 text-sm font-semibold text-chinar-red">
          Gallery change failed. Please check storage configuration and file size.
        </div>
      ) : null}

      {/* Upload Form */}
      <form
        action={createGalleryImageAction}
        className="rounded-2xl border border-mist-grey bg-white p-5 sm:p-6 shadow-xs space-y-4"
      >
        <div className="flex items-center gap-2 border-b border-mist-grey/60 pb-3">
          <UploadCloud className="size-5 text-accent-gold" />
          <h2 className="font-heading text-xl font-bold text-primary-navy">Upload New Gallery Asset</h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="text-xs font-bold text-primary-navy block mb-1">Image Title *</label>
            <input
              name="title"
              required
              maxLength={150}
              placeholder="e.g. Aerial Township Entrance View"
              className="w-full min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm outline-none focus:border-accent-gold"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-primary-navy block mb-1">Alt Text (SEO) *</label>
            <input
              name="altText"
              required
              maxLength={250}
              placeholder="e.g. Aerial photo showing 105.5-acre township site"
              className="w-full min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm outline-none focus:border-accent-gold"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-primary-navy block mb-1">Category *</label>
            <select
              name="category"
              className="w-full min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm outline-none focus:border-accent-gold"
            >
              {categories.map((value) => (
                <option key={value} value={value}>
                  {value.replaceAll("_", " ")}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-primary-navy block mb-1">Sort Order</label>
            <input
              name="sortOrder"
              type="number"
              min="0"
              max="999"
              defaultValue="0"
              className="w-full min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm outline-none focus:border-accent-gold"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-primary-navy block mb-1">Image File (JPG, PNG, WebP) *</label>
            <input
              name="image"
              type="file"
              required
              accept="image/jpeg,image/png,image/webp"
              className="w-full min-h-11 rounded-xl border border-mist-grey p-2 text-xs text-charcoal outline-none"
            />
          </div>

          <div className="flex items-end">
            <label className="flex items-center gap-2 text-sm font-semibold text-primary-navy min-h-11">
              <input name="published" type="checkbox" className="size-4 accent-primary-navy rounded" />
              <span>Publish immediately to website</span>
            </label>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary-navy px-6 text-sm font-semibold text-white shadow-xs hover:bg-primary-navy/90"
          >
            <ImagePlus className="size-4 text-accent-gold" />
            <span>Upload Image to DigitalOcean Spaces</span>
          </button>
        </div>
      </form>

      {/* Gallery Cards Grid */}
      <div className="grid gap-5 lg:grid-cols-2">
        {items.map((item) => (
          <article
            key={item.id}
            className="grid gap-4 rounded-2xl border border-mist-grey bg-white p-4 shadow-xs sm:grid-cols-[180px_1fr]"
          >
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-gray-100 border border-mist-grey/60">
              <Image src={item.imageUrl} alt={item.altText} fill sizes="180px" className="object-cover" />
            </div>

            <form action={updateGalleryImageAction} className="space-y-3">
              <input type="hidden" name="id" value={item.id} />
              
              <div>
                <input
                  name="title"
                  required
                  defaultValue={item.title}
                  maxLength={150}
                  aria-label="Title"
                  className="w-full min-h-10 rounded-lg border border-mist-grey px-3 text-sm font-bold text-primary-navy outline-none focus:border-accent-gold"
                />
              </div>

              <div>
                <input
                  name="altText"
                  required
                  defaultValue={item.altText}
                  maxLength={250}
                  aria-label="Alt text"
                  className="w-full min-h-10 rounded-lg border border-mist-grey px-3 text-xs text-charcoal outline-none focus:border-accent-gold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  name="category"
                  defaultValue={item.category}
                  className="min-h-10 rounded-lg border border-mist-grey px-2 text-xs font-medium text-charcoal outline-none focus:border-accent-gold"
                >
                  {categories.map((value) => (
                    <option key={value} value={value}>
                      {value.replaceAll("_", " ")}
                    </option>
                  ))}
                </select>

                <input
                  name="sortOrder"
                  type="number"
                  min="0"
                  max="999"
                  defaultValue={item.sortOrder}
                  aria-label="Sort order"
                  className="min-h-10 rounded-lg border border-mist-grey px-3 text-xs outline-none focus:border-accent-gold"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 text-xs font-semibold text-primary-navy">
                  <input
                    name="published"
                    type="checkbox"
                    defaultChecked={item.published}
                    className="size-3.5 accent-primary-navy"
                  />
                  <span>Published</span>
                </label>

                <button
                  type="submit"
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-accent-gold bg-white px-3 text-xs font-semibold text-primary-navy hover:bg-accent-gold/10"
                >
                  Save Metadata
                </button>
              </div>
            </form>
          </article>
        ))}

        {!items.length ? (
          <div className="lg:col-span-2 p-12 text-center rounded-2xl border border-mist-grey bg-white">
            <Images className="mx-auto size-8 text-accent-gold" />
            <p className="mt-2 text-sm font-semibold text-charcoal/60">No gallery images uploaded yet.</p>
          </div>
        ) : null}
      </div>
    </main>
  );
}
