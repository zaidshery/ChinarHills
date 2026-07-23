import React from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import { cn } from "@/lib/utils";

export function WhatsAppIcon({ className = "size-4 text-[#25D366] shrink-0" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12.004 2C6.48 2 2.001 6.477 2.001 12c0 1.892.525 3.66 1.438 5.176l-1.53 5.588 5.727-1.503c1.474.805 3.15 1.262 4.93 1.262 5.524 0 10.003-4.477 10.003-10S17.528 2 12.004 2zm5.72 13.918c-.244.69-1.22 1.262-1.688 1.32-.467.06-1.066.084-3.152-.782-2.67-1.107-4.39-3.83-4.52-4.01-.132-.178-1.076-1.43-1.076-2.73 0-1.298.67-1.937.91-2.203.245-.264.53-.33.707-.33.178 0 .356.006.51.013.16.007.375-.062.59.45.22.527.754 1.84.82 1.97.067.135.112.292.023.473-.09.18-.135.292-.27.45-.133.158-.28.354-.4.475-.135.136-.277.284-.12.553.158.27.7 1.15 1.5 1.86.8.71 1.474.93 1.74 1.066.268.135.426.112.585-.068.158-.18.682-.79.863-1.06.182-.27.364-.225.614-.135.25.09 1.58.745 1.854.88.273.136.455.203.523.318.067.116.067.67-.176 1.36z" />
    </svg>
  );
}

export type WhatsAppButtonProps = {
  whatsappNumber?: string;
  message?: string;
  label?: string;
  fallbackLabel?: string;
  fallbackHref?: string;
  href?: string;
  variant?: "default" | "solid-green" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  children?: React.ReactNode;
  ariaLabel?: string;
};

export function WhatsAppButton({
  whatsappNumber: customWhatsAppNumber,
  message = "Hello, I would like to get more information about Chinar Hills.",
  label,
  fallbackLabel = "Request Brochure",
  fallbackHref = "/contact?intent=brochure",
  href: customHref,
  variant = "default",
  size = "md",
  className,
  children,
  ariaLabel,
}: WhatsAppButtonProps) {
  const number = customWhatsAppNumber?.trim() || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "";
  const digitsOnly = number.replace(/\D/g, "");

  const computedHref = customHref
    ? customHref
    : digitsOnly
    ? `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`
    : fallbackHref;

  const isExternal = computedHref.startsWith("http") || computedHref.startsWith("https://wa.me");

  const displayLabel = children ?? label ?? (digitsOnly ? "WhatsApp" : fallbackLabel);

  const sizeClasses = {
    sm: "py-2 px-3 text-[10px] tracking-wider rounded-lg gap-1.5 min-h-[38px]",
    md: "py-3 px-4 text-xs tracking-wider rounded-xl gap-2 min-h-[44px]",
    lg: "py-3.5 px-6 text-sm tracking-wider rounded-xl gap-2.5 min-h-[48px]",
  }[size];

  const variantClasses = {
    default:
      "bg-white hover:bg-[#FDFBF7] border border-[#D9D5CE] hover:border-accent-gold/50 text-charcoal shadow-sm hover:shadow-md hover:-translate-y-0.5",
    "solid-green":
      "bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold border border-transparent shadow-sm hover:shadow-md hover:-translate-y-0.5",
    dark:
      "bg-primary-navy hover:bg-primary-navy/90 text-white border border-white/10 shadow-sm hover:shadow-md hover:-translate-y-0.5",
  }[variant];

  const baseClasses = cn(
    "inline-flex items-center justify-center font-semibold uppercase font-body transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy focus-visible:ring-offset-2 motion-reduce:transition-none",
    sizeClasses,
    variantClasses,
    className
  );

  const iconClass = size === "sm" ? "size-3.5" : size === "lg" ? "size-5" : "size-4";

  const content = (
    <>
      {digitsOnly ? (
        <WhatsAppIcon className={cn(iconClass, variant === "solid-green" ? "text-white" : "text-[#25D366]", "shrink-0")} />
      ) : (
        <FileText className={cn(iconClass, variant === "solid-green" ? "text-white" : "text-accent-gold", "shrink-0")} />
      )}
      <span>{displayLabel}</span>
    </>
  );

  if (isExternal) {
    return (
      <a
        href={computedHref}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClasses}
        aria-label={ariaLabel || (typeof displayLabel === "string" ? displayLabel : "WhatsApp Enquiry")}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={computedHref}
      className={baseClasses}
      aria-label={ariaLabel || (typeof displayLabel === "string" ? displayLabel : "Request Brochure")}
    >
      {content}
    </Link>
  );
}
