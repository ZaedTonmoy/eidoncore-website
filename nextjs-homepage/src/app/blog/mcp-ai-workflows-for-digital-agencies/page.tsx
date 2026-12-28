import BlogArticleTemplate from "@/components/BlogArticleTemplate";

export default function McpAiWorkflowsPage() {
  return (
    <BlogArticleTemplate
      slug="mcp-ai-workflows-for-digital-agencies"
      title="How Agencies Use MCP AI Workflows to Automate Operations"
      description="Learn how the Model Context Protocol (MCP) connects AI assistants like Claude and Cursor directly to agency projects, tasks, CRM records, and tickets with role-based permissions."
      tag="AI Workspace"
      readTime="5 min read"
      displayDate="Nov 2026"
      isoDate="2026-11-24"
      keyTakeaway="Model Context Protocol (MCP) lets AI assistants like Claude, Cursor, and Windsurf interact securely with live agency data, inspecting project status, breaking down tasks, summarizing tickets, and drafting proposals under strict role-based permissions."
      sections={[
        {
          heading: "Why Generic AI Chatbots Fall Short for Agency Operations",
          paragraphs: [
            "Copying and pasting project notes into a standalone AI chat window is slow and error-prone. Without direct context on your active projects, client timelines, and team workload, generic AI prompts only produce generic advice.",
            "Agencies need AI that can safely read real operational context and execute structured actions inside their workspace without bypassing permission boundaries.",
          ],
        },
        {
          heading: "How do agencies use MCP with Claude?",
          paragraphs: [
            "Agencies connect Claude Desktop, Cursor, or Windsurf to EidonCore's OAuth 2.1 MCP server so the assistant can read live workspace data and execute structured actions safely. In practice, teams use MCP with Claude to break down client scopes into tasks, summarize open support tickets before status calls, and draft proposals from their service catalog.",
            "Model Context Protocol (MCP) is an open standard that lets AI tools call structured tools exposed by your software platform. EidonCore's AI Workspace includes a native MCP server with 276+ tool calls spanning projects, tasks, CRM, invoicing, proposals, and support tickets.",
          ],
          bullets: [
            "Project & Task Orchestration: Inspect active milestones, check overdue tasks, and generate structured task breakdowns from client scopes.",
            "Ticket & Client Summarization: Summarize open support threads and recent client activity before weekly status calls.",
            "Proposal & Operations Assistance: Draft proposals and scope items grounded in your agency's service catalog.",
            "Role-Based Token Security: Every MCP connection respects workspace roles and tenant isolation so assistants cannot exceed assigned permissions.",
          ],
        },
        {
          heading: "Combining Deterministic Automations with AI Agents",
          paragraphs: [
            "AI works best alongside deterministic trigger-and-action rules. Use EidonCore Automations for predictable workflows, like spinning up a project when a proposal is signed or an invoice is paid, and use the MCP AI Workspace for reasoning, summarization, and planning.",
          ],
        },
      ]}
      relatedLinks={[
        {
          label: "AI Workspace & MCP",
          href: "/ai-workspace/",
          description: "Explore EidonCore's native MCP server and supported AI assistants.",
        },
        {
          label: "Workflow Automations",
          href: "/automations/",
          description: "Build trigger-and-action rules across invoices, projects, and tickets.",
        },
        {
          label: "Developer API & Docs",
          href: "/developers/",
          description: "Review MCP connector details, live integrations, and the developer roadmap.",
        },
        {
          label: "Security & Tenant Isolation",
          href: "/security/",
          description: "Learn how AES-256 encryption and row-level isolation protect agency data.",
        },
        {
          label: "For Development Agencies",
          href: "/use-cases/development-agencies/",
          description: "Connect engineering workflows, tickets, and MCP AI assistants in one workspace.",
        },
      ]}
      faqs={[
        {
          q: "Which AI tools work with EidonCore's AI Workspace?",
          a: "EidonCore's MCP server connects with MCP-compatible assistants including Claude, Cursor, Windsurf, and custom agentic workflows.",
        },
        {
          q: "Are AI actions restricted by team permissions?",
          a: "Yes. MCP connections inherit role-based access controls and multi-tenant isolation so AI assistants only access authorized workspace data.",
        },
      ]}
    />
  );
}
