import React from "react";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export default function FreelancersPage() {
  return (
    <UseCasePageTemplate
      slug="freelancers"
      eyebrow="Freelancers & Solopreneurs"
      title="One Platform To Run Your Entire Business"
      description="Stop juggling 5 different tools. EidonCore gives freelancers and solopreneurs project management, invoicing, CRM, a client portal, and reporting, all in one workspace."
      takeaways={[
        "Freelancers can start on EidonCore's permanent Free plan and scale into a full agency workspace without migrating tools.",
        "A branded client portal lets solo operators look like an established studio with centralized files and approvals.",
        "Automated invoice reminders, recurring tasks, and revenue insights save hours of weekly admin.",
      ]}
      cardsHeading="Everything a Solo Operator Needs"
      cardsSubheading="Look professional to every client while keeping your admin overhead close to zero."
      cards={[
        {
          title: "Permanent Free Tier",
          description: "Start free with core project, client, and invoicing tools, and upgrade only when your roster grows.",
        },
        {
          title: "Branded Client Portal",
          description: "Give clients a clean self-serve portal for deliverables, files, and invoice payments.",
        },
        {
          title: "One-Click Invoicing",
          description: "Generate professional invoices from tracked time or milestones and accept Stripe payments.",
        },
        {
          title: "Automated Follow-Ups",
          description: "Auto-send invoice reminders and notify clients whenever new deliverables are ready.",
        },
        {
          title: "Revenue Insights",
          description: "See monthly revenue, top clients, and project profitability at a glance.",
        },
        {
          title: "Works Everywhere",
          description: "Manage tasks, timers, and client messages from desktop, tablet, or mobile.",
        },
      ]}
      relatedModules={[
        { label: "Invoicing", href: "/invoicing/", description: "Send branded invoices and get paid via Stripe." },
        { label: "CRM", href: "/crm/", description: "Track leads, active clients, and follow-ups." },
        { label: "Pricing", href: "/pricing/", description: "Compare the Free, Pro, and Enterprise plans." },
      ]}
    />
  );
}
