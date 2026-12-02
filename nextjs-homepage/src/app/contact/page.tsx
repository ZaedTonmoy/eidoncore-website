"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InnerHero from "@/components/InnerHero";
import KeyTakeaways from "@/components/KeyTakeaways";
import CTA from "@/components/CTA";
import FAQSection from "@/components/FAQSection";
import Testimonials from "@/components/Testimonials";
import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedText from "@/components/AnimatedText";
import AnimatedButton from "@/components/AnimatedButton";
import { Mail, MessageCircle, Clock, Globe, ChevronDown, CheckCircle2, ArrowRight } from "lucide-react";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "demo",
    message: "",
  });

  const SUBJECT_LABELS: Record<string, string> = {
    demo: "Request a Live Demo",
    sales: "Sales & Pricing Inquiry",
    enterprise: "Enterprise Custom Plan",
    support: "Technical Support",
    partnership: "Agency Partnership",
    other: "Other Inquiry",
  };

  // This site is static (no form backend), so the inquiry is handed to the
  // visitor's email app, pre-addressed to the team, instead of being dropped.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[${SUBJECT_LABELS[formData.subject] ?? "Inquiry"}] ${formData.company || formData.name}`;
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      formData.company ? `Agency: ${formData.company}` : null,
      "",
      formData.message,
    ]
      .filter((line) => line !== null)
      .join("\n");
    window.location.href = `mailto:hello@eidoncore.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#0B0B0F] flex flex-col antialiased selection:bg-[#3F72AF]/15 selection:text-[#0B0B0F]">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Inner Hero */}
        <InnerHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Contact" },
          ]}
          eyebrow="Direct Agency Support"
          title="Let's Talk About Your Agency"
          description="Have questions about modules, custom enterprise setups, or looking for a live product demo? Our team is here to help."
        />

        <KeyTakeaways
          items={[
            "Reach Eidoncore support and sales directly at hello@eidoncore.com for product questions, enterprise onboarding, or custom migration assistance.",
            "Free migration assistance is included for Pro ($29/mo) and Enterprise ($79/mo) plans to import clients, projects, tasks, and invoices.",
            "Every new workspace includes a 14-day Pro trial with full access to all 21 modules and no credit card required.",
            "Enterprise workspaces include custom CNAME white-label domains, unlimited team members, and dedicated 24/7 SLA support.",
          ]}
        />

        {/* Contact Form & Info Grid */}
        <section className="py-16 md:py-24 bg-white border-b border-[#E7E7EA]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              
              {/* Left Column: Form Card */}
              <div className="lg:col-span-7 bg-[#F8FAFC] border border-[#E2E8F0] rounded-3xl p-5 sm:p-10 shadow-xs">
                {formSubmitted ? (
                  <div className="py-12 flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5 shadow-xs">
                      <CheckCircle2 size={28} />
                    </div>
                    <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
                      Almost there — send it from your email app
                    </h2>
                    <p className="mt-3 text-sm text-[#64748B] max-w-md leading-relaxed">
                      We&apos;ve opened a draft addressed to <strong className="text-[#0F172A]">hello@eidoncore.com</strong> with your details. Press send there and we&apos;ll reply to <strong className="text-[#0F172A]">{formData.email || "your email"}</strong>. Nothing opened? Email us directly at{" "}
                      <a href="mailto:hello@eidoncore.com" className="font-semibold text-[#3F72AF] hover:underline">hello@eidoncore.com</a>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setFormSubmitted(false)}
                      className="mt-8 px-5 py-2.5 bg-white border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] rounded-full hover:border-[#3F72AF] shadow-2xs transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div>
                      <h2 className="text-xl font-bold text-[#0F172A] tracking-tight">
                        Send us a message
                      </h2>
                      <p className="mt-1 text-xs text-[#64748B]">
                        Fill out the details below and we&apos;ll get back to you promptly.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-name" className="text-xs font-semibold text-[#334155]">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          autoComplete="name"
                          type="text"
                          required
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="px-3.5 py-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[13px] sm:text-sm text-[#0F172A] placeholder-[#64748B] focus:border-[#3F72AF] focus:ring-2 focus:ring-[#3F72AF]/20 outline-none transition-all shadow-2xs"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-email" className="text-xs font-semibold text-[#334155]">
                          Work Email *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          autoComplete="email"
                          type="email"
                          required
                          placeholder="you@agency.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="px-3.5 py-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[13px] sm:text-sm text-[#0F172A] placeholder-[#64748B] focus:border-[#3F72AF] focus:ring-2 focus:ring-[#3F72AF]/20 outline-none transition-all shadow-2xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-company" className="text-xs font-semibold text-[#334155]">
                          Agency / Company Name
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          autoComplete="organization"
                          type="text"
                          placeholder="Your agency"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="px-3.5 py-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[13px] sm:text-sm text-[#0F172A] placeholder-[#64748B] focus:border-[#3F72AF] focus:ring-2 focus:ring-[#3F72AF]/20 outline-none transition-all shadow-2xs"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-subject" className="text-xs font-semibold text-[#334155]">
                          Inquiry Subject *
                        </label>
                        <select
                          id="contact-subject"
                          name="subject"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="px-3.5 py-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[13px] sm:text-sm text-[#0F172A] focus:border-[#3F72AF] focus:ring-2 focus:ring-[#3F72AF]/20 outline-none transition-all shadow-2xs cursor-pointer"
                        >
                          <option value="demo">Request a Live Demo</option>
                          <option value="sales">Sales & Pricing Inquiry</option>
                          <option value="enterprise">Enterprise Custom Plan</option>
                          <option value="support">Technical Support</option>
                          <option value="partnership">Agency Partnership</option>
                          <option value="other">Other Inquiry</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-message" className="text-xs font-semibold text-[#334155]">
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        placeholder="Tell us about your agency size, tools you want to replace, or any specific questions..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="px-3.5 py-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[13px] sm:text-sm text-[#0F172A] placeholder-[#64748B] focus:border-[#3F72AF] focus:ring-2 focus:ring-[#3F72AF]/20 outline-none transition-all shadow-2xs resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="mt-2 w-full py-3 bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold text-xs sm:text-sm rounded-xl transition-all duration-200 shadow-xs hover:shadow-md flex items-center justify-center gap-2 group cursor-pointer"
                    >
                      <span>Send Inquiry</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                )}
              </div>

              {/* Right Column: Channels & Details */}
              <div className="lg:col-span-5 flex flex-col gap-8">
                
                {/* Direct Channels */}
                <div>
                  <h2 className="text-base font-bold text-[#0F172A] tracking-tight mb-4">
                    Direct Channels
                  </h2>
                  <div className="flex flex-col gap-3.5">
                    <div className="p-4 bg-white border border-[#E2E8F0] rounded-2xl flex items-start gap-3.5 shadow-2xs">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#3F72AF] flex items-center justify-center shrink-0">
                        <Mail size={18} />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-[#0F172A]">Email Us Directly</h3>
                        <a
                          href="mailto:hello@eidoncore.com"
                          className="text-xs font-mono text-[#3F72AF] hover:underline"
                        >
                          hello@eidoncore.com
                        </a>
                      </div>
                    </div>

                    <div className="p-4 bg-white border border-[#E2E8F0] rounded-2xl flex items-start gap-3.5 shadow-2xs">
                      <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <MessageCircle size={18} />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-[#0F172A]">Live Support Hours</h3>
                        <p className="text-xs text-[#64748B]">
                          Mon – Fri, 9am – 6pm EST (Average response &lt; 4 hours)
                        </p>
                      </div>
                    </div>

                    <div className="p-4 bg-white border border-[#E2E8F0] rounded-2xl flex items-start gap-3.5 shadow-2xs">
                      <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                        <Globe size={18} />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-[#0F172A]">Headquarters</h3>
                        <p className="text-xs text-[#64748B]">
                          Remote-first engineering team serving agencies globally.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Navigation Links */}
                <div>
                  <h2 className="text-base font-bold text-[#0F172A] tracking-tight mb-4">
                    Quick Resources
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Link
                      href="/features/"
                      className="p-3.5 bg-white border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A] hover:border-[#3F72AF]/40 hover:text-[#3F72AF] transition-colors flex items-center justify-between shadow-2xs"
                    >
                      <span>21 Modules</span>
                      <ArrowRight size={13} />
                    </Link>
                    <Link
                      href="/pricing/"
                      className="p-3.5 bg-white border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A] hover:border-[#3F72AF]/40 hover:text-[#3F72AF] transition-colors flex items-center justify-between shadow-2xs"
                    >
                      <span>Plans & Pricing</span>
                      <ArrowRight size={13} />
                    </Link>
                    <Link
                      href="/compare/"
                      className="p-3.5 bg-white border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A] hover:border-[#3F72AF]/40 hover:text-[#3F72AF] transition-colors flex items-center justify-between shadow-2xs"
                    >
                      <span>Compare Tools</span>
                      <ArrowRight size={13} />
                    </Link>
                    <Link
                      href="/security/"
                      className="p-3.5 bg-white border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A] hover:border-[#3F72AF]/40 hover:text-[#3F72AF] transition-colors flex items-center justify-between shadow-2xs"
                    >
                      <span>Security Whitepaper</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Unified FAQ Section */}
        <FAQSection />

        {/* Testimonials */}
        <Testimonials />

        {/* Global CTA */}
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
