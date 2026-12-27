"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteContent } from "@/content/site-content";
import AnimatedHeading from "./AnimatedHeading";
import AnimatedText from "./AnimatedText";
import AnimatedButton from "./AnimatedButton";
import SectionBadge from "./SectionBadge";
import JsonLd from "./JsonLd";
import { getPricingProductSchema } from "@/lib/schema";
import { StaggerGroup, StaggerItem } from "./StaggerReveal";
import { Check } from "lucide-react";

export default function PricingSection() {
  const { eyebrow, title, description, tiers, planFacts } = siteContent.pricing;
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-20 md:py-28 bg-white border-b border-[#E7E7EA]">
      <JsonLd schema={getPricingProductSchema()} />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <SectionBadge text={eyebrow} />
          <Link href="/pricing/" className="block hover:opacity-85 transition-opacity">
            <AnimatedHeading
              as="h2"
              text={title}
              className="mt-3 text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0F172A] leading-[1.1] justify-center"
            />
          </Link>
          <AnimatedText
            text={description}
            mode="word"
            className="mt-4 text-[#6B6F76] text-base sm:text-lg leading-relaxed justify-center"
          />

          {/* Billing Frequency Switch */}
          <div className="mt-8 inline-flex items-center gap-1 sm:gap-2 p-1 sm:p-1.5 max-w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-full shadow-2xs">
            <button
              type="button"
              aria-pressed={!isAnnual}
              onClick={() => setIsAnnual(false)}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                !isAnnual
                  ? "bg-[#0F172A] text-white shadow-xs"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Monthly billing
            </button>
            <button
              type="button"
              aria-pressed={isAnnual}
              onClick={() => setIsAnnual(true)}
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                isAnnual
                  ? "bg-[#0F172A] text-white shadow-xs"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <span>Annual billing</span>
              <span className="px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 whitespace-nowrap shrink-0">
                SAVE UP TO 25%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <StaggerGroup viewportAmount={0.01} className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => {
            const price = isAnnual ? tier.annualPrice : tier.monthlyPrice;
            const annualSavePct =
              tier.monthlyPrice > 0 && tier.annualTotal > 0
                ? Math.round((1 - tier.annualTotal / (tier.monthlyPrice * 12)) * 100)
                : 0;

            return (
              <StaggerItem
                key={tier.name}
                className={`relative bg-white border rounded-2xl p-5 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  tier.featured
                    ? "border-[#3F72AF] shadow-md ring-1 ring-[#3F72AF]/30"
                    : "border-[#E7E7EA] hover:border-[#0B0B0F]/20 hover:shadow-xs"
                }`}
              >
                <div>
                  {tier.popularBadge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#3F72AF] text-white text-[10px] font-mono px-3 py-0.5 rounded-full uppercase tracking-wider font-semibold shadow-xs whitespace-nowrap">
                      {tier.popularBadge}
                    </span>
                  )}

                  <div className="flex items-baseline justify-between">
                    <h3 className="text-xl font-medium text-[#0B0B0F]">{tier.name}</h3>
                  </div>

                  <p className="mt-1 text-xs text-[#6B6F76]">{tier.desc}</p>

                  <div className="mt-6 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                    <span className="text-4xl font-semibold tracking-tight text-[#0B0B0F]">
                      ${price}
                    </span>
                    <span className="text-xs text-[#6B6F76]">
                      / month
                      {tier.annualTotal > 0 && (
                        <span className="ml-1 text-[11px] font-medium text-emerald-700">
                          {isAnnual
                            ? `· billed annually ($${tier.annualTotal}/yr · save ${annualSavePct}%)`
                            : `· or $${tier.annualPrice}/mo ($${tier.annualTotal}/yr · save ${annualSavePct}%) annually`}
                        </span>
                      )}
                    </span>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#E7E7EA]">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#6B6F76]">
                      Included Features
                    </span>
                    <ul className="mt-4 flex flex-col gap-2.5 text-xs text-[#0B0B0F]">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <Check size={13} className="text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <AnimatedButton
                    href={tier.href}
                    variant={tier.featured ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {tier.cta}
                  </AnimatedButton>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Plan limits and prices as full sentences, so people and AI tools can quote them */}
        <div className="mt-8 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 sm:p-8">
          <h3 className="text-base sm:text-lg font-semibold text-[#0F172A] tracking-tight">
            The plans in numbers
          </h3>
          <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-xs sm:text-sm text-[#475569] leading-relaxed">
            {planFacts.map((fact) => (
              <li key={fact} className="flex items-start gap-2">
                <Check size={14} aria-hidden="true" className="text-emerald-600 shrink-0 mt-1" />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
