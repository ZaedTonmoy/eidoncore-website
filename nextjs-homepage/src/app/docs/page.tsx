"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionBadge from "@/components/SectionBadge";
import JsonLd from "@/components/JsonLd";
import { getArticleSchema } from "@/lib/schema";
import { renderDocsMarkdown } from "@/lib/docs-markdown";
import docsDataRaw from "@/data/docs.json";
import {
  PlayCircle,
  ClipboardList,
  LayoutDashboard,
  FolderKanban,
  CheckCircle2,
  Users,
  Wallet,
  Wrench,
  MessageSquare,
  FileText,
  LifeBuoy,
  UserPlus,
  Zap,
  BarChart3,
  Bell,
  Bot,
  Settings,
  Globe,
  File,
  FileEdit,
  Shield,
  Command,
  Search,
  X,
  Menu,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  BookOpen,
  Check,
  Copy,
} from "lucide-react";

export interface DocArticle {
  slug: string;
  title: string;
  category: string;
  icon: string;
  order: number;
  /** The docs pages this guide is made of, in reading order. */
  pages: { path: string; title: string; content: string }[];
}

const docsData = docsDataRaw as DocArticle[];

// Map icon string names from docs.json to Lucide components
function renderDocIcon(iconName: string, size = 16, className = "") {
  const props = { size, className };
  switch (iconName) {
    case "play-circle":
      return <PlayCircle {...props} />;
    case "clipboard":
      return <ClipboardList {...props} />;
    case "layout":
      return <LayoutDashboard {...props} />;
    case "folder":
      return <FolderKanban {...props} />;
    case "check-circle":
      return <CheckCircle2 {...props} />;
    case "users":
      return <Users {...props} />;
    case "wallet":
      return <Wallet {...props} />;
    case "wrench":
      return <Wrench {...props} />;
    case "message-circle":
      return <MessageSquare {...props} />;
    case "file-text":
      return <FileText {...props} />;
    case "life-buoy":
      return <LifeBuoy {...props} />;
    case "user-plus":
      return <UserPlus {...props} />;
    case "zap":
      return <Zap {...props} />;
    case "bar-chart":
      return <BarChart3 {...props} />;
    case "bell":
      return <Bell {...props} />;
    case "bot":
      return <Bot {...props} />;
    case "settings":
      return <Settings {...props} />;
    case "globe":
      return <Globe {...props} />;
    case "file":
      return <File {...props} />;
    case "edit":
      return <FileEdit {...props} />;
    case "lock":
      return <Shield {...props} />;
    case "command":
      return <Command {...props} />;
    default:
      return <BookOpen {...props} />;
  }
}

// A guide's text and its sidebar sections. Guides made of several docs pages show each page
// as a section, with that page's own headings one level down.
function renderArticle(article: DocArticle) {
  if (article.pages.length === 1) {
    const { path, content } = article.pages[0];
    const { html, headings } = renderDocsMarkdown(content, path);
    return { html, sections: headings.filter((h) => h.level === 2) };
  }
  return {
    html: article.pages
      .map((p) => `<h2 id="${p.path}">${p.title.replace(/&/g, "&amp;")}</h2>${renderDocsMarkdown(p.content, p.path, 1).html}`)
      .join(""),
    sections: article.pages.map((p) => ({ id: p.path, text: p.title })),
  };
}

const searchText = new Map(
  docsData.map((d) => [
    d.slug,
    [d.title, ...d.pages.flatMap((p) => [p.title, p.content.replace(/<\/?[A-Z][A-Za-z]*|\w[\w-]*="|">/g, " ")])]
      .join(" ")
      .toLowerCase(),
  ])
);

