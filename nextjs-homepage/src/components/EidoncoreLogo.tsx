import React from "react";

interface EidoncoreLogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  showText?: boolean;
}

/**
 * Eidoncore brand mark ("E" icon) with optional "Eidoncore" wordmark.
 * Icon uses three skewed horizontal bars at stepped opacities (1, 0.8, 0.6).
 */
export default function EidoncoreLogo({
  className = "inline-flex items-center gap-2.5 text-[#0B0B0F]",
  iconClassName = "w-7 h-6 shrink-0",
  textClassName = "text-lg sm:text-xl font-bold tracking-tight leading-none",
  showText = false,
}: EidoncoreLogoProps) {
  const svg = (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={showText ? iconClassName : className}
    >
      <rect
        x="3"
        y="0.5"
        width="24"
        height="5"
        rx="1"
        transform="skewX(-15)"
        fill="currentColor"
      />
      <rect
        x="5.4"
        y="9.5"
        width="17"
        height="5"
        rx="1"
        transform="skewX(-15)"
        fill="currentColor"
        fillOpacity="0.8"
      />
      <rect
        x="7.8"
        y="18.5"
        width="22"
        height="5"
        rx="1"
        transform="skewX(-15)"
        fill="currentColor"
        fillOpacity="0.6"
      />
    </svg>
  );

  if (!showText) {
    return svg;
  }

  return (
    <span className={className}>
      {svg}
      <span className={textClassName}>Eidoncore</span>
    </span>
  );
}
