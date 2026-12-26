"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InnerHero from "@/components/InnerHero";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import KeyTakeaways from "@/components/KeyTakeaways";
import { getBlogPostingSchema, getFAQSchema } from "@/lib/schema";
import { ArrowLeft, Calendar, Clock, ArrowRight } from "lucide-react";

/** A paragraph, or a drawing or tool that stands between paragraphs. */
export type BlogArticleBlock = React.ReactNode | { visual: React.ReactNode };

export interface BlogArticleSection {
  heading: string;
  paragraphs: BlogArticleBlock[];
  bullets?: React.ReactNode[];
  table?: { caption: string; head: string[]; rows: string[][] };
  /** Shown after the bullets and table. */
  after?: BlogArticleBlock[];
  youtube?: { id: string; title: string };
  cta?: { label: string; href: string };
}

export interface BlogArticleProps {
  slug: string;
  title: string;
  description: string;
  tag: string;
  readTime: string;
  displayDate: string;
  isoDate: string;
  keyTakeaway: string;
  sections: BlogArticleSection[];
  relatedLinks: Array<{ label: string; href: string; description: string }>;
  faqs?: Array<{ q: string; a: string }>;
  /** Defaults to the first three sections. */
  takeaways?: React.ReactNode[];
  dateModified?: string;
  author?: { name: string; href: string };
  /** Absolute path of the article's own share image. */
  shareImage?: string;
}

function isVisual(block: BlogArticleBlock): block is { visual: React.ReactNode } {
  return typeof block === "object" && block !== null && "visual" in block;
}

function ArticleBlock({ block }: { block: BlogArticleBlock }) {
  if (isVisual(block)) return <>{block.visual}</>;
  return (
    <p className="text-sm sm:text-base text-[#4A4E57] leading-relaxed [&_a]:text-[#2F5F96] [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-2">
      {block}
    </p>
  );
}

export default function BlogArticleTemplate({
  slug,
  title,
  description,
  tag,
  readTime,
  displayDate,
  isoDate,
  keyTakeaway,
  sections,
  relatedLinks,
  faqs,
  takeaways,
  dateModified = "2026-12-07",
  author = { name: "EidonCore Team", href: "/about/" },
  shareImage,
}: BlogArticleProps) {
  const schema = getBlogPostingSchema({
    title,
    summary: description,
    date: isoDate,
    dateModified,
    href: `/blog/${slug}/`,
    image: shareImage,
  });

  return (
    <div className="min-h-screen bg-white text-[#0B0B0F] flex flex-col antialiased selection:bg-[#3F72AF]/15 selection:text-[#0B0B0F]">
      <JsonLd schema={schema} />
      <Navbar />

      <main id="main-content" className="flex-1">
        <InnerHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog/" },
            { label: tag },
          ]}
          eyebrow={tag}
          title={title}
          description={description}
        />

        <article className="py-16 md:py-20 bg-white border-b border-[#E7E7EA]">
          <div className="max-w-[820px] mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E7E7EA] text-xs font-mono text-[#64748B]">
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-[#0F172A] font-semibold">
                  By{" "}
                  <Link href={author.href} className="text-[#3F72AF] hover:underline">
                    {author.name}
                  </Link>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={13} />
                  <time dateTime={isoDate}>Published {displayDate}</time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={13} />
                  {readTime}
                </span>
              </div>
              <Link
                href="/blog/"
                className="inline-flex items-center gap-1.5 text-[#3F72AF] hover:underline font-medium"
              >
                <ArrowLeft size={13} />
                All Agency Playbooks
              </Link>
            </div>

            {/* Direct Answer / AEO Summary Box */}
            <blockquote className="mb-6 pl-4 border-l-2 border-[#3F72AF] text-sm sm:text-base text-[#0F172A] font-medium leading-relaxed">
              {keyTakeaway}
            </blockquote>
            <KeyTakeaways
              compact
              className="mb-10"
              items={
                takeaways ??
                sections
                  .slice(0, 3)
                  .map((s) => `${s.heading}: ${s.paragraphs[0]}`)
              }
            />

            <div className="space-y-10">
              {sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight mb-4">
                    {section.heading}
                  </h2>
                  <div className="space-y-4">
                    {section.paragraphs.map((p, idx) => (
                      <ArticleBlock key={idx} block={p} />
                    ))}
                  </div>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5 pl-5 list-disc text-sm sm:text-base text-[#334155]">
                      {section.bullets.map((b, idx) => (
                        <li key={idx} className="leading-relaxed [&_a]:text-[#2F5F96] [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-2">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.table && (
                    <div
                      className="mt-6 overflow-x-auto rounded-xl border border-[#E2E8F0]"
                      role="region"
                      aria-label={section.table.caption}
                      tabIndex={0}
                    >
                      <table className="w-full min-w-[560px] text-left text-sm text-[#334155]">
                        <caption className="sr-only">{section.table.caption}</caption>
                        <thead className="bg-[#F8FAFC] text-[#0F172A]">
                          <tr>
                            {section.table.head.map((h) => (
                              <th key={h} scope="col" className="px-4 py-3 font-semibold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr key={row[0]} className="border-t border-[#E2E8F0]">
                              {row.map((cell, idx) =>
                                idx === 0 ? (
                                  <th key={idx} scope="row" className="px-4 py-3 font-medium text-[#0F172A]">
                                    {cell}
                                  </th>
                                ) : (
                                  <td key={idx} className="px-4 py-3">
                                    {cell}
                                  </td>
                                )
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {section.after && (
                    <div className="mt-6 space-y-4">
                      {section.after.map((p, idx) => (
                        <ArticleBlock key={idx} block={p} />
                      ))}
                    </div>
                  )}
                  {section.youtube && (
                    <div className="mt-6 aspect-video overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#0F172A]">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${section.youtube.id}`}
                        title={section.youtube.title}
                        loading="lazy"
                        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        referrerPolicy="strict-origin-when-cross-origin"
                        className="h-full w-full"
                      />
                    </div>
                  )}
                  {section.cta && (
                    <a
                      href={section.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors"
                    >
                      {section.cta.label}
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </section>
              ))}
            </div>

            {/* Related EidonCore Modules */}
            <div className="mt-14 pt-10 border-t border-[#E7E7EA]">
              <h2 className="text-lg font-bold text-[#0F172A] tracking-tight mb-4">
                Explore Related EidonCore Capabilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 hover:border-[#3F72AF]/40 hover:bg-white transition-colors"
                  >
                    <div className="flex items-center justify-between text-sm font-semibold text-[#0F172A] group-hover:text-[#3F72AF]">
                      <span>{item.label}</span>
                      <ArrowRight size={14} />
                    </div>
                    <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </article>

        {faqs && faqs.length > 0 && (
          <section className="py-16 bg-[#F8FAFC] border-b border-[#E7E7EA]">
            <JsonLd schema={getFAQSchema(faqs)} />
            <div className="max-w-[820px] mx-auto px-4 sm:px-6">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-xl border border-[#E2E8F0] bg-white p-5"
                  >
                    <h3 className="text-base font-semibold text-[#0F172A]">
                      {faq.q}
                    </h3>
                    <p className="mt-2 text-sm text-[#4A4E57] leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
