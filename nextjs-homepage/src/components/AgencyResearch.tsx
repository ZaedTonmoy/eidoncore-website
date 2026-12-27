import React from "react";
import Link from "next/link";

interface Source {
  label: string;
  href: string;
}

export interface AgencyResearchProps {
  heading: string;
  paragraphs: React.ReactNode[];
  chart: {
    title: string;
    /** Percentages, 0 to 100. */
    bars: Array<{ label: string; value: number }>;
    note: string;
    source: Source;
  };
  cost: {
    heading: string;
    text: React.ReactNode;
    /** Heading of the price column. */
    priceLabel?: string;
    rows: Array<{ name: string; price: string; note: string }>;
    sources: Source[];
  };
}

const linkClass = "text-[#3F72AF] underline hover:text-[#2F5F96]";

export function SourceLink({ label, href }: Source) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {label}
    </a>
  );
}

/** Published agency research, one bar chart, and what a team of ten pays. */
export default function AgencyResearch({ heading, paragraphs, chart, cost }: AgencyResearchProps) {
  const max = Math.max(...chart.bars.map((bar) => bar.value));

  return (
    <section className="py-16 md:py-20 bg-white border-b border-[#E7E7EA]">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        <div className="min-w-0">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">{heading}</h2>
          <div className="mt-4 space-y-4 text-sm sm:text-base text-[#4A4E57] leading-relaxed">
            {paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        <figure className="min-w-0 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 sm:p-7">
          <figcaption className="text-sm sm:text-base font-bold text-[#0F172A]">{chart.title}</figcaption>
          <dl className="mt-5 space-y-3">
            {chart.bars.map((bar) => (
              <div
                key={bar.label}
                className="grid grid-cols-[7.5rem_1fr_3.25rem] sm:grid-cols-[9.5rem_1fr_3.25rem] items-center gap-3 text-xs sm:text-sm"
              >
                <dt className="text-[#334155]">{bar.label}</dt>
                <dd className="contents">
                  <span className="block h-4" aria-hidden="true">
                    <span
                      className="block h-4 rounded-r bg-[#3F72AF]"
                      style={{ width: `${(bar.value / max) * 100}%` }}
                    />
                  </span>
                  <span className="font-semibold text-[#0F172A] tabular-nums">{bar.value}%</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-xs text-[#64748B] leading-relaxed">
            {chart.note} Source: <SourceLink {...chart.source} />.
          </p>
        </figure>

        <div className="lg:col-span-2 min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">{cost.heading}</h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A4E57] leading-relaxed">{cost.text}</p>
          <div className="mt-6 overflow-x-auto border border-[#E2E8F0] rounded-2xl">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]">
                  <th className="py-3.5 px-3 sm:px-5 font-semibold">Plan</th>
                  <th className="py-3.5 px-3 sm:px-5 font-semibold">{cost.priceLabel ?? "10 people, per month"}</th>
                  <th className="py-3.5 px-3 sm:px-5 font-semibold">How it is priced</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-[#334155]">
                {cost.rows.map((row, i) => (
                  <tr key={row.name} className={i === 0 ? "bg-[#3F72AF]/5" : undefined}>
                    <td className="py-3 px-3 sm:px-5 font-medium">{row.name}</td>
                    <td className="py-3 px-3 sm:px-5 font-semibold text-[#0F172A] whitespace-nowrap">{row.price}</td>
                    <td className="py-3 px-3 sm:px-5">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[#64748B] leading-relaxed">
            Monthly billing, checked on December 28, 2026. Sources:{" "}
            {cost.sources.map((source, i) => (
              <React.Fragment key={source.href}>
                {i > 0 && ", "}
                <SourceLink {...source} />
              </React.Fragment>
            ))}
            . See <Link href="/compare/" className={linkClass}>how EidonCore compares</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
