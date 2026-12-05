import React from "react";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export default function MarketingAgenciesPage() {
  return (
    <UseCasePageTemplate
      slug="marketing-agencies"
      eyebrow="Marketing Agencies"
      title="Run Your Marketing Agency Without the Chaos"
      description="From campaign kickoff to client reporting, Eidoncore gives marketing teams a single source of truth for every project, retainer, and deliverable."
      takeaways={[
        "Marketing teams manage campaign tasks in Kanban or list views alongside client retainers and deliverables.",
        "Clients review approvals, files, and campaign status inside a branded white-label portal instead of scattered email threads.",
        "Automated task assignments, deadline reminders, and recurring retainer invoices keep monthly delivery on schedule.",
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
      relatedModules={[
        { label: "White-Label Portal", href: "/portal/", description: "Give every client a branded home for approvals and reports." },
        { label: "Agency CRM", href: "/crm/", description: "Track deals, retainers, and client health scores." },
        { label: "Automations", href: "/automations/", description: "Eliminate manual handoffs between campaigns and billing." },
      ]}
    />
  );
}
