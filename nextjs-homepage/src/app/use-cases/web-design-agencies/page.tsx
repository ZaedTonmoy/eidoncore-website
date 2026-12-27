"use client";

import React from "react";
import AgencyResearch, { SourceLink } from "@/components/AgencyResearch";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export default function WebDesignAgenciesPage() {
  return (
    <UseCasePageTemplate
      slug="use-cases/web-design-agencies"
      eyebrow="Web Design & WordPress Agencies"
      title="From Discovery Intake to Staging Sign-Off & Maintenance Retainers"
      description="Manage WordPress, Webflow, and custom web builds with structured client onboarding forms, milestone invoicing, revision tracking, and care-plan retainers."
      takeaways={[
        "Capture site goals, domain access, and brand assets upfront with conditional intake forms.",
        "Bill 50/50 or 3-stage build milestones automatically as wireframe, staging, and launch phases complete.",
        "Track post-launch WordPress/site care plans with SLA support tickets and recurring monthly billing.",
        "A 10-person web design agency pays $79 a month on EidonCore Pro, which covers up to 15 team members, 50 clients and 100 active projects."
]}
      cardsHeading="Built for Discovery, Staging QA & Care-Plan Retainers"
      cardsSubheading="Standardize website builds from intake form to post-launch WordPress maintenance."
      cards={[
        {
                "title": "Onboarding & Content Intake",
                "description": "Collect logos, copy, hosting credentials, and sitemap preferences automatically before kickoff."
        },
        {
                "title": "Milestone Release Billing",
                "description": "Link discovery, design, development, and launch milestones directly to Stripe Connect invoices."
        },
        {
                "title": "Staging QA & Support Tickets",
                "description": "Turn post-launch client change requests into tracked SLA support tickets instead of ad-hoc emails."
        },
        {
                "title": "Recurring Care Plans",
                "description": "Sell monthly WordPress maintenance, security updates, and hosting retainers with automated billing."
        }
]}
      dateModified="2026-12-28"
      customSection={
        <AgencyResearch
          heading="Why Care Plans Matter for Web Design Agencies"
          paragraphs={[
            <>
              <SourceLink label="The Admin Bar surveyed 622 WordPress agency owners and freelancers" href="https://theadminbar.com/2026-survey/" /> in March 2026. 58.3% of those with no recurring revenue said they are rarely or never profitable. Where at least a quarter of revenue recurs, that falls below 10%.
            </>,
            <>
              Recurring revenue there means care plans, hosting and retainers. The same survey found that agencies charging $5,000 to $9,999 per project are consistently profitable 56.8% of the time, against 30% at $1,000 to $2,499.
            </>,
            <>
              WordPress runs <SourceLink label="37.6% of all websites, according to W3Techs" href="https://w3techs.com/technologies/details/cm-wordpress" />, and those sites need updates, backups and small fixes after launch. EidonCore Pro can bill 20 care plans automatically and keep up to 500 open support tickets for $79 a month.
            </>,
          ]}
          chart={{
            title: "Agencies that are rarely or never profitable, by share of recurring revenue",
            bars: [
              { label: "No recurring", value: 58.3 },
              { label: "1 to 24%", value: 16.7 },
              { label: "25 to 49%", value: 9.7 },
              { label: "50 to 74%", value: 4.5 },
              { label: "75% or more", value: 6.2 },
            ],
            note: "617 WordPress agency owners and freelancers, March 2026.",
            source: { label: "The Admin Bar, State of the WordPress Agency 2026", href: "https://theadminbar.com/2026-survey/" },
          }}
          cost={{
            heading: "What Software Costs a 10-Person Web Design Agency",
            text: "Ten people cost $79 a month on EidonCore Pro, because the price covers up to 15 team members. Tools that charge per user cost more with every hire. SuiteDash Thrive and Plutio Pro have flat prices too, at $49 a month, so compare what each one does as well as the price.",
            rows: [
              { name: "EidonCore Pro", price: "$79", note: "One price for up to 15 team members" },
              { name: "AgencyHandy, 10-user plan", price: "$99", note: "One price for up to 10 users" },
              { name: "ClickUp Core", price: "$120", note: "$12 per user" },
              { name: "HoneyBook Premium", price: "$129", note: "One price for unlimited team members" },
              { name: "Bonsai Essentials", price: "$250", note: "$25 per user" },
            ],
            sources: [
              { label: "Bonsai pricing", href: "https://www.hellobonsai.com/pricing" },
              { label: "AgencyHandy pricing", href: "https://www.agencyhandy.com/pricing/" },
              { label: "HoneyBook pricing", href: "https://www.honeybook.com/pricing" },
              { label: "ClickUp pricing", href: "https://clickup.com/pricing" },
              { label: "SuiteDash pricing", href: "https://suitedash.com/pricing/" },
              { label: "Plutio pricing", href: "https://www.plutio.com/pricing" },
            ],
          }}
        />
      }
      relatedModules={[
        {
                "label": "Intake Forms",
                "href": "/intake-forms/",
                "description": "Capture client onboarding details and assets before kickoff."
        },
        {
                "label": "Support Tickets",
                "href": "/tickets/",
                "description": "Manage post-launch client requests with SLA response tracking."
        },
        {
                "label": "Invoicing",
                "href": "/invoicing/",
                "description": "Automate recurring retainers, milestone billing, and Stripe Connect payouts."
        },
        {
                "label": "Projects",
                "href": "/projects/",
                "description": "Track project milestones, live budget burndowns, and delivery timelines."
        }
]}
    />
  );
}
