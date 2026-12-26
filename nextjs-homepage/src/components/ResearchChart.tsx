import React from "react";
import { ExternalLink } from "lucide-react";

export interface ResearchBar {
  label: string;
  /** Percent of the people asked, exactly as the source reports it. */
  value: number;
  /** "main" is the reader's own side, "other" is who they are compared with. */
  tone?: "main" | "other";
}

export interface ResearchChartProps {
  title: string;
  groups: Array<{ statement: string; bars: ResearchBar[] }>;
  /** What the reader can do about it. */
  takeaway: string;
  source: { name: string; year: number; href: string; detail: string };
}

/** Bars out of 100 percent for one published survey, with its source and year. */
export default function ResearchChart({ title, groups, takeaway, source }: ResearchChartProps) {
  return (
    <figure className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 flex flex-col">
      <h3 className="text-base font-bold text-[#0F172A] leading-snug">{title}</h3>

      <div className="mt-5 flex flex-col gap-6">
        {groups.map((group) => (
          <div key={group.statement}>
            <p className="text-xs sm:text-sm font-semibold text-[#334155] leading-snug">{group.statement}</p>
            <ul className="mt-2.5 space-y-2.5">
              {group.bars.map((bar) => (
                <li key={bar.label}>
                  <div className="flex items-baseline justify-between gap-3 text-xs sm:text-sm">
                    <span className="text-[#475569]">{bar.label}</span>
                    <span className="font-bold tabular-nums text-[#0F172A]">{bar.value}%</span>
                  </div>
                  <div className="mt-1 h-3 rounded-r bg-[#F1F5F9]" aria-hidden="true">
                    <div
                      className={`h-3 rounded-r ${bar.tone === "other" ? "bg-[#D9822B]" : "bg-[#2F5F96]"}`}
                      style={{ width: `${bar.value}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs sm:text-sm text-[#334155] leading-relaxed">
        <span className="font-semibold text-[#0F172A]">In EidonCore:</span> {takeaway}
      </p>

      <figcaption className="mt-auto pt-5 text-xs text-[#64748B] leading-relaxed">
        <a
          href={source.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#2F5F96] underline underline-offset-2 hover:text-[#0F172A]"
        >
          {source.name}, {source.year}
          <ExternalLink size={11} aria-hidden="true" className="ml-1 inline align-baseline" />
        </a>
        <span className="block">{source.detail}</span>
      </figcaption>
    </figure>
  );
}
