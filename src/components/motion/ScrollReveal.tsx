"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type RevealVariant =
  | "hero"
  | "fade"
  | "rise"
  | "slide-left"
  | "slide-right"
  | "zoom"
  | "cta";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  rootMargin?: string;
  threshold?: number;
  variant?: RevealVariant;
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
  rootMargin = "0px 0px -14% 0px",
  threshold = 0.08,
  variant = "rise",
}: ScrollRevealProps) {
  const nodeRef = useRef<HTMLDivElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = nodeRef.current;

    if (!node) {
      return;
    }

    let observer: IntersectionObserver | null = null;

    const animationFrame = window.requestAnimationFrame(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        setIsReady(true);
        setIsVisible(true);
        return;
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer?.unobserve(entry.target);
          }
        },
        { rootMargin, threshold },
      );

      setIsReady(true);
      observer.observe(node);
    });

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer?.disconnect();
    };
  }, [rootMargin, threshold]);

  return (
    <div
      ref={nodeRef}
      className={cn("scroll-reveal", className)}
      data-reveal-ready={isReady ? "true" : undefined}
      data-reveal-variant={variant}
      data-reveal-visible={isVisible ? "true" : "false"}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
