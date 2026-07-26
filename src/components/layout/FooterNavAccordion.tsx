"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

type FooterLink = {
  label: string;
  href: string;
};

export function FooterNavAccordion({
  title,
  links,
  ariaLabel,
}: {
  title: string;
  links: readonly FooterLink[];
  ariaLabel: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label={ariaLabel} className="w-full flex flex-col items-start">
      {/* Top Gold Leaf Ornament & Column Title */}
      <div className="w-full flex flex-col items-start">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="size-5 text-accent-gold mb-1 opacity-90 hidden md:block"
          aria-hidden="true"
        >
          <path d="M12 21V9" strokeLinecap="round" />
          <path d="M12 15C17 14 20 9 20 3C14 4 9 7 9 12C9 14.5 10.2 17 12 19Z" fill="currentColor" fillOpacity="0.15" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 17C7 16 4 11 4 5C10 6 15 9 15 14C15 15.5 14.2 17 12 18Z" fill="currentColor" fillOpacity="0.15" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        {/* Accordion Toggle Header (56px touch target on mobile) */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex min-h-[56px] md:min-h-0 w-full items-center justify-between font-heading text-[18px] font-medium tracking-[0.14em] uppercase text-accent-gold md:cursor-default md:pointer-events-none focus:outline-none focus:ring-2 focus:ring-accent-gold focus:ring-offset-2 focus:ring-offset-primary-navy rounded-sm"
          aria-expanded={isOpen}
        >
          <span className="flex items-center gap-2">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="size-5 text-accent-gold opacity-90 md:hidden"
              aria-hidden="true"
            >
              <path d="M12 21V9" strokeLinecap="round" />
              <path d="M12 15C17 14 20 9 20 3C14 4 9 7 9 12C9 14.5 10.2 17 12 19Z" fill="currentColor" fillOpacity="0.15" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 17C7 16 4 11 4 5C10 6 15 9 15 14C15 15.5 14.2 17 12 18Z" fill="currentColor" fillOpacity="0.15" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {title}
          </span>
          <ChevronDown
            className={`size-5 text-accent-gold transition-transform duration-300 md:hidden ${
              isOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Gold Divider Line (Full width on mobile, 180px on desktop) */}
      <div className="w-full md:max-w-[180px] h-px bg-accent-gold/40 mb-3 md:mb-4" aria-hidden="true" />

      {/* Collapsible Content wrapper (Grid 0fr to 1fr) */}
      <div
        className={`w-full grid transition-all duration-300 ease-in-out md:!grid-rows-[1fr] md:!opacity-100 ${
          isOpen ? "grid-rows-[1fr] opacity-100 pt-2 pb-1" : "grid-rows-[0fr] opacity-0 overflow-hidden"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="w-full grid gap-3.5 pt-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-2.5 text-[15px] sm:text-[16px] text-[#C5D0E0] leading-[1.7] transition-all duration-200 hover:translate-x-1.5 hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary-navy"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="size-4 text-accent-gold shrink-0 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform"
                    aria-hidden="true"
                  >
                    <path d="M12 21V11" />
                    <path d="M12 14C16 13 18 9 18 4C13 5 9 7.5 9 11.5C9 13.5 10.2 15 12 17Z" fill="currentColor" fillOpacity="0.2" />
                  </svg>
                  <span>{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
