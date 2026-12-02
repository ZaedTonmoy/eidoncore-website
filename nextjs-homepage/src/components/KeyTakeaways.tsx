import React from "react";
import { CheckCircle2 } from "lucide-react";

interface KeyTakeawaysProps {
  title?: string;
  items: React.ReactNode[];
  className?: string;
  compact?: boolean;
}

export default function KeyTakeaways({
  title = "Key Takeaways",
  items,
  className = "",
  compact = false,
}: KeyTakeawaysProps) {
  if (!items || items.length === 0) return null;

  if (compact) {
    return (
      <div
        className={`rounded-2xl border border-[#3F72AF]/20 bg-[#F8FAFC] p-6 ${className}`}
      >
        <h2 className="text-xs font-mono uppercase tracking-wider text-[#3F72AF] font-semibold mb-3">
          {title}
        </h2>
        <ul className="space-y-2.5">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm sm:text-base text-[#0F172A] leading-relaxed font-medium"
            >
              <CheckCircle2
                size={16}
                className="text-[#3F72AF] shrink-0 mt-1"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <section
      aria-label={title}
      className={`py-10 sm:py-12 bg-[#FAFAFB] border-b border-[#E7E7EA] ${className}`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-2xs">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#0F172A]">
              {title}
            </h2>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#3F72AF] font-semibold">
              Quick Summary
            </span>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {items.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] leading-relaxed"
              >
                <CheckCircle2
                  size={16}
                  className="text-[#3F72AF] shrink-0 mt-0.5"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
