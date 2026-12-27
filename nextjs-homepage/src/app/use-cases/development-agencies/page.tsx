import React from "react";
import AgencyResearch, { SourceLink } from "@/components/AgencyResearch";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export default function DevelopmentAgenciesPage() {
  return (
    <UseCasePageTemplate
      slug="development-agencies"
      eyebrow="Development Agencies"
      title="Ship Code And Get Paid on Time"
      description="EidonCore gives development agencies sprint-ready project management, integrated time tracking, and automated billing, so your team can focus on building, not admin."
      takeaways={[
        "Engineering teams run sprint boards, subtasks, and built-in timers tied directly to client project budgets.",
        "Revenue and utilization analytics show profitability per project, per client, and per developer.",
        "Tenant-isolated workspaces, AES-256 encryption, and role-based permissions protect client data.",
        "A 10-person development agency pays $79 a month on EidonCore Pro, which covers up to 15 team members and 100 active projects.",
      ]}
      cardsHeading="Built for Engineering & Dev Shops"
      cardsSubheading="Connect sprint delivery, time logs, and client billing in one structured workspace."
      cards={[
        {
          title: "Sprint & Task Boards",
          description: "Run Kanban sprint boards with subtasks, priorities, and integrated stopwatch timers.",
        },
        {
          title: "Sprint Automations",
          description: "Auto-create tasks from templates when a sprint starts and trigger Slack alerts when blockers arise.",
        },
        {
          title: "Revenue Analytics",
          description: "Track revenue and margin per project, client, and developer to catch budget burn early.",
        },
        {
          title: "Role-Based Security",
          description: "Protect client workspaces with encrypted storage, tenant isolation, 2FA, and audit trails.",
        },
        {
          title: "MCP AI Workspace",
          description: "Connect Claude, Cursor, or Windsurf to query sprint tasks and project status via OAuth 2.1.",
        },
        {
          title: "Timesheet Invoicing",
          description: "Convert logged billable hours directly into itemized client invoices with Stripe payment links.",
        },
      ]}
      dateModified="2026-12-28"
      customSection={
        <AgencyResearch
          heading="Why Budgets and Timelines Need Watching"
          paragraphs={[
            <>
              <SourceLink label="BCG surveyed C-suite executives across 25 industries" href="https://www.bcg.com/publications/2024/software-projects-dont-have-to-be-late-costly-and-irrelevant" /> and published the results in April 2024. Nearly half said that more than 30% of their technology development projects run late or over budget.
            </>,
            <>
              How you charge matters as well. In The Admin Bar&apos;s March 2026 survey of WordPress agencies and freelancers, 51.2% of those on retainers were consistently profitable, against 39.8% of those billing by the hour and 36.4% on fixed prices.
            </>,
            <>
              EidonCore sends a budget alert when a project reaches 80% of its budget and again at 100%. Time tracking is on every plan, and Pro can bill 20 retainers automatically each month.
            </>,
          ]}
          chart={{
            title: "Consistently profitable, by how the agency charges",
            bars: [
              { label: "Retainer", value: 51.2 },
              { label: "Value-based", value: 46.2 },
              { label: "Productized", value: 44.4 },
              { label: "Hourly", value: 39.8 },
              { label: "Fixed price", value: 36.4 },
            ],
            note: "613 WordPress agency owners and freelancers, March 2026.",
            source: { label: "The Admin Bar, State of the WordPress Agency 2026", href: "https://theadminbar.com/2026-survey/" },
          }}
          cost={{
            heading: "What Software Costs a 10-Person Development Agency",
            text: "Ten people cost $79 a month on EidonCore Pro, because the price covers up to 15 team members. Per-user tools cost $120 to $300 a month for the same ten people. Nifty has a flat price too, at $99 a month for up to 10 members.",
            rows: [
              { name: "EidonCore Pro", price: "$79", note: "One price for up to 15 team members" },
              { name: "Nifty, 10-member plan", price: "$99", note: "One price for up to 10 members" },
              { name: "ClickUp Core", price: "$120", note: "$12 per user" },
              { name: "Productive Professional", price: "$290", note: "$29 per user, 3-seat minimum" },
              { name: "Teamwork.com Accelerate", price: "$300", note: "$29.99 per user, 5-seat minimum" },
            ],
            sources: [
              { label: "Nifty pricing", href: "https://niftypm.com/pricing/" },
              { label: "ClickUp pricing", href: "https://clickup.com/pricing" },
              { label: "Productive pricing", href: "https://productive.io/pricing/" },
              { label: "Teamwork.com pricing", href: "https://www.teamwork.com/pricing/" },
            ],
          }}
        />
      }
      relatedModules={[
        { label: "Tasks & Kanban", href: "/tasks/", description: "Manage sprints, subtasks, and billable timers." },
        { label: "Reports & Analytics", href: "/reports/", description: "Track project margin and developer utilization." },
        { label: "AI Workspace", href: "/ai-workspace/", description: "Connect Cursor and Claude via MCP." },
      ]}
    />
  );
}
