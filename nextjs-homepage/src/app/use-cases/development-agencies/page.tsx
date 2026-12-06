import React from "react";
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
      relatedModules={[
        { label: "Tasks & Kanban", href: "/tasks/", description: "Manage sprints, subtasks, and billable timers." },
        { label: "Reports & Analytics", href: "/reports/", description: "Track project margin and developer utilization." },
        { label: "AI Workspace", href: "/ai-workspace/", description: "Connect Cursor and Claude via MCP." },
      ]}
    />
  );
}
