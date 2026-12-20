"use client";

import React from "react";
import SectionBadge from "./SectionBadge";
import AnimatedHeading from "./AnimatedHeading";
import AnimatedText from "./AnimatedText";

interface ExplainerVideoSectionProps {
  id?: string;
  compact?: boolean;
}

export default function ExplainerVideoSection({
  id = "explainer-video",
  compact = false,
}: ExplainerVideoSectionProps) {
  return (
    <section
      id={id}
      className={`${
        compact ? "py-12 md:py-16" : "py-16 md:py-24"
      } bg-[#F8FAFC] border-b border-[#E7E7EA]`}
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10">
          <SectionBadge text="Product Explainer" />
          <AnimatedHeading
            as="h2"
            text="See EidonCore in 2 Minutes"
            className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] leading-[1.1] justify-center"
          />
          <AnimatedText
            text="A quick walkthrough of white-label client portals, projects, CRM, billing, AI Copilot, and 276 MCP tools in one workspace."
            mode="word"
            className="mt-3 text-[#64748B] text-base sm:text-lg leading-relaxed justify-center"
          />
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#0B0D12] shadow-[0_16px_48px_rgba(15,23,42,0.10)]">
          <video
            src="/videos/eidoncore-explainer.mp4"
            poster="/videos/eidoncore-explainer-poster.jpg"
            controls
            preload="metadata"
            playsInline
            className="w-full h-auto aspect-video block bg-black"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
}
