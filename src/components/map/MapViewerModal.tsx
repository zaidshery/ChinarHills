"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Move,
  Download,
  Loader2,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";

interface MapViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
}

const HIGH_RES_MAP_SRC = "/chinar-hills/gallery/chinar-hills-map-zoom-6000.webp";
const PREVIEW_MAP_SRC = "/chinar-hills/gallery/chinar-hills-map-desktop-2400.webp";
const FALLBACK_PNG_SRC = "/chinar-hills/gallery/chinar-hills-map-master-6000.png";

export function MapViewerModal({
  isOpen,
  onClose,
  title = "Chinar Hills 105.5-Acre Masterplan",
  subtitle = "High-Resolution Layout Map",
}: MapViewerModalProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isHighResLoaded, setIsHighResLoaded] = useState(false);
  const [highResError, setHighResError] = useState(false);

  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragStartRef = useRef<{ x: number; y: number; mapX: number; mapY: number } | null>(null);
  const pinchStartRef = useRef<{ distance: number; scale: number } | null>(null);

  const clamp = useCallback((val: number, min: number, max: number) => {
    return Math.min(max, Math.max(min, val));
  }, []);

  const resetTransform = useCallback(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, []);

  const handleClose = useCallback(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
    onClose();
  }, [onClose]);

  const handleZoom = useCallback((delta: number) => {
    setScale((prev) => {
      const nextScale = Math.min(5, Math.max(1, prev + delta));
      if (nextScale <= 1) {
        setPosition({ x: 0, y: 0 });
      }
      return Number(nextScale.toFixed(2));
    });
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Keyboard shortcut handlers
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        handleClose();
      } else if (e.key === "+" || e.key === "=") {
        handleZoom(0.3);
      } else if (e.key === "-") {
        handleZoom(-0.3);
      } else if (e.key === "0") {
        resetTransform();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose, handleZoom, resetTransform]);

  // Handle pointer down (mouse/touch start)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    viewport.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setIsDragging(true);

    const pointers = Array.from(pointersRef.current.values());

    if (pointers.length === 1) {
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        mapX: position.x,
        mapY: position.y,
      };
    } else if (pointers.length === 2) {
      const [p1, p2] = pointers;
      const distance = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      pinchStartRef.current = { distance, scale };
      dragStartRef.current = null;
    }
  };

  // Handle pointer move (drag / pinch)
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;

    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pointers = Array.from(pointersRef.current.values());

    if (pointers.length === 2 && pinchStartRef.current) {
      const [p1, p2] = pointers;
      const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      const ratio = dist / pinchStartRef.current.distance;
      const newScale = clamp(pinchStartRef.current.scale * ratio, 1, 5);
      setScale(Number(newScale.toFixed(2)));
    } else if (pointers.length === 1 && dragStartRef.current) {
      if (scale > 1) {
        const dx = e.clientX - dragStartRef.current.x;
        const dy = e.clientY - dragStartRef.current.y;

        const viewport = viewportRef.current;
        if (viewport) {
          const maxX = (viewport.clientWidth * (scale - 1)) / 2;
          const maxY = (viewport.clientHeight * (scale - 1)) / 2;

          setPosition({
            x: clamp(dragStartRef.current.mapX + dx, -maxX, maxX),
            y: clamp(dragStartRef.current.mapY + dy, -maxY, maxY),
          });
        }
      }
    }
  };

  // Handle pointer up/cancel
  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    pinchStartRef.current = null;

    const pointers = Array.from(pointersRef.current.values());
    if (pointers.length === 1) {
      const p = pointers[0];
      dragStartRef.current = {
        x: p.x,
        y: p.y,
        mapX: position.x,
        mapY: position.y,
      };
    } else {
      dragStartRef.current = null;
      setIsDragging(false);
    }
  };

  // Wheel zoom handler
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    handleZoom(delta);
  };

  // Double click toggle zoom
  const handleDoubleClick = () => {
    if (scale >= 2) {
      resetTransform();
    } else {
      setScale(2.5);
    }
  };

  const currentMapSrc = highResError ? FALLBACK_PNG_SRC : HIGH_RES_MAP_SRC;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#021332]/95 backdrop-blur-xl text-white select-none"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          {/* Header Bar */}
          <header className="relative z-10 flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#021332]/90 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-gold/20 text-accent-gold border border-accent-gold/40">
                <Move className="size-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="font-heading text-lg sm:text-xl font-semibold leading-tight text-white truncate">
                  {title}
                </h2>
                <p className="text-xs text-accent-gold font-medium tracking-wider uppercase truncate">
                  {subtitle} • 6000px High-Res View
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="hidden items-center rounded-lg bg-white/10 p-1 border border-white/15 sm:flex">
                <button
                  type="button"
                  onClick={() => handleZoom(-0.4)}
                  disabled={scale <= 1}
                  className="rounded-md p-1.5 text-white/80 hover:bg-white/10 hover:text-white disabled:opacity-40 transition-colors"
                  aria-label="Zoom Out"
                >
                  <ZoomOut className="size-4" />
                </button>

                <button
                  type="button"
                  onClick={resetTransform}
                  className="px-2.5 py-1 text-xs font-semibold text-accent-gold hover:text-white transition-colors"
                  aria-label="Reset zoom"
                >
                  {Math.round(scale * 100)}%
                </button>

                <button
                  type="button"
                  onClick={() => handleZoom(0.4)}
                  disabled={scale >= 5}
                  className="rounded-md p-1.5 text-white/80 hover:bg-white/10 hover:text-white disabled:opacity-40 transition-colors"
                  aria-label="Zoom In"
                >
                  <ZoomIn className="size-4" />
                </button>

                <button
                  type="button"
                  onClick={resetTransform}
                  className="ml-1 rounded-md p-1.5 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                  aria-label="Reset position"
                  title="Reset view"
                >
                  <RotateCcw className="size-4" />
                </button>
              </div>

              {/* Download / High-Res Direct Link */}
              <a
                href={currentMapSrc}
                download="Chinar-Hills-6000px-Masterplan-Map.webp"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-accent-gold/40 bg-accent-gold/10 px-3 py-1.5 text-xs font-medium text-accent-gold hover:bg-accent-gold hover:text-primary-navy transition-all"
                title="Download 6000px High-Res Map File"
              >
                <Download className="size-3.5" />
                <span>6000px File</span>
              </a>

              {/* Close Button */}
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full bg-white/10 p-2 text-white hover:bg-[#E64545] hover:scale-105 transition-all focus:outline-none focus:ring-2 focus:ring-accent-gold"
                aria-label="Close Map Modal"
              >
                <X className="size-5" />
              </button>
            </div>
          </header>

          {/* Interactive Map Canvas */}
          <div
            ref={viewportRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onWheel={handleWheel}
            onDoubleClick={handleDoubleClick}
            className={`relative flex-1 overflow-hidden touch-none flex items-center justify-center p-2 sm:p-4 bg-[#010b1d] ${
              isDragging ? "cursor-grabbing" : scale > 1 ? "cursor-grab" : "cursor-zoom-in"
            }`}
          >
            {/* Loading Indicator */}
            {!isHighResLoaded && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#021332]/70 backdrop-blur-sm pointer-events-none">
                <Loader2 className="size-8 text-accent-gold animate-spin" />
                <p className="mt-3 text-xs font-medium text-white/90">
                  Loading 6000px Ultra High-Res Detail...
                </p>
              </div>
            )}

            {/* Map Container */}
            <div
              style={{
                transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${scale})`,
                transition: isDragging ? "none" : "transform 0.2s ease-out",
                transformOrigin: "center center",
              }}
              className="relative aspect-[2006/1322] max-h-full max-w-full w-full h-full flex items-center justify-center"
            >
              {/* Fallback / Instant Preview Image */}
              <Image
                src={PREVIEW_MAP_SRC}
                alt="Chinar Hills Masterplan Preview"
                fill
                priority
                className={`object-contain transition-opacity duration-300 ${
                  isHighResLoaded ? "opacity-0" : "opacity-100"
                }`}
                sizes="100vw"
              />

              {/* High-Resolution 6000px Image */}
              <picture className="absolute inset-0 block">
                <img
                  ref={imageRef}
                  src={currentMapSrc}
                  alt="Chinar Hills 6000px High-Resolution Township Layout Map"
                  onLoad={() => setIsHighResLoaded(true)}
                  onError={() => {
                    setHighResError(true);
                    setIsHighResLoaded(true);
                  }}
                  className={`size-full object-contain pointer-events-none transition-opacity duration-500 ${
                    isHighResLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  draggable={false}
                />
              </picture>
            </div>

            {/* Mobile Controls Overlay */}
            <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 sm:hidden bg-primary-navy/90 border border-white/20 rounded-full p-1.5 shadow-xl">
              <button
                type="button"
                onClick={() => handleZoom(-0.5)}
                disabled={scale <= 1}
                className="rounded-full bg-white/10 p-2 text-white disabled:opacity-40"
                aria-label="Zoom Out"
              >
                <ZoomOut className="size-4" />
              </button>
              <button
                type="button"
                onClick={resetTransform}
                className="px-2 text-xs font-semibold text-accent-gold"
              >
                {Math.round(scale * 100)}%
              </button>
              <button
                type="button"
                onClick={() => handleZoom(0.5)}
                disabled={scale >= 5}
                className="rounded-full bg-white/10 p-2 text-white disabled:opacity-40"
                aria-label="Zoom In"
              >
                <ZoomIn className="size-4" />
              </button>
            </div>
          </div>

          {/* Footer Bar */}
          <footer className="relative z-10 flex shrink-0 flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 bg-[#021332] px-4 py-2.5 text-xs text-white/70">
            <div className="flex items-center gap-2">
              <span className="inline-block size-2 rounded-full bg-accent-gold animate-pulse" />
              <span>
                <strong>Controls:</strong> Mouse wheel / + − to zoom • Drag to pan • Pinch-to-zoom on mobile • Double tap to toggle zoom
              </span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              <span className="text-[0.7rem] text-accent-gold font-mono uppercase">
                105.5 Acres Masterplan
              </span>

              <WhatsAppButton
                message="Hello, I viewed the 6000px Chinar Hills masterplan map and would like to enquire about plot availability."
                label="Enquire via WhatsApp"
                fallbackLabel="Plot Enquiry"
                fallbackHref="/contact?intent=plot-enquiry"
                size="sm"
                className="h-8 py-0 text-xs shrink-0"
              />
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
