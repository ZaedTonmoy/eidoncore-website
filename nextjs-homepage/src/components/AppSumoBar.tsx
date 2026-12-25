"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

const STORAGE_KEY = "eidoncore_appsumo_bar_dismissed_v1";
const APPSUMO_URL = "https://appsumo.com/pl/eidoncore-link/";
// Midnight Dhaka time (UTC+6) at the end of December 31, 2026
const DISCOUNT_END_MS = new Date("2027-01-01T00:00:00+06:00").getTime();

export default function AppSumoBar() {
  const [dismissed, setDismissed] = useState(false);
  const [discountActive, setDiscountActive] = useState(
    () => Date.now() < DISCOUNT_END_MS
  );

  useEffect(() => {
    const remaining = DISCOUNT_END_MS - Date.now();
    if (remaining <= 0) {
      setDiscountActive(false);
      return;
    }
    // Schedule automatic update if the tab stays open past midnight (cap to max 32-bit timeout)
    const timer = window.setTimeout(
      () => setDiscountActive(Date.now() < DISCOUNT_END_MS),
      Math.min(remaining, 2147483647)
    );
    return () => window.clearTimeout(timer);
  }, []);

  const handleClose = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors (e.g., private browsing)
    }
    document.documentElement.setAttribute("data-appsumo-dismissed", "true");
    setDismissed(true);
  };

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="AppSumo deal announcement"
      className="appsumo-bar relative z-[60] w-full bg-[#0F172A] text-white border-b border-white/10"
    >
      <div className="max-w-[1320px] mx-auto px-3 sm:px-6 py-2.5 sm:py-2 flex items-center justify-center sm:justify-between gap-2 sm:gap-4">
        <div className="flex-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-center sm:text-left px-7 sm:px-0">
          <p className="text-[12px] sm:text-[13px] font-medium leading-snug text-white/95">
            <span className="inline-flex items-center px-1.5 py-0.5 mr-2 rounded bg-[#FFDF00] text-[#0F172A] text-[10px] font-extrabold uppercase tracking-wide align-middle">
              AppSumo
            </span>
            <span>
              <strong className="font-semibold text-white">EidonCore</strong> is on sale on AppSumo: lifetime deal
              {discountActive ? (
                <>
                  , <span className="font-semibold text-emerald-300">15% off</span> for the first 100 buyers until December 31.
                </>
              ) : (
                "."
              )}
            </span>
          </p>

          <a
            href={APPSUMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-[#0F172A] hover:bg-[#F1F5F9] text-[11.5px] sm:text-xs font-bold transition-colors whitespace-nowrap shrink-0 shadow-xs"
          >
            <span>Get the deal</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={handleClose}
          aria-label="Close announcement bar"
          className="absolute right-2 top-1/2 -translate-y-1/2 sm:static sm:translate-y-0 p-1.5 rounded-md text-white/70 hover:text-white hover:bg-white/10 transition-colors shrink-0"
        >
          <X size={15} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