// The guide an address such as #settings, #settings/billing or #settings/billing/changing-plan
// belongs to: the longest guide or page name it starts with. "-" is how older links joined a section.
function articleForHash(hash: string) {
  let best: { article: DocArticle; name: string } | null = null;
  for (const article of docsData) {
    for (const name of [article.slug, ...article.pages.map((p) => p.path)]) {
      const matches = hash === name || hash.startsWith(`${name}/`) || hash.startsWith(`${name}-`);
      if (matches && name.length > (best?.name.length ?? 0)) best = { article, name };
    }
  }
  return best?.article ?? null;
}

const CATEGORIES = [
  "Getting Started",
  "Core Features",
  "Team & Workflow",
  "Configuration",
];

export default function DocsPage() {
  const [activeSlug, setActiveSlug] = useState<string>("getting-started");
  const [search, setSearch] = useState<string>("");
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const articleContainerRef = useRef<HTMLDivElement>(null);

  const [target, setTarget] = useState<{ hash: string } | null>(null);

  // The address decides which guide and section is open
  useEffect(() => {
    function handleHash() {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const article = articleForHash(hash);
      if (article) {
        setActiveSlug(article.slug);
        setTarget({ hash });
      }
    }

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  // Scroll once the guide is on the page
  useEffect(() => {
    if (!target) return;
    const el = document.getElementById(target.hash);
    for (let box = el?.closest("details"); box; box = box.parentElement?.closest("details")) box.open = true;
    (el ?? articleContainerRef.current)?.scrollIntoView({ block: "start" });
  }, [target]);

  const activeArticle = useMemo(() => {
    return docsData.find((d) => d.slug === activeSlug) || docsData[0];
  }, [activeSlug]);

  const activeIndex = useMemo(() => {
    return docsData.findIndex((d) => d.slug === activeArticle.slug);
  }, [activeArticle]);

  const prevArticle = activeIndex > 0 ? docsData[activeIndex - 1] : null;
  const nextArticle = activeIndex < docsData.length - 1 ? docsData[activeIndex + 1] : null;

  const { html: renderedHtml, sections } = useMemo(() => renderArticle(activeArticle), [activeArticle]);

  // Filtered categories & items
  const filteredGroups = useMemo(() => {
    const q = search.toLowerCase().trim();
    const groups: { category: string; articles: DocArticle[] }[] = [];

    CATEGORIES.forEach((cat) => {
      const inCat = docsData.filter((d) => d.category === cat);
      const matches = q ? inCat.filter((d) => searchText.get(d.slug)?.includes(q)) : inCat;

      if (matches.length > 0) {
        groups.push({ category: cat, articles: matches });
      }
    });

    return groups;
  }, [search]);

  // Open a guide, or a section of one, by its address
  const open = (hash: string) => {
    setMobileDrawerOpen(false);
    if (window.location.hash === `#${hash}`) setTarget({ hash });
    else window.location.hash = hash;
  };

  // Copy buttons inside the rendered article
  const handleArticleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;

    const copyBtn = target.closest(".docs-copy-btn") as HTMLButtonElement | null;
    if (copyBtn) {
      e.preventDefault();
      const code = decodeURIComponent(copyBtn.getAttribute("data-code") || "");
      if (code) {
        navigator.clipboard.writeText(code);
        const originalText = copyBtn.innerText;
        copyBtn.innerText = "Copied!";
        copyBtn.style.color = "#10B981";
        setTimeout(() => {
          copyBtn.innerText = originalText;
          copyBtn.style.color = "";
        }, 2000);
      }
    }
  };

  const totalMatches = useMemo(() => {
    return filteredGroups.reduce((acc, g) => acc + g.articles.length, 0);
  }, [filteredGroups]);

  return (
    <div className="min-h-screen bg-white text-[#0B0B0F] flex flex-col antialiased selection:bg-[#3F72AF]/15 selection:text-[#0B0B0F]">
      <JsonLd
        schema={getArticleSchema({
          type: ["TechArticle", "Article"],
          title: activeArticle ? `${activeArticle.title} - EidonCore Documentation` : "EidonCore Documentation",
          description: "Comprehensive guides and technical documentation for the EidonCore agency operating system.",
          path: "/docs/",
          datePublished: "2026-01-15",
          dateModified: "2026-12-28",
        })}
      />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Sticky Mobile Category Bar */}
        <div className="lg:hidden sticky top-[var(--site-header-height,64px)] z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] px-4 py-2.5 flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-[11px] font-bold text-[#3F72AF] uppercase tracking-wider shrink-0">
              Docs:
            </span>
            <span className="text-xs font-semibold text-[#0F172A] truncate">
              {activeArticle.title}
            </span>
          </div>

          <button
            onClick={() => setMobileDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] transition-colors shrink-0"
          >
            <Menu size={14} className="text-[#3F72AF]" />
            <span>Guides ({docsData.length})</span>
          </button>
        </div>

        {/* Documentation Main Layout */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* ── Left Sidebar (Desktop Sticky) ── */}
            <aside className="hidden lg:flex flex-col lg:col-span-4 xl:col-span-3 lg:sticky lg:top-[calc(var(--site-header-height,64px)+1rem)] h-[calc(100vh-var(--site-header-height,64px)-2rem)] max-h-[calc(100vh-var(--site-header-height,64px)-2rem)] overflow-hidden bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl shadow-xs">
              
              {/* Search Box */}
              <div className="shrink-0 p-3.5 border-b border-[#E2E8F0] bg-white rounded-t-2xl">
                <div className="relative">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]"
                  />
                  <input
                    type="text"
                    placeholder="Search guides…"
                    aria-label="Search guides"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-8 pr-7 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-[#0F172A] placeholder-[#64748B] focus:outline-none focus:border-[#3F72AF] focus:ring-1 focus:ring-[#3F72AF] transition-colors"
                  />
                  {search && (
                    <button
                      onClick={() => setSearch("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A]"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>

                {search && (
                  <div className="mt-2 text-[10px] text-[#64748B] font-medium flex items-center justify-between px-1">
                    <span>Matches:</span>
                    <span className="font-semibold text-[#0F172A]">{totalMatches} guides</span>
                  </div>
                )}
              </div>

              {/* Navigation Scrollable Area */}
              <div className="docs-sidebar-scroll overflow-y-auto flex-1 min-h-0 p-3 space-y-5">
                {filteredGroups.length === 0 ? (
                  <div className="py-8 text-center text-xs text-[#64748B]">
                    No guides match &ldquo;{search}&rdquo;
                  </div>
                ) : (
                  filteredGroups.map((group) => (
                    <div key={group.category} className="space-y-1">
                      <div className="px-2 py-1 text-[10px] font-mono font-bold text-[#64748B] uppercase tracking-wider">
                        {group.category}
                      </div>

                      <div className="space-y-0.5">
                        {group.articles.map((art) => {
                          const isActive = art.slug === activeArticle.slug;
                          return (
                            <div key={art.slug} className="flex flex-col">
                              <button
                                onClick={() => open(art.slug)}
                                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-all ${
                                  isActive
                                    ? "bg-white text-[#3F72AF] shadow-2xs font-semibold border border-[#E2E8F0]"
                                    : "text-[#475569] hover:bg-white/80 hover:text-[#0F172A]"
                                }`}
                              >
                                <span
                                  className={`p-1 rounded-md transition-colors ${
                                    isActive
                                      ? "bg-[#3F72AF]/10 text-[#2F5F96]"
                                      : "bg-white text-[#64748B] border border-[#E2E8F0]"
                                  }`}
                                >
                                  {renderDocIcon(art.icon, 13)}
                                </span>
                                <span className="flex-1 truncate">{art.title}</span>
                                {isActive && sections.length > 1 && (
                                  <ChevronDown size={12} className="text-[#3F72AF] shrink-0" />
                                )}
                              </button>

                              {/* Accordion Table of Contents when Active */}
                              {isActive && sections.length > 1 && (
                                <div className="ml-7 pl-2.5 my-1 border-l border-[#3F72AF]/30 space-y-1">
                                  {sections.map((h) => (
                                    <button
                                      key={h.id}
                                      onClick={() => open(h.id)}
                                      className="block w-full text-left text-[11px] text-[#64748B] hover:text-[#3F72AF] truncate py-0.5 transition-colors"
                                    >
                                      {h.text}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Sidebar Footer Support Pill */}
              <div className="shrink-0 p-3 border-t border-[#E2E8F0] bg-white rounded-b-2xl text-[11px] text-[#64748B] flex items-center justify-between">
                <span>Need custom help?</span>
                <a
                  href="/contact/"
                  className="font-semibold text-[#3F72AF] hover:underline"
                >
                  Contact team &rarr;
                </a>
              </div>
            </aside>

            {/* ── Right Content Pane ── */}
            <article
              ref={articleContainerRef}
              className="scroll-mt-[calc(var(--site-header-height,64px)+4rem)] lg:scroll-mt-[calc(var(--site-header-height,64px)+1rem)] lg:col-span-8 xl:col-span-9 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-10 lg:p-12 shadow-xs min-w-0"
            >
              {/* Breadcrumbs & Category Badge */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-6 border-b border-[#F1F5F9]">
                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <a href="/" className="hover:text-[#0F172A] transition-colors">
                    Home
                  </a>
                  <span>/</span>
                  <a href="/docs/" className="hover:text-[#0F172A] transition-colors">
                    Documentation
                  </a>
                  <span>/</span>
                  <span className="text-[#0F172A] font-medium">{activeArticle.category}</span>
                </div>

                <div className="flex items-center gap-2">
                  <SectionBadge text={activeArticle.category} />
                  <span className="text-[11px] font-mono text-[#64748B]">
                    Guide {activeIndex + 1} of {docsData.length}
                  </span>
                </div>
              </div>

              {/* Title & Eyebrow */}
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#3F72AF]/10 border border-[#3F72AF]/20 flex items-center justify-center text-[#3F72AF] shadow-2xs shrink-0">
                  {renderDocIcon(activeArticle.icon, 22)}
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
                    {activeArticle.title}
                  </h1>
                </div>
              </div>

              {/* Article Content Rendered Markdown */}
              <div
                onClick={handleArticleClick}
                dangerouslySetInnerHTML={{ __html: renderedHtml }}
                className="docs-article-body mt-8 pt-4 border-t border-[#F1F5F9]"
              />

              {/* Bottom Pagination: Previous / Next Guides */}
              <div className="mt-12 pt-8 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-4">
                {prevArticle ? (
                  <button
                    onClick={() => open(prevArticle.slug)}
                    className="flex flex-col items-start p-4 rounded-xl border border-[#E2E8F0] hover:border-[#3F72AF]/40 hover:bg-[#F8FAFC] transition-all text-left group"
                  >
                    <span className="flex items-center gap-1 text-[11px] font-mono text-[#64748B] group-hover:text-[#3F72AF] transition-colors">
                      <ArrowLeft size={11} className="group-hover:-translate-x-0.5 transition-transform" />
                      <span>Previous Guide</span>
                    </span>
                    <span className="text-sm font-semibold text-[#0F172A] mt-1 group-hover:text-[#3F72AF] transition-colors line-clamp-1">
                      {prevArticle.title}
                    </span>
                  </button>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {nextArticle ? (
                  <button
                    onClick={() => open(nextArticle.slug)}
                    className="flex flex-col items-end p-4 rounded-xl border border-[#E2E8F0] hover:border-[#3F72AF]/40 hover:bg-[#F8FAFC] transition-all text-right group sm:col-start-2"
                  >
                    <span className="flex items-center gap-1 text-[11px] font-mono text-[#64748B] group-hover:text-[#3F72AF] transition-colors">
                      <span>Next Guide</span>
                      <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                    </span>
                    <span className="text-sm font-semibold text-[#0F172A] mt-1 group-hover:text-[#3F72AF] transition-colors line-clamp-1">
                      {nextArticle.title}
                    </span>
                  </button>
                ) : (
                  <div />
                )}
              </div>

              {/* Helpful Feedback Box */}
              <div className="mt-10 p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <div className="text-xs font-semibold text-[#0F172A]">
                    Looking for custom onboarding or team training?
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    Our agency architects can help configure your workspace and workflows.
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="/demo/"
                    className="px-3.5 py-1.5 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#3F72AF]/40 text-xs font-semibold text-[#0F172A] hover:text-[#3F72AF] shadow-2xs transition-colors whitespace-nowrap"
                  >
                    Interactive Demo
                  </a>
                  <a
                    href="/contact/"
                    className="px-3.5 py-1.5 rounded-lg bg-[#3F72AF] hover:bg-[#112D4E] text-xs font-semibold text-white shadow-2xs transition-colors whitespace-nowrap"
                  >
                    Talk to Support
                  </a>
                </div>
              </div>
            </article>

          </div>
        </div>

        {/* Mobile Off-Canvas Drawer */}
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <div
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
            />

            {/* Slide-out Panel */}
            <div className="fixed inset-y-0 left-0 w-[85%] max-w-[320px] bg-[#F8FAFC] border-r border-[#E2E8F0] flex flex-col shadow-2xl z-10 animate-in slide-in-from-left duration-200">
              
              {/* Drawer Header */}
              <div className="shrink-0 p-4 bg-white border-b border-[#E2E8F0] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen size={18} className="text-[#3F72AF]" />
                  <span className="text-sm font-bold text-[#0F172A]">Documentation</span>
                </div>
                <button
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-1 rounded-lg hover:bg-[#F1F5F9] text-[#64748B]"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer Search */}
              <div className="shrink-0 p-3 border-b border-[#E2E8F0] bg-white">
                <div className="relative">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]"
                  />
                  <input
                    type="text"
                    placeholder="Search guides…"
                    aria-label="Search guides"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-8 pr-7 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-[#0F172A] placeholder-[#64748B] focus:outline-none focus:border-[#3F72AF]"
                  />
                  {search && (
                    <button
                      onClick={() => setSearch("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B]"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              </div>

              {/* Drawer Categories & Articles */}
              <div className="docs-sidebar-scroll overflow-y-auto flex-1 min-h-0 p-3 space-y-4">
                {filteredGroups.map((group) => (
                  <div key={group.category} className="space-y-1">
                    <div className="px-2 py-1 text-[10px] font-mono font-bold text-[#64748B] uppercase tracking-wider">
                      {group.category}
                    </div>

                    <div className="space-y-0.5">
                      {group.articles.map((art) => {
                        const isActive = art.slug === activeArticle.slug;
                        return (
                          <button
                            key={art.slug}
                            onClick={() => open(art.slug)}
                            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs text-left transition-all ${
                              isActive
                                ? "bg-white text-[#3F72AF] shadow-2xs font-semibold border border-[#E2E8F0]"
                                : "text-[#475569] hover:bg-white"
                            }`}
                          >
                            <span
                              className={`p-1 rounded-md ${
                                isActive
                                  ? "bg-[#3F72AF]/10 text-[#2F5F96]"
                                  : "bg-white text-[#64748B] border border-[#E2E8F0]"
                              }`}
                            >
                              {renderDocIcon(art.icon, 13)}
                            </span>
                            <span className="flex-1 truncate">{art.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Drawer Footer */}
              <div className="shrink-0 p-3 bg-white border-t border-[#E2E8F0] text-center text-xs">
                <a
                  href="/"
                  className="text-[#64748B] hover:text-[#0F172A] font-medium"
                >
                  &larr; Back to Home
                </a>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
