"use client";

import React, { useState } from "react";
import { siteContent } from "@/content/site-content";
import AnimatedHeading from "./AnimatedHeading";
import SectionBadge from "./SectionBadge";
import JsonLd from "./JsonLd";
import { getFAQSchema } from "@/lib/schema";
import { ChevronDown } from "lucide-react";

export interface FAQItem {
  q: string;
  a: string;
}

interface FAQSectionProps {
  eyebrow?: string;
  title?: string;
  items?: FAQItem[];
}

export default function FAQSection({
  eyebrow = siteContent.faq.eyebrow,
  title = siteContent.faq.title,
  items = siteContent.faq.items,
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-20 md:py-28 bg-white border-b border-[#E7E7EA]">
      <JsonLd schema={getFAQSchema(items)} />
      <div className="max-w-[800px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-14" id="faq-heading">
          <SectionBadge text={eyebrow} />
          <AnimatedHeading
            as="h2"
            text={title}
            className="mt-3 text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0F172A] leading-[1.1] justify-center"
          />
        </div>

        {/* FAQ Accordion Items - all answers remain in the HTML DOM for SEO/crawlers */}
        <div className="flex flex-col divide-y divide-[#E7E7EA] border-t border-b border-[#E7E7EA]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={item.q} className="py-5">
                <h3>
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    id={`faq-trigger-${idx}`}
                    className="w-full flex items-center justify-between gap-4 text-left group transition-colors rounded-md"
                  >
                    <span className="text-[15px] sm:text-base font-semibold text-[#0B0B0F] group-hover:text-[#3F72AF] transition-colors">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-6 h-6 rounded-full border border-[#E7E7EA] flex items-center justify-center transition-all duration-300 shrink-0 ${
                        isOpen
                          ? "rotate-180 bg-[#3F72AF] border-[#3F72AF] text-white shadow-2xs"
                          : "bg-white text-[#6B6F76] group-hover:border-[#3F72AF]/40"
                      }`}
                    >
                      <ChevronDown size={14} className={isOpen ? "text-white" : "text-[#6B6F76]"} />
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-panel-${idx}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${idx}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-3 pr-8 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
