/**
 * What each module includes on each plan. Every figure comes from the public
 * help docs (Settings > Plan & Billing, AI Connector, Tickets, Automations,
 * Messaging, Team and Files). Update both together when a plan changes.
 */
export interface PlanFact {
  label: string;
  free: string;
  pro: string;
  enterprise: string;
}

export interface ModulePlanFacts {
  intro: string;
  rows: PlanFact[];
}

const TEAM: PlanFact = { label: "Team members", free: "2", pro: "15", enterprise: "Unlimited" };
const PRICE: PlanFact = { label: "Price per month", free: "$0", pro: "$79", enterprise: "$199" };
const NO = "Not included";
const YES = "Included";

export const MODULE_PLAN_FACTS: Record<string, ModulePlanFacts> = {
  "ai workspace": {
    intro:
      "The AI Connector is part of Pro and Enterprise. On Pro, assistants such as Claude and Cursor can read every module and change tasks. On Enterprise they can change every module. The built-in Copilot is on every plan, with 50 runs a month on Free.",
    rows: [
      PRICE,
      { label: "What AI assistants can read", free: NO, pro: "Every module", enterprise: "Every module" },
      { label: "What AI assistants can change", free: NO, pro: "Tasks", enterprise: "Every module" },
      { label: "AI Connector calls a month", free: NO, pro: "5,000", enterprise: "100,000" },
      { label: "Copilot runs a month", free: "50", pro: "2,000", enterprise: "5,000" },
    ],
  },
  projects: {
    intro:
      "Projects, budgets and time tracking are on every plan. Free covers 5 active projects, Pro covers 100 for $79 a month, and Enterprise has no limit. Project templates start on Pro, with 10 templates.",
    rows: [
      PRICE,
      { label: "Active projects", free: "5", pro: "100", enterprise: "Unlimited" },
      { label: "Task lists per project", free: "3", pro: "10", enterprise: "Unlimited" },
      { label: "Project templates", free: NO, pro: "10", enterprise: "Unlimited" },
      TEAM,
    ],
  },
  tasks: {
    intro:
      "Tasks, Kanban boards and time tracking are on every plan. A project can hold 3 task lists on Free, 10 on Pro and any number on Enterprise. Files up to 25 MB can be attached on Pro, and up to 50 MB on Enterprise.",
    rows: [
      PRICE,
      { label: "Task lists per project", free: "3", pro: "10", enterprise: "Unlimited" },
      { label: "Largest attachment", free: "5 MB", pro: "25 MB", enterprise: "50 MB" },
      { label: "Active projects", free: "5", pro: "100", enterprise: "Unlimited" },
      TEAM,
    ],
  },
  "crm & clients": {
    intro:
      "Every active client gets a health score from 0 to 100, updated daily. Free covers 3 client organizations and Pro covers 50. The pipeline board, forecasts, follow-ups and call logs are part of Pro and Enterprise.",
    rows: [
      PRICE,
      { label: "Client organizations", free: "3", pro: "50", enterprise: "Unlimited" },
      { label: "Contacts, notes and custom fields", free: YES, pro: YES, enterprise: YES },
      { label: "Pipeline board and forecast", free: NO, pro: YES, enterprise: YES },
      { label: "Follow-ups, call and email logs", free: NO, pro: YES, enterprise: YES },
      { label: "Client portal users", free: "10", pro: "Unlimited", enterprise: "Unlimited" },
    ],
  },
  invoicing: {
    intro:
      "Invoices, payment reminders, late fees and QuickBooks Online or Xero sync are on every plan, including Free. Recurring invoices start on Pro, with 20 active schedules, and are unlimited on Enterprise.",
    rows: [
      PRICE,
      { label: "Invoices, reminders and late fees", free: YES, pro: YES, enterprise: YES },
      { label: "QuickBooks Online or Xero sync", free: YES, pro: YES, enterprise: YES },
      { label: "Recurring invoices", free: NO, pro: "20", enterprise: "Unlimited" },
      { label: "Credit notes and refunds", free: NO, pro: YES, enterprise: YES },
    ],
  },
  "offerings & services": {
    intro:
      "You can publish 3 services on Free, 30 on Pro and any number on Enterprise. The public store, cart and checkout are part of Pro and Enterprise.",
    rows: [
      PRICE,
      { label: "Services", free: "3", pro: "30", enterprise: "Unlimited" },
      { label: "Digital products", free: "100", pro: "1,000", enterprise: "Unlimited" },
      { label: "Store, cart and checkout", free: NO, pro: YES, enterprise: YES },
      { label: "Buy buttons for your own website", free: NO, pro: YES, enterprise: YES },
    ],
  },
  proposals: {
    intro:
      "Proposals with e-signatures are part of Pro at $79 a month and Enterprise at $199 a month. On both plans, a proposal can pull in services from your catalog, and an automation can start when a client accepts, declines or lets it expire.",
    rows: [
      PRICE,
      { label: "Proposals with e-signatures", free: NO, pro: YES, enterprise: YES },
      { label: "Services to add from your catalog", free: NO, pro: "30", enterprise: "Unlimited" },
      { label: "Active automations", free: NO, pro: "20", enterprise: "Unlimited" },
      TEAM,
    ],
  },
  "client portal": {
    intro:
      "Every plan has a client portal. Free includes 10 client users, and Pro and Enterprise include unlimited client users at no extra cost. Your own domain and full white-labeling are part of Enterprise at $199 a month.",
    rows: [
      PRICE,
      { label: "Client portal users", free: "10", pro: "Unlimited", enterprise: "Unlimited" },
      { label: "Client organizations", free: "3", pro: "50", enterprise: "Unlimited" },
      { label: "Custom domains", free: NO, pro: NO, enterprise: "3" },
      { label: "Your brand only, no \"Powered by\"", free: NO, pro: NO, enterprise: YES },
    ],
  },
  automations: {
    intro:
      "Pro includes 20 workflows and 10,000 runs a month. Enterprise includes unlimited workflows and 100,000 runs a month. Workflows can start from tasks, projects, invoices, clients, tickets, proposals, emails and chat.",
    rows: [
      PRICE,
      { label: "Active workflows", free: NO, pro: "20", enterprise: "Unlimited" },
      { label: "Workflow runs a month", free: NO, pro: "10,000", enterprise: "100,000" },
      { label: "Emails sent a month", free: "300", pro: "5,000", enterprise: "50,000" },
    ],
  },
  "messaging & chat": {
    intro:
      "Team and client chat is on every plan. Free includes 10 channels and 900,000 messages a month, and Pro includes 50 channels and unlimited messages. EidonCore never trims your conversation history.",
    rows: [
      PRICE,
      { label: "Chat channels", free: "10", pro: "50", enterprise: "Unlimited" },
      { label: "Chat messages a month", free: "900,000", pro: "Unlimited", enterprise: "Unlimited" },
      { label: "Largest file", free: "5 MB", pro: "25 MB", enterprise: "50 MB" },
      { label: "Chat by email", free: NO, pro: YES, enterprise: YES },
    ],
  },
  "reports & intelligence": {
    intro:
      "The Overview and Support reports are on every plan. The other agency reports, client reports, forecasts and profitability are part of Pro and Enterprise.",
    rows: [
      PRICE,
      { label: "Overview and Support reports", free: YES, pro: YES, enterprise: YES },
      { label: "Revenue trend and cash flow", free: YES, pro: YES, enterprise: YES },
      { label: "Profitability, forecasts and pipeline value", free: NO, pro: YES, enterprise: YES },
      { label: "Client summary reports", free: NO, pro: YES, enterprise: YES },
    ],
  },
  notifications: {
    intro:
      "Posting to one Slack channel is included on every plan. Sending different alerts to different channels and Slack digests start on Pro. Budget alerts go out when a project reaches 80% and 100% of its budget.",
    rows: [
      PRICE,
      { label: "One Slack channel", free: YES, pro: YES, enterprise: YES },
      { label: "Several Slack channels and digests", free: NO, pro: YES, enterprise: YES },
      { label: "Branded email notifications", free: NO, pro: YES, enterprise: YES },
      { label: "Emails sent a month", free: "300", pro: "5,000", enterprise: "50,000" },
    ],
  },
  "security & compliance": {
    intro:
      "Every connection uses HTTPS, including custom domains, and two-factor sign-in is available to everyone. The audit log starts on Pro. Workspace-wide security policies, such as requiring two-factor sign-in, are part of Enterprise.",
    rows: [
      PRICE,
      { label: "Two-factor sign-in", free: YES, pro: YES, enterprise: YES },
      { label: "Audit log", free: NO, pro: YES, enterprise: YES },
      { label: "Custom roles", free: NO, pro: "5", enterprise: "Unlimited" },
      { label: "Workspace security policies", free: NO, pro: NO, enterprise: YES },
    ],
  },
  "team management": {
    intro:
      "Free includes 2 team members, Pro includes 15 for $79 a month, and Enterprise has no limit for $199 a month. Client users never take a team seat. You can create 5 custom roles on Pro and any number on Enterprise.",
    rows: [
      PRICE,
      TEAM,
      { label: "Client portal users", free: "10", pro: "Unlimited", enterprise: "Unlimited" },
      { label: "Custom roles", free: NO, pro: "5", enterprise: "Unlimited" },
    ],
  },
  "file management": {
    intro:
      "Storage is 500 MB on Free, 10 GB on Pro and 100 GB on Enterprise. The largest single file is 5 MB on Free, 25 MB on Pro and 50 MB on Enterprise. Stored email doesn't count toward your storage.",
    rows: [
      PRICE,
      { label: "Storage", free: "500 MB", pro: "10 GB", enterprise: "100 GB" },
      { label: "Largest file", free: "5 MB", pro: "25 MB", enterprise: "50 MB" },
      TEAM,
    ],
  },
  "intake forms": {
    intro:
      "Intake forms are part of Pro, with up to 10 forms, and Enterprise, with no limit. After a purchase, clients get email reminders until they finish the form.",
    rows: [
      PRICE,
      { label: "Intake forms", free: NO, pro: "10", enterprise: "Unlimited" },
      { label: "Client organizations", free: "3", pro: "50", enterprise: "Unlimited" },
      { label: "Active automations", free: NO, pro: "20", enterprise: "Unlimited" },
    ],
  },
  "white-label & domains": {
    intro:
      "Full white-labeling is part of Enterprise at $199 a month, or $1,799 a year. It includes 3 custom domains, your own email server and no \"Powered by\" line. Pro includes branded email notifications.",
    rows: [
      PRICE,
      { label: "Branded email notifications", free: NO, pro: YES, enterprise: YES },
      { label: "Custom domains", free: NO, pro: NO, enterprise: "3" },
      { label: "Your own email server (SMTP)", free: NO, pro: NO, enterprise: YES },
      { label: "Your brand only, no \"Powered by\"", free: NO, pro: NO, enterprise: YES },
    ],
  },
  "digital products": {
    intro:
      "Free includes 100 digital products, Pro includes 1,000 and Enterprise has no limit. The public store, cart and checkout are part of Pro and Enterprise.",
    rows: [
      PRICE,
      { label: "Digital products", free: "100", pro: "1,000", enterprise: "Unlimited" },
      { label: "Store, cart and checkout", free: NO, pro: YES, enterprise: YES },
      { label: "Storage", free: "500 MB", pro: "10 GB", enterprise: "100 GB" },
    ],
  },
  dashboard: {
    intro:
      "Revenue, outstanding invoices, the revenue trend, period comparison and cash flow are on every plan, including Free. The projection, run rate and pipeline value are part of Pro and Enterprise.",
    rows: [
      PRICE,
      { label: "Revenue, outstanding and cash flow", free: YES, pro: YES, enterprise: YES },
      { label: "Projection, run rate and pipeline value", free: NO, pro: YES, enterprise: YES },
      { label: "Active projects", free: "5", pro: "100", enterprise: "Unlimited" },
      TEAM,
    ],
  },
  integrations: {
    intro:
      "QuickBooks Online, Xero, one Slack channel and email capture are on every plan. The AI Connector for Claude, Cursor and other assistants starts on Pro, with 5,000 calls a month, and includes 100,000 on Enterprise.",
    rows: [
      PRICE,
      { label: "QuickBooks Online or Xero sync", free: YES, pro: YES, enterprise: YES },
      { label: "Slack", free: "One channel", pro: "Several channels", enterprise: "Several channels" },
      { label: "AI Connector calls a month", free: NO, pro: "5,000", enterprise: "100,000" },
      { label: "Emails received a month", free: "200", pro: "5,000", enterprise: "Unlimited" },
    ],
  },
  "support tickets": {
    intro:
      "Tickets are on every plan: 100 open tickets on Free, 500 on Pro and unlimited on Enterprise. Response targets start on Pro. The suggested targets for a critical ticket are a first reply in 15 minutes and a fix in 2 hours, and you can change them.",
    rows: [
      PRICE,
      { label: "Open tickets", free: "100", pro: "500", enterprise: "Unlimited" },
      { label: "Response targets (SLAs) and ratings", free: NO, pro: YES, enterprise: YES },
      { label: "Support mailboxes", free: NO, pro: "1", enterprise: "Unlimited" },
      { label: "Automatic ticket assignment", free: NO, pro: NO, enterprise: YES },
    ],
  },
};
