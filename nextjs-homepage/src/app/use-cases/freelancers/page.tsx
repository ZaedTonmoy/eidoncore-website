import React from "react";
import AgencyResearch, { SourceLink } from "@/components/AgencyResearch";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export default function FreelancersPage() {
  return (
    <UseCasePageTemplate
      slug="freelancers"
      eyebrow="Freelancers & Solopreneurs"
      title="One Platform To Run Your Entire Business"
      description="Stop juggling 5 different tools. EidonCore gives freelancers and solopreneurs project management, invoicing, CRM, a client portal, and reporting, all in one workspace."
      takeaways={[
        "EidonCore's Free plan costs $0 and covers 2 team members, 5 active projects, 3 clients and 10 client portal users, with no end date.",
        "A branded client portal lets solo operators look like an established studio with centralized files and approvals.",
        "Automated invoice reminders, recurring invoices, and revenue insights save hours of weekly admin.",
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
      dateModified="2026-12-28"
      customSection={
        <AgencyResearch
          heading="What the Numbers Say About Working Alone"
          paragraphs={[
            <>
              <SourceLink label="The Admin Bar surveyed 622 WordPress agency owners and freelancers" href="https://theadminbar.com/2026-survey/" /> in March 2026. The median business has 1 person in it.
            </>,
            <>
              Depending on a few clients goes with lower profit. 51% of those who earn less than a quarter of their revenue from their top 3 clients are consistently profitable. Where the top 3 clients bring in 75% or more, 29.4% are.
            </>,
            <>
              Waiting for referrals does too. 53.8% of those who actively look for new clients are consistently profitable, against 33.1% of those who rely on word of mouth. A CRM helps with both, because you can see every lead and client in one list.
            </>,
          ]}
          chart={{
            title: "Consistently profitable, by share of revenue from the top 3 clients",
            bars: [
              { label: "Less than 25%", value: 51 },
              { label: "25 to 49%", value: 41.6 },
              { label: "50 to 74%", value: 33.9 },
              { label: "75% or more", value: 29.4 },
            ],
            note: "613 WordPress agency owners and freelancers, March 2026.",
            source: { label: "The Admin Bar, State of the WordPress Agency 2026", href: "https://theadminbar.com/2026-survey/" },
          }}
          cost={{
            heading: "What Software Costs One Freelancer",
            text: "EidonCore Free costs $0 and includes invoices, payment reminders, time tracking and a client portal. Proposals and recurring invoices start on Pro at $79 a month, which is more than the one-person plans below. Pro makes sense once other people join you, because the same price covers 15.",
            priceLabel: "1 person, per month",
            rows: [
              { name: "EidonCore Free", price: "$0", note: "2 team members, 5 active projects, 3 clients" },
              { name: "Moxie Starter", price: "$12", note: "14-day trial, no free plan" },
              { name: "Bonsai Basic", price: "$15", note: "Per user, 7-day trial, no free plan" },
              { name: "Plutio Core", price: "$19", note: "For one person, 7-day trial, no free plan" },
              { name: "SuiteDash Start", price: "$19", note: "30-day trial" },
              { name: "HoneyBook Starter", price: "$36", note: "$30 a month billed yearly" },
            ],
            sources: [
              { label: "Moxie pricing", href: "https://www.withmoxie.com/pricing" },
              { label: "Bonsai pricing", href: "https://www.hellobonsai.com/pricing" },
              { label: "Plutio pricing", href: "https://www.plutio.com/pricing" },
              { label: "SuiteDash pricing", href: "https://suitedash.com/pricing/" },
              { label: "HoneyBook pricing", href: "https://www.honeybook.com/pricing" },
            ],
          }}
        />
      }
      relatedModules={[
        { label: "Invoicing", href: "/invoicing/", description: "Send branded invoices and get paid via Stripe." },
        { label: "CRM", href: "/crm/", description: "Track leads, active clients, and follow-ups." },
        { label: "Pricing", href: "/pricing/", description: "Compare the Free, Pro, and Enterprise plans." },
      ]}
    />
  );
}
