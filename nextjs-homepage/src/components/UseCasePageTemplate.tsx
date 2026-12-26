"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InnerHero from "@/components/InnerHero";
import KeyTakeaways from "@/components/KeyTakeaways";
import FAQSection from "@/components/FAQSection";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { getArticleSchema, getBreadcrumbSchema } from "@/lib/schema";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export interface UseCaseCard {
  title: string;
  description: string;
  badge?: string;
}

export interface UseCasePageProps {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  takeaways: string[];
  cardsHeading: string;
  cardsSubheading: string;
  cards: UseCaseCard[];
  relatedModules: Array<{ label: string; href: string; description: string }>;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  datePublished?: string;
  dateModified?: string;
  introSection?: React.ReactNode;
  customSection?: React.ReactNode;
  relatedUseCases?: {
    heading: string;
    description: string;
    links: Array<{ label: string; href: string }>;
  };
  faqs?: Array<{ q: string; a: string }>;
}

export default function UseCasePageTemplate({
  slug,
  eyebrow,
  title,
  description,
  takeaways,
  cardsHeading,
  cardsSubheading,
  cards,
  relatedModules,
  breadcrumbs,
  datePublished = "2026-07-01",
  dateModified = "2026-12-05",
  introSection,
  customSection,
  relatedUseCases,
  faqs,
}: UseCasePageProps) {
  const crumbs = breadcrumbs || [
    { label: "Home", href: "/" },
    { label: "Use Cases", href: "/use-cases/" },
    { label: eyebrow },
  ];
  const path = slug.startsWith("/") ? slug : `/use-cases/${slug}/`;

  return (
    <div className="min-h-screen bg-white text-[#0B0B0F] flex flex-col antialiased selection:bg-[#3F72AF]/15 selection:text-[#0B0B0F]">
      <JsonLd schema={getBreadcrumbSchema(crumbs)} />
      <JsonLd
        schema={getArticleSchema({
          title,
          description,
          path,
          datePublished,
          dateModified,
        })}
      />
      <Navbar />

      <main id="main-content" className="flex-1">
        <InnerHero
          breadcrumbs={crumbs}
          eyebrow={eyebrow}
          title={title}
          description={description}
          ctaPrimary={{
            label: "Start Free Trial →",
            href: "https://register.eidoncore.com/",
          }}
          ctaSecondary={{
            label: "Explore Features",
            href: "/features/",
          }}
        />

        <KeyTakeaways items={takeaways} />

        {/* Intro section (e.g. a picture of how the work flows) */}
        {introSection}

        <section className="py-16 md:py-24 bg-[#F8FAFC] border-b border-[#E7E7EA]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                {cardsHeading}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#64748B]">
                {cardsSubheading}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cards.map((card) => (
                <div
                  key={card.title}
                  className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between shadow-2xs hover:border-[#3F72AF]/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <CheckCircle2 size={18} className="text-[#3F72AF] shrink-0" />
                      {card.badge && (
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-[#475569]">
                          {card.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-[#0F172A]">{card.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#64748B] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Custom section (e.g. feature rows with live previews) */}
        {customSection}

        <section className="py-16 md:py-20 bg-white border-b border-[#E7E7EA]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-6">
              Connected EidonCore Modules
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedModules.map((mod) => (
                <Link
                  key={mod.href}
                  href={mod.href}
                  className="p-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#3F72AF]/40 transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-sm font-bold text-[#0F172A] group-hover:text-[#3F72AF] transition-colors flex items-center justify-between">
                      {mod.label}
                      <ArrowRight size={14} />
                    </span>
                    <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {relatedUseCases && (
          <section className="py-12 bg-[#F8FAFC] border-b border-[#E7E7EA]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
              <h2 className="text-lg font-bold text-[#0F172A]">{relatedUseCases.heading}</h2>
              <p className="mt-1 mb-4 text-sm text-[#64748B]">{relatedUseCases.description}</p>
              <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
                {relatedUseCases.links.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-3.5 py-2 rounded-lg bg-white border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors inline-flex items-center gap-1.5"
                  >
                    {item.label}
                    <ArrowRight size={12} />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <FAQSection items={faqs} />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
