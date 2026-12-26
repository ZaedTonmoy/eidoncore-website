"use client";

import React from "react";

export interface ResearchChart {
  /** The finding, in one line. */
  title: string;
  /** What the bars measure. */
  measure: string;
  /** Two series at most, oldest or smallest first. Leave out for one series. */
  series?: [string, string];
  rows: Array<{ label: string; note?: string; values: number[]; own?: boolean }>;
  /** Value at the full width of the plot. */
  max: number;
  prefix?: string;
  suffix?: string;
  /** What the finding means for the reader. */
  meaning: React.ReactNode;
  /** Where the figures come from: every chart names its source and year. */
  source: React.ReactNode;
}

const ONE = "#2F5F96";
const PAIR = ["#8AA5C8", "#2F5F96"];

/** Bars in plain HTML: every value is text, so nothing is lost without script or color. */
export function ResearchChartCard({ chart, className = "" }: { chart: ResearchChart; className?: string }) {
  const { title, measure, series, rows, max, prefix = "", suffix = "", meaning, source } = chart;

  return (
    <figure className={`bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col ${className}`}>
      <h3 className="text-base sm:text-lg font-bold text-[#0F172A] leading-snug">{title}</h3>
      <p className="mt-1.5 text-xs sm:text-sm text-[#64748B]">{measure}</p>

      {series && (
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#334155]" aria-label="Key">
          {series.map((name, i) => (
            <li key={name} className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: PAIR[i] }} aria-hidden="true" />
              {name}
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-4 space-y-4">
        {rows.map((row) => (
          <li key={row.label}>
            <p className={`text-sm text-[#0F172A] ${row.own ? "font-bold" : "font-medium"}`}>
              {row.label}
              {row.note && <span className="font-normal text-xs text-[#64748B]"> {row.note}</span>}
            </p>
            {row.values.map((value, i) => (
              <div key={i} className="mt-1 flex items-center gap-2">
                <div className="flex-1 min-w-0" aria-hidden="true">
                  <div
                    className="h-3 rounded-r"
                    style={{ width: `max(3px, ${((value / max) * 100).toFixed(1)}%)`, background: series ? PAIR[i] : ONE }}
                  />
                </div>
                <span className="w-14 shrink-0 text-right text-xs sm:text-sm font-semibold tabular-nums text-[#0F172A]">
                  {series && <span className="sr-only">{series[i]}: </span>}
                  {prefix}
                  {value.toLocaleString("en-US")}
                  {suffix}
                </span>
              </div>
            ))}
          </li>
        ))}
      </ul>

      <p className="mt-5 text-sm text-[#334155] leading-relaxed">{meaning}</p>
      <figcaption className="mt-auto pt-4 text-xs text-[#64748B] leading-relaxed">{source}</figcaption>
    </figure>
  );
}

export default function ResearchCharts({
  heading,
  description,
  charts,
}: {
  heading: string;
  description: string;
  charts: ResearchChart[];
}) {
  return (
    <section className="py-16 md:py-24 bg-[#F8FAFC] border-b border-[#E7E7EA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">{heading}</h2>
          <p className="mt-2 text-sm sm:text-base text-[#64748B]">{description}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {charts.map((chart) => (
            <ResearchChartCard key={chart.title} chart={chart} />
          ))}
        </div>
      </div>
    </section>
  );
}
