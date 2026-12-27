import React from "react";
import AgencyResearch, { SourceLink } from "@/components/AgencyResearch";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export default function MarketingAgenciesPage() {
  return (
    <UseCasePageTemplate
      slug="marketing-agencies"
      eyebrow="Marketing Agencies"
      title="Run Your Marketing Agency Without the Chaos"
      description="From campaign kickoff to client reporting, EidonCore gives marketing teams a single source of truth for every project, retainer, and deliverable."
      takeaways={[
        "Marketing teams manage campaign tasks in Kanban or list views alongside client retainers and deliverables.",
        "Clients review approvals, files, and campaign status inside a branded white-label portal instead of scattered email threads.",
        "Automated task assignments, deadline reminders, and recurring retainer invoices keep monthly delivery on schedule.",
        "EidonCore Pro costs $79 a month for up to 15 team members, 50 clients and 100 active projects.",
      ]}
      cardsHeading="Built for Marketing Workflows"
      cardsSubheading="Everything your account managers, strategists, and creatives need to deliver campaigns on time."
      cards={[
        {
          title: "Kanban & List Views",
          description: "Manage tasks with drag-and-drop Kanban boards for creative workflows or list views for content calendars.",
        },
        {
          title: "CRM for Clients",
          description: "Track every client relationship from initial pitch to long-term retainer with health scoring and activity timelines.",
        },
        {
          title: "Campaign Automations",
          description: "Auto-assign tasks when a project starts, send deadline alerts, or trigger invoices on milestone completion.",
        },
        {
          title: "Smart Notifications",
          description: "Get alerted when a client views a proposal, pays an invoice, or replies to a ticket.",
        },
        {
          title: "Retainer Billing",
          description: "Schedule recurring monthly invoices with Stripe Connect and automated payment reminders.",
        },
        {
          title: "Client Approvals",
          description: "Share campaign assets in a white-label portal so clients approve deliverables in one click.",
        },
      ]}
      dateModified="2026-12-28"
      customSection={
        <AgencyResearch
          heading="How Marketing Agencies Work With Clients in 2026"
          paragraphs={[
            <>
              <SourceLink label="85% of agencies prefer to work on a retainer" href="https://sparktoro.com/blog/where-agency-revenue-is-heading-fewer-big-retainers-more-mid-market-retainers-and-longer-engagements/" />, up from 81% in 2024, according to the State of Digital Agencies survey published by SparkToro in January 2026. Nearly half (49%) have an average retainer of $1,000 to $5,000 a month.
            </>,
            <>
              <SourceLink label="AgencyAnalytics surveyed 494 agency professionals" href="https://agencyanalytics.com/agency-benchmarks-2026" /> between February and April 2026. 62% said their average client stays two years or more, and 80% said strong relationships are the main reason clients stay.
            </>,
            <>
              Long retainers mean the same invoice every month and many small approvals. EidonCore Pro sends 20 recurring invoices, gives unlimited client users their own portal, and covers 15 team members for $79 a month.
            </>,
          ]}
          chart={{
            title: "How long the average client stays with a marketing agency",
            bars: [
              { label: "More than 5 years", value: 19 },
              { label: "2 to 5 years", value: 43 },
              { label: "1 to 2 years", value: 24 },
              { label: "6 to 12 months", value: 12 },
              { label: "Under 6 months", value: 2 },
            ],
            note: "494 agency professionals, February to April 2026.",
            source: { label: "AgencyAnalytics, 2026 Marketing Agency Benchmarks", href: "https://agencyanalytics.com/agency-benchmarks-2026" },
          }}
          cost={{
            heading: "What Software Costs a 10-Person Marketing Agency",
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
        { label: "White-Label Portal", href: "/portal/", description: "Give every client a branded home for approvals and reports." },
        { label: "Agency CRM", href: "/crm/", description: "Track deals, retainers, and client health scores." },
        { label: "Automations", href: "/automations/", description: "Eliminate manual handoffs between campaigns and billing." },
      ]}
    />
  );
}
