import React from "react";
import AnimatedHeading from "@/components/AnimatedHeading";
import SectionBadge from "@/components/SectionBadge";
import ResearchChart, { type ResearchChartProps } from "@/components/ResearchChart";

interface ResearchSectionProps {
  heading: string;
  description: React.ReactNode;
  charts: ResearchChartProps[];
  /** Optional picture beside the heading. */
  picture?: React.ReactNode;
}

export default function ResearchSection({ heading, description, charts, picture }: ResearchSectionProps) {
  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#E7E7EA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-10 md:mb-14 flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-16">
          <div className="flex-1 min-w-0 max-w-2xl">
            <SectionBadge text="What the Research Says" />
            <AnimatedHeading
              as="h2"
              text={heading}
              className="mt-3 [text-wrap:balance] text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
            />
            <p className="mt-3 text-[#64748B] text-sm sm:text-base leading-relaxed">{description}</p>
          </div>
          {picture && <div className="w-full max-w-md lg:w-[420px] shrink-0">{picture}</div>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {charts.map((chart) => (
            <ResearchChart key={chart.title} {...chart} />
          ))}
        </div>
      </div>
    </section>
  );
}
