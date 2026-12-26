"use client";

import React from "react";
import AnimatedHeading from "@/components/AnimatedHeading";
import SectionBadge from "@/components/SectionBadge";
import BlendedFeaturePreview, { type PreviewSamples } from "@/components/BlendedFeaturePreview";
import { Check } from "lucide-react";

export interface UseCaseFeatureRow {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  // Which live feature screen illustrates this row (same screens as the feature pages)
  screen: { moduleName: string; featureIndex: string; title: string; samples?: PreviewSamples };
}

/* Same alternating rows as the module pages and the main Use Cases page. */
export default function UseCaseFeatureRows({ rows }: { rows: UseCaseFeatureRow[] }) {
  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#E7E7EA] overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-24 sm:gap-32">
        {rows.map((row, idx) => {
          const isReverse = idx % 2 === 1;

          return (
            <div
              key={row.title}
              className={`flex flex-col ${
                isReverse ? "lg:flex-row-reverse" : "lg:flex-row"
              } items-center gap-12 lg:gap-16`}
            >
              {/* Text side */}
              <div className="flex-1 w-full max-w-xl min-w-0">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-7 rounded-lg bg-[#3F72AF]/10 text-[#2F5F96] font-mono text-xs font-bold flex items-center justify-center border border-[#3F72AF]/20 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <SectionBadge text={row.eyebrow} className="!mb-0" />
                </div>

                <AnimatedHeading
                  as="h2"
                  text={row.title}
                  className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0F172A] leading-tight"
                />

                <p className="mt-4 text-xs sm:text-sm md:text-base text-[#64748B] leading-relaxed">
                  {row.description}
                </p>

                <ul className="mt-6 flex flex-col gap-3">
                  {row.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-md bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="text-xs sm:text-sm text-[#334155] font-medium leading-snug">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual side */}
              <div className="flex-1 w-full max-w-xl min-w-0">
                <BlendedFeaturePreview
                  title={row.screen.title}
                  isReverse={isReverse}
                  moduleName={row.screen.moduleName}
                  featureIndex={row.screen.featureIndex}
                  samples={row.screen.samples}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
