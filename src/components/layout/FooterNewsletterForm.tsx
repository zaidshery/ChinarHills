"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight, Loader2 } from "lucide-react";

export function FooterNewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      // Simulate API call for lead/newsletter subscription
      await new Promise((resolve) => setTimeout(resolve, 800));
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-md">
      {status === "success" ? (
        <div className="flex items-center gap-3 rounded-lg border border-accent-gold/40 bg-accent-gold/10 p-3.5 text-accent-gold text-sm">
          <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
          <span>Thank you! You will receive project updates and brochure details.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <div className="relative flex items-center">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder="Enter your email address"
              aria-label="Email address for project updates"
              className="h-12 w-full rounded-lg border border-white/20 bg-white/10 px-4 pr-32 text-sm text-white placeholder-white/50 backdrop-blur-sm transition focus:border-accent-gold focus:outline-none focus:ring-2 focus:ring-accent-gold/40"
              disabled={status === "loading"}
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="absolute right-1.5 flex h-9 items-center justify-center gap-1.5 rounded-md bg-accent-gold px-4 text-xs font-semibold uppercase tracking-wider text-primary-navy shadow-sm transition hover:bg-[#d8b060] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-accent-gold focus:ring-offset-1 focus:ring-offset-primary-navy active:scale-95 disabled:opacity-70"
            >
              {status === "loading" ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <>
                  <span>Subscribe</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
          {status === "error" && (
            <p className="text-xs text-chinar-red font-medium pl-1">{errorMessage}</p>
          )}
        </form>
      )}
    </div>
  );
}
