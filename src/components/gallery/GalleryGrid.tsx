"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  LayoutGrid,
  Building,
  Home,
  TreePine,
  Camera,
  Map,
  Briefcase,
  Maximize2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MapViewerModal } from "@/components/map/MapViewerModal";

export type GalleryItem = {
  title: string;
  category: string;
  imageUrl: string;
  altText: string;
  isMap?: boolean;
};

const CategoryIcon = ({
  category,
  className,
}: {
  category: string;
  className?: string;
}) => {
  switch (category.toLowerCase()) {
    case "all":
      return <LayoutGrid className={className} strokeWidth={1.5} />;
    case "club house":
      return <Building className={className} strokeWidth={1.5} />;
    case "row house":
      return <Home className={className} strokeWidth={1.5} />;
    case "site office":
      return <Briefcase className={className} strokeWidth={1.5} />;
    case "garden":
      return <TreePine className={className} strokeWidth={1.5} />;
    case "drone view":
      return <Camera className={className} strokeWidth={1.5} />;
    case "project map":
      return <Map className={className} strokeWidth={1.5} />;
    default:
      return <LayoutGrid className={className} strokeWidth={1.5} />;
  }
};

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(items.map((i) => i.category.replaceAll("_", " ")))
    );
    const preferredOrder = [
      "Club House",
      "Row House",
      "Site Office",
      "Garden",
      "Drone View",
      "Project Map",
    ];

    uniqueCategories.sort((a, b) => {
      const idxA = preferredOrder.indexOf(a);
      const idxB = preferredOrder.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });

    return ["All", ...uniqueCategories];
  }, [items]);

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isInteractiveMapOpen, setIsInteractiveMapOpen] = useState(false);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return items;
    return items.filter(
      (i) => i.category.replaceAll("_", " ") === activeCategory
    );
  }, [items, activeCategory]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight")
        setSelectedIndex((s) => (s === null ? null : Math.min(filtered.length - 1, s + 1)));
      if (e.key === "ArrowLeft")
        setSelectedIndex((s) => (s === null ? null : Math.max(0, s - 1)));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex, filtered.length]);

  // Lock body scroll when lightbox modal is open
  useEffect(() => {
    if (selectedIndex !== null || isInteractiveMapOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedIndex, isInteractiveMapOpen]);

  const handleCardClick = (idx: number, item: GalleryItem) => {
    const isMapItem =
      item.isMap ||
      item.category.replaceAll("_", " ").toLowerCase() === "project map" ||
      item.imageUrl.toLowerCase().includes("map");

    if (isMapItem) {
      setIsInteractiveMapOpen(true);
    } else {
      setSelectedIndex(idx);
    }
  };

  return (
    <div className="mt-8">
      {/* 6000px Interactive Map Viewer Modal */}
      <MapViewerModal
        isOpen={isInteractiveMapOpen}
        onClose={() => setIsInteractiveMapOpen(false)}
        title="Chinar Hills 105.5-Acre Layout Map"
        subtitle="6000px High-Resolution Masterplan"
      />

      {/* Floating Category Navigation */}
      <div className="relative z-20 flex w-full justify-center pb-12">
        <div className="inline-flex w-max max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full bg-white p-2 shadow-[0_2px_20px_rgba(0,0,0,0.04)] ring-1 ring-mist-grey/50 [&::-webkit-scrollbar]:hidden">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`relative flex items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${
                activeCategory === c
                  ? "text-white shadow-md"
                  : "text-charcoal hover:bg-mist-grey/20 hover:text-primary-navy"
              }`}
            >
              {activeCategory === c && (
                <motion.div
                  layoutId="activeCategoryIndicator"
                  className="absolute inset-0 rounded-full bg-primary-navy"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <CategoryIcon category={c} className="size-4" />
                <span className="capitalize tracking-wide">{c.toLowerCase()}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item, idx) => {
            const isMapItem =
              item.isMap ||
              item.category.replaceAll("_", " ").toLowerCase() === "project map" ||
              item.imageUrl.toLowerCase().includes("map");

            return (
              <motion.button
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                key={`${item.category}-${item.imageUrl}`}
                onClick={() => handleCardClick(idx, item)}
                className="group relative flex flex-col text-left focus:outline-none"
                aria-label={`Open ${item.title}`}
              >
                {/* Image Container */}
                <div className="relative w-full overflow-hidden rounded-2xl bg-mist-grey/10 aspect-[4/3]">
                  <Image
                    src={item.imageUrl}
                    alt={item.altText}
                    fill
                    sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  />

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-primary-navy/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Inner Gold Frame */}
                  <div className="absolute inset-4 rounded-xl border border-accent-gold/0 transition-colors duration-500 group-hover:border-accent-gold/40" />

                  {/* Centered Icon / Badge */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 scale-90 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100">
                    <div className="rounded-full bg-white/10 p-4 backdrop-blur-md border border-white/20 text-white shadow-xl flex items-center gap-2">
                      {isMapItem ? (
                        <>
                          <Maximize2 className="size-6 text-accent-gold" />
                          <span className="text-xs font-semibold uppercase tracking-wider text-white">
                            6000px High-Res Map
                          </span>
                        </>
                      ) : (
                        <ZoomIn className="size-7" strokeWidth={1.5} />
                      )}
                    </div>
                  </div>

                  {/* Map Badge */}
                  {isMapItem && (
                    <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded-full border border-accent-gold/60 bg-[#021332]/85 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-accent-gold shadow-md backdrop-blur-sm">
                      <Map className="size-3" />
                      <span>6000px Map</span>
                    </div>
                  )}
                </div>

                {/* Card Title & Category */}
                <div className="mt-5 px-1">
                  <p className="font-heading text-xl font-medium text-primary-navy transition-colors duration-300 group-hover:text-chinar-red line-clamp-1">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-accent-gold/80">
                    {item.category.replaceAll("_", " ")}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Standard Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && filtered[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary-navy/95 p-4 backdrop-blur-xl"
          >
            <div className="relative flex h-full w-full max-w-7xl flex-col justify-center">
              {/* Close Button */}
              <button
                aria-label="Close"
                onClick={() => setSelectedIndex(null)}
                className="absolute right-0 top-4 z-50 rounded-full bg-white/10 p-3 text-white backdrop-blur-md transition-all hover:bg-chinar-red hover:scale-110 hover:shadow-lg sm:right-4 sm:top-8"
              >
                <X className="size-6" strokeWidth={1.5} />
              </button>

              {/* Main Image Container */}
              <motion.div
                key={selectedIndex}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="relative mx-auto aspect-[4/3] max-h-[75vh] w-full max-w-5xl rounded-lg shadow-2xl md:aspect-[16/9]"
              >
                <Image
                  src={filtered[selectedIndex].imageUrl}
                  alt={filtered[selectedIndex].altText}
                  fill
                  sizes="100vw"
                  className="rounded-lg object-contain drop-shadow-2xl"
                  priority
                />
              </motion.div>

              {/* Footer Info & Nav */}
              <div className="mx-auto mt-6 flex w-full max-w-5xl items-center justify-between gap-4 px-2 sm:mt-8">
                <div>
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={`title-${selectedIndex}`}
                    className="font-heading text-2xl font-medium text-white sm:text-3xl"
                  >
                    {filtered[selectedIndex].title}
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    key={`cat-${selectedIndex}`}
                    className="mt-2 text-sm font-semibold uppercase tracking-[0.15em] text-accent-gold"
                  >
                    {filtered[selectedIndex].category.replaceAll("_", " ")}
                  </motion.p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      setSelectedIndex((s) => (s === null ? null : Math.max(0, s - 1)))
                    }
                    disabled={selectedIndex === 0}
                    className="rounded-full bg-white/10 p-3 text-white backdrop-blur-md transition-all hover:bg-white/20 hover:scale-110 disabled:opacity-30 disabled:hover:bg-white/10 disabled:hover:scale-100"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="size-6" strokeWidth={1.5} />
                  </button>

                  <button
                    onClick={() =>
                      setSelectedIndex((s) =>
                        s === null ? null : Math.min(filtered.length - 1, s + 1)
                      )
                    }
                    disabled={selectedIndex === filtered.length - 1}
                    className="rounded-full bg-white/10 p-3 text-white backdrop-blur-md transition-all hover:bg-white/20 hover:scale-110 disabled:opacity-30 disabled:hover:bg-white/10 disabled:hover:scale-100"
                    aria-label="Next image"
                  >
                    <ChevronRight className="size-6" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
