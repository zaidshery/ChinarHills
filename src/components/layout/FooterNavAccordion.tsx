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
    <nav aria-label={ariaLabel} className="border-b border-white/10 pb-4 md:border-b-0 md:pb-0">
      {/* Mobile Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between font-heading text-[17px] font-semibold uppercase tracking-[0.05em] text-[#FFFDF7] md:cursor-default md:pointer-events-none"
        aria-expanded={isOpen}
      >
        <span>{title}</span>
        <ChevronDown
          className={`size-4 text-accent-gold transition-transform duration-200 md:hidden ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <span className="mt-4 hidden h-px w-10 bg-accent-gold/80 md:block" aria-hidden="true" />

      {/* Links List */}
      <ul
        className={`mt-4 md:mt-5 grid gap-3 ${
          isOpen ? "block" : "hidden md:grid"
        }`}
      >
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group relative inline-flex items-center text-[13.5px] text-[#AAB7C9] transition duration-200 hover:translate-x-1.5 hover:text-[#FFFDF7] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary-navy"
            >
              <span className="absolute -left-3.5 opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:text-accent-gold">
                ›
              </span>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
