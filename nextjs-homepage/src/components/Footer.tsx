"use client";

import React from "react";
import Link from "next/link";
import { siteContent } from "@/content/site-content";
import { Facebook, Instagram, Linkedin, ShieldCheck, Youtube, type LucideIcon } from "lucide-react";
import EidoncoreLogo from "./EidoncoreLogo";

const SOCIAL_ICONS: Record<string, LucideIcon> = {
  LinkedIn: Linkedin,
  YouTube: Youtube,
  Facebook: Facebook,
  Instagram: Instagram,
};

export default function Footer() {
  const { logo, social, columns, legal } = siteContent.footer;

  return (
    <footer className="bg-[#F8FAFC] border-t border-[#E2E8F0] pt-16 sm:pt-20 pb-10 text-[13px]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Top: Logo + 4 Link Columns */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-x-6 gap-y-10 mb-12 sm:mb-16">
          
          {/* Logo column */}
          <div className="col-span-2 flex flex-col gap-3">
            <div className="flex items-center">
              <EidoncoreLogo
                showText
                className="inline-flex items-center gap-2 text-[#0B0B0F]"
                iconClassName="w-7 h-6 shrink-0"
                textClassName="text-[20px] font-bold tracking-[-0.02em] leading-none"
              />
            </div>
            <p className="text-[#64748B] text-[13px] leading-relaxed max-w-sm mt-1">
              {logo.tagline}
            </p>

            {/* Compliance Pills */}
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {legal.badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#E2E8F0] rounded-md text-[11px] font-mono text-[#475569] shadow-2xs whitespace-nowrap"
                >
                  <ShieldCheck size={12} className="text-emerald-600" />
                  <span>{badge}</span>
                </span>
              ))}
            </div>

            {/* Social links */}
            <ul className="flex flex-wrap items-center gap-2 mt-3">
              {social.map((item) => {
                const Icon = SOCIAL_ICONS[item.label];
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`EidonCore on ${item.label} (opens in a new tab)`}
                      className="inline-flex items-center justify-center w-9 h-9 bg-white border border-[#E2E8F0] rounded-md text-[#475569] hover:text-[#0F172A] hover:border-[#CBD5E1] transition-colors shadow-2xs"
                    >
                      <Icon size={16} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* 4 Link columns */}
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <span className="font-bold text-[#0F172A] text-xs uppercase tracking-wider font-mono mb-1">
                {col.title}
              </span>
              <div className="flex flex-col gap-1">
                {col.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="py-1 text-[#64748B] hover:text-[#0F172A] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Row: Legal & Copyright */}
        <div className="pt-8 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4 text-[#64748B]">
          <span>{legal.copyright}</span>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
            {legal.links.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="py-1 hover:text-[#0F172A] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
