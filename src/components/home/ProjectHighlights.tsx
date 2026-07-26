"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Home,
  Route,
  Trees,
} from "lucide-react";
import { CenteredSectionHeader } from "@/components/brand/CenteredSectionHeader";
import { projectHighlights } from "@/data/site-content";
import { cn } from "@/lib/utils";

const highlightIcons = [
  Building2,
  Home,
  Route,
  Trees,
  CircleCheck,
  CalendarCheck,
] as const;

export function ProjectHighlights() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollerRef = useRef<HTMLUListElement | null>(null);
  const cardRefs = useRef<Array<HTMLLIElement | null>>([]);
  const animationFrameRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const updateActiveIndex = useCallback(() => {
    const scroller = scrollerRef.current;

    if (!scroller) {
      return;
    }

    const maxScrollLeft = scroller.scrollWidth - scroller.clientWidth;

    if (scroller.scrollLeft <= 2) {
      setActiveIndex(0);
      return;
    }

    if (maxScrollLeft - scroller.scrollLeft <= 2) {
      setActiveIndex(projectHighlights.length - 1);
      return;
    }

    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((card, index) => {
      if (!card) {
        return;
      }

      const distance = Math.abs(card.offsetLeft - scroller.scrollLeft);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  }, []);

  useEffect(() => {
    // Avoid synchronous setState in effect to satisfy ESLint
    const readyTimer = setTimeout(() => setIsReady(true), 0);
    
    const section = sectionRef.current;

    const fallbackTimeout = setTimeout(() => {
      setIsVisible(true);
    }, 2500);

    if (!section || !("IntersectionObserver" in window)) {
      setTimeout(() => setIsVisible(true), 0);
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTimeout(() => setIsVisible(true), 0);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
          clearTimeout(fallbackTimeout);
        }
      },
      {
        rootMargin: "0px 0px -15% 0px",
        threshold: 0.18,
      },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimeout);
      clearTimeout(readyTimer);
    };
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;

    if (!scroller) {
      return;
    }

    const handleScroll = () => {
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }

      animationFrameRef.current = window.requestAnimationFrame(updateActiveIndex);
    };

    updateActiveIndex();
    scroller.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateActiveIndex);

    return () => {
      scroller.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateActiveIndex);

      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [updateActiveIndex]);

  const scrollToCard = (index: number) => {
    const nextIndex = Math.min(Math.max(index, 0), projectHighlights.length - 1);
    const card = cardRefs.current[nextIndex];

    card?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "nearest",
      inline: "start",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="highlights"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FDFBF7_0%,#FFFFFF_100%)] py-14 sm:py-16 lg:min-h-[720px] lg:py-[4.5rem]"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <picture className="absolute inset-0 block">
          <img
            src="/images/chinar-hills/project-highlights/chinar-hills-aerial-2400x1350.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className={cn(
              "h-full w-full object-cover object-[center_55%] transition-transform duration-[1400ms] ease-out motion-reduce:scale-100",
              !isReady || isVisible ? "scale-100" : "scale-[1.04]",
            )}
          />
        </picture>
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 bg-[linear-gradient(180deg,#FDFBF7_0%,rgba(253,251,247,0.96)_24%,rgba(253,251,247,0.68)_48%,rgba(255,255,255,0.92)_100%)] transition-opacity duration-[1400ms] ease-out",
            !isReady || isVisible ? "opacity-100" : "opacity-82",
          )}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-gold/45 to-transparent"
      />

      <div className="site-container relative z-10">
        <div
          className={cn(
            "transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100",
            !isReady || isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
          )}
        >
          <CenteredSectionHeader
            eyebrow="Project Highlights"
            title="Project Highlights"
            description="105.5 acres of thoughtfully planned residential township living near Sage University, Indore."
            titleClassName="text-4xl leading-[0.98] text-primary-navy sm:text-6xl lg:text-7xl font-serif"
            descriptionClassName="max-w-4xl text-charcoal font-medium sm:text-lg sm:leading-9"
          />
        </div>
      </div>

      <div
        className={cn(
          "relative z-10 mt-9 transition-all duration-700 ease-out sm:mt-11 lg:hidden motion-reduce:translate-y-0 motion-reduce:opacity-100",
          !isReady || isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
        )}
      >
        <ul
          ref={scrollerRef}
          className="flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto scroll-smooth px-4 pb-5 [-ms-overflow-style:none] [scrollbar-width:none] sm:scroll-px-6 sm:gap-5 sm:px-6 lg:scroll-px-12 lg:gap-3 lg:px-12 xl:scroll-px-12 xl:gap-3.5 xl:px-12 2xl:scroll-px-12 2xl:px-12 [&::-webkit-scrollbar]:hidden"
        >
          {projectHighlights.map((highlight, index) => {
            const Icon = highlightIcons[index] ?? CircleCheck;

            return (
              <li
                key={highlight.title}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                className={cn(
                  "group min-w-[78%] snap-start overflow-hidden rounded-lg border border-white/65 bg-white/88 shadow-[0_14px_28px_rgba(2,19,50,0.10)] backdrop-blur-md transition-[opacity,transform,border-color,box-shadow] duration-700 ease-out hover:-translate-y-1 hover:border-accent-gold/80 hover:shadow-[0_18px_34px_rgba(2,19,50,0.16)] sm:min-w-[43%] lg:min-w-[15.5rem] xl:min-w-[16rem] 2xl:min-w-[16.5rem] motion-reduce:translate-y-0 motion-reduce:opacity-100",
                  !isReady || isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
                )}
                style={{
                  transitionDelay: !isReady || isVisible ? `${120 + index * 90}ms` : "0ms",
                }}
              >
                <div className="relative h-44 overflow-hidden bg-mist-grey sm:h-52 lg:h-40 xl:h-44">
                  <Image
                    src={highlight.imageSrc}
                    alt={highlight.imageAlt}
                    fill
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 43vw, 16rem"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-primary/20 to-transparent" />
                </div>

                <div className="relative px-5 pb-5 pt-8 text-center sm:px-6 lg:px-4">
                  <div className="absolute left-1/2 top-0 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent-gold bg-white text-accent-gold shadow-[0_8px_18px_rgba(2,19,50,0.08)] sm:size-14 lg:size-12">
                    <Icon className="size-5 stroke-[1.6] sm:size-6 lg:size-5" aria-hidden="true" />
                  </div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-accent-gold">
                    {highlight.label}
                  </p>
                  <h3 className="mt-2.5 text-[1.45rem] font-semibold leading-tight text-primary sm:text-[1.55rem] lg:text-[1.32rem]">
                    {highlight.title}
                  </h3>
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-3 flex items-center justify-center gap-2 text-accent-gold"
                  >
                    <span className="h-px w-8 bg-accent-gold/55" />
                    <span className="size-1.5 rotate-45 bg-accent-gold" />
                    <span className="h-px w-8 bg-accent-gold/55" />
                  </div>
                  <p className="mt-3.5 text-[13px] leading-6 text-charcoal/72 lg:text-[12px] lg:leading-5">
                    {highlight.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div
        className={cn(
          "site-container relative z-10 mt-4 flex flex-col items-center gap-7 transition-all duration-700 ease-out sm:mt-5 lg:hidden motion-reduce:translate-y-0 motion-reduce:opacity-100",
          !isReady || isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
        )}
      >
        <div className="flex items-center justify-center gap-5">
          <button
            type="button"
            aria-label="Show previous project highlight"
            disabled={activeIndex === 0}
            onClick={() => scrollToCard(activeIndex - 1)}
            className={cn(
              "grid size-11 place-items-center rounded-full border border-accent-gold bg-white text-accent-gold shadow-sm transition hover:bg-[#FDFBF7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              activeIndex === 0 && "cursor-not-allowed opacity-45 hover:bg-white",
            )}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>

          <div className="flex items-center justify-center gap-3">
            {projectHighlights.map((highlight, index) => (
              <button
                key={highlight.title}
                type="button"
                aria-label={`Show ${highlight.title}`}
                aria-current={activeIndex === index ? "true" : undefined}
                onClick={() => scrollToCard(index)}
                className={cn(
                  "grid size-8 place-items-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 motion-reduce:transition-none",
                )}
              >
                <span
                  className={cn(
                    "size-3 rounded-full bg-mist-grey transition motion-reduce:transition-none",
                    activeIndex === index &&
                      "scale-110 bg-accent-gold shadow-[0_0_0_4px_rgba(200,162,90,0.16)]",
                  )}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-label="Show next project highlight"
            disabled={activeIndex === projectHighlights.length - 1}
            onClick={() => scrollToCard(activeIndex + 1)}
            className={cn(
              "grid size-11 place-items-center rounded-full border border-accent-gold bg-white text-accent-gold shadow-sm transition hover:bg-[#FDFBF7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              activeIndex === projectHighlights.length - 1 &&
                "cursor-not-allowed opacity-45 hover:bg-white",
            )}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>

        <Link
          href="#contact"
          className="inline-flex h-12 w-full max-w-[22rem] items-center justify-center gap-3 rounded-md bg-chinar-red px-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_16px_28px_rgba(230,69,69,0.20)] transition hover:-translate-y-0.5 hover:bg-chinar-red/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto sm:min-w-[18rem]"
        >
          Book Site Visit
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <div
        className={cn(
          "relative z-10 mt-10 hidden transition-all duration-700 ease-out lg:block motion-reduce:translate-y-0 motion-reduce:opacity-100",
          !isReady || isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
        )}
      >
        <div className="site-container">
          <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projectHighlights.map((highlight, index) => {
              const Icon = highlightIcons[index] ?? CircleCheck;

              return (
                <article
                  key={highlight.title}
                  className="group overflow-hidden rounded-lg border border-white/65 bg-white/92 shadow-[0_14px_28px_rgba(2,19,50,0.10)] backdrop-blur-md transition-[transform,border-color,box-shadow] duration-700 ease-out hover:-translate-y-1 hover:border-accent-gold/80 hover:shadow-[0_18px_34px_rgba(2,19,50,0.16)]"
                >
                  <div className="relative h-44 overflow-hidden bg-mist-grey sm:h-52 xl:h-44">
                    <Image
                      src={highlight.imageSrc}
                      alt={highlight.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-primary/20 to-transparent" />
                  </div>

                  <div className="relative px-5 pb-5 pt-8 text-center sm:px-6">
                    <div className="absolute left-1/2 top-0 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent-gold bg-white text-accent-gold shadow-[0_8px_18px_rgba(2,19,50,0.08)] sm:size-14">
                      <Icon className="size-5 stroke-[1.6] sm:size-6" aria-hidden="true" />
                    </div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-accent-gold">
                      {highlight.label}
                    </p>
                    <h3 className="mt-2.5 text-[1.45rem] font-semibold leading-tight text-primary sm:text-[1.55rem]">
                      {highlight.title}
                    </h3>
                    <div
                      aria-hidden="true"
                      className="mx-auto mt-3 flex items-center justify-center gap-2 text-accent-gold"
                    >
                      <span className="h-px w-8 bg-accent-gold/55" />
                      <span className="size-1.5 rotate-45 bg-accent-gold" />
                      <span className="h-px w-8 bg-accent-gold/55" />
                    </div>
                    <p className="mt-3.5 text-[13px] leading-6 text-charcoal/72">
                      {highlight.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
