import React from "react";
import {
  Bot,
  FolderKanban,
  CheckCircle2,
  Users,
  Receipt,
  Sparkles,
  FileText,
  MessageSquare,
  Zap,
  Layout,
  BarChart3,
  Bell,
  Shield,
  Users2,
  Folder,
  ClipboardList,
  Palette,
  Package,
  Gauge,
  Layers,
  LifeBuoy,
  Lock,
  Workflow,
  Clock,
  DollarSign,
  Send,
  Eye,
  Settings,
  SlidersHorizontal,
  Key,
  Globe,
} from "lucide-react";
import { ModulePageProps } from "@/components/ModulePageTemplate";

export const MODULES_MAP: Record<string, ModulePageProps> = {
  "ai-workspace": {
    name: "AI Workspace",
    eyebrow: "Next-Gen Autonomous Agency",
    title: "Your Agency, AI-Supercharged",
    description:
      "Connect Claude, Cursor, Windsurf, or any MCP-compatible AI assistant to manage your projects, tasks, invoices, and more - with enterprise-grade security and role-based access.",
    badge: "Flagship Innovation",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "AI Workspace" },
    ],
    stats: [
      { value: "276", suffix: "+", label: "Native AI Tools" },
      { value: "21", label: "Connected Modules" },
      { value: "OAuth 2.1", label: "PKCE Protocol Security" },
      { value: "Zero", label: "Cross-Tenant Data Access" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Universal AI Protocol",
        title: "Model Context Protocol (MCP) Native",
        description:
          "EidonCore implements standard MCP architecture, allowing any modern LLM to read workspace state and execute approved actions without exposing raw database credentials.",
        points: [
          "Connect Claude Desktop, Cursor, and Windsurf in seconds",
          "Scoped permissions preventing unauthorized actions",
          "Comprehensive JSON Schema for all agency tools",
          "Automated token rotation and audit trails",
        ],
        image: "/images/01-dashboard-myday-flightdeck-overview.webp",
      },
      {
        idx: "02",
        eyebrow: "Full Workspace Actions",
        title: "Ask AI To Run Complex Multi-Step Tasks",
        description:
          "Instruct your assistant: 'Draft an invoice for Aetheris Corp milestones', 'Find all overdue tasks and notify assignees', or 'Summarize monthly agency profits'.",
        points: [
          "Natural language project updates and task creation",
          "Automatic invoice generation from tracked billables",
          "Instant client onboarding workflows",
          "Cross-module intelligence and search",
        ],
        image: "/images/02-dashboard-command-palette-modal.webp",
      },
      {
        idx: "03",
        eyebrow: "Role-Based AI Guards",
        title: "Strict Permissions for Every Team Member",
        description:
          "Agency owners get total write access across billing and team management. Project managers only command task schedules. Clients never see your internal AI workspace.",
        points: [
          "Granular role-aware tool filtering",
          "Multi-tenant data isolation",
          "Human-in-the-loop approvals for sensitive payouts",
          "Full compliance logging for all AI prompts",
        ],
        image: "/images/21-tasks-team-workload-capacity-allocation.webp",
      },
    ],
    bentoTitle: "Complete AI Command Center",
    bentoEyebrow: "Capabilities",
    bentoDescription:
      "Unlock conversational control over your entire agency infrastructure.",
    bentoCards: [
      {
        icon: <Bot size={20} className="text-indigo-600" />,
        title: "Claude & Cursor Integration",
        description:
          "Work directly inside your favorite AI editor or desktop app with live two-way sync.",
        tag: "MCP",
      },
      {
        icon: <Shield size={20} className="text-emerald-600" />,
        title: "OAuth 2.1 PKCE Guard",
        description:
          "Bank-grade cryptographic tokens prevent credential sniffing and session hijacking.",
        tag: "SECURE",
      },
      {
        icon: <Workflow size={20} className="text-[#3F72AF]" />,
        title: "Cross-Module Orchestration",
        description:
          "Chain tasks across CRM, invoicing, milestones, and messaging with single prompts.",
      },
      {
        icon: <Lock size={20} className="text-amber-600" />,
        title: "Role Enforcement",
        description:
          "AI responses adhere strictly to the authenticated user's permission boundary.",
      },
      {
        icon: <Clock size={20} className="text-purple-600" />,
        title: "Autonomous Time Logs",
        description:
          "Let AI record hours against client deliverables based on commit or meeting activity.",
      },
      {
        icon: <Sparkles size={20} className="text-pink-600" />,
        title: "276+ Native Tools",
        description:
          "Pre-built functions for generating proposals, tracking leads, and reconciling payments.",
      },
    ],
  },

  projects: {
    name: "Projects",
    eyebrow: "Budget-Aware Delivery",
    title: "Project Management That Just Works",
    description:
      "Create projects with budgets, milestones, and real-time health scoring. Track progress, allocate team bandwidth, and monitor billable hours - all automatically.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Projects" },
    ],
    stats: [
      { value: "12,000", suffix: "+", label: "Projects Delivered" },
      { value: "35", suffix: "%", label: "Faster Delivery Speed" },
      { value: "100", suffix: "%", label: "Budget Visibility" },
      { value: "24/7", label: "Continuous Health Alerts" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Budgets & Tracking",
        title: "Real-Time Budget Burndown",
        description:
          "Set project budgets in hours or dollars. EidonCore tracks spent vs. remaining in real-time as your team logs work, notifying you before projects go over budget.",
        points: [
          "Fixed-price and hourly budget modes",
          "Real-time budget burndown charts and alerts",
          "Health scoring: On Track, At Risk, and Off Track",
          "Revenue recognition tied directly to client deliverables",
        ],
        image: "/images/11-projects-portfolio-active-delivery-overview.webp",
      },
      {
        idx: "02",
        eyebrow: "Milestone Management",
        title: "Break Complex Work Into Clear Milestones",
        description:
          "Define key stages with deadline gating. Tasks roll up into milestones automatically, giving clients and team leads absolute clarity on phase completion.",
        points: [
          "Milestones linked to invoice release triggers",
          "Visual timeline view with dependencies",
          "Percentage completion calculation",
          "Client review states directly inside the portal",
        ],
        image: "/images/16-projects-living-with-lolo-project-view.webp",
      },
      {
        idx: "03",
        eyebrow: "Resource Allocation",
        title: "Team Bandwidth & Billable Timers",
        description:
          "Assign specialists with role-based permissions. Built-in time tracking with one-click timers ensures every hour is captured and accounted for.",
        points: [
          "Team member assignments per project",
          "Billable vs. non-billable time distinction",
          "Live stopwatch and manual timesheet entry",
          "Exportable audit logs for client invoicing",
        ],
        image: "/images/17-projects-living-with-lolo-timeline-view.webp",
      },
    ],
    bentoCards: [
      {
        icon: <FolderKanban size={20} className="text-[#3F72AF]" />,
        title: "Custom Project Templates",
        description:
          "Duplicate high-performing workflows for design, web development, or marketing sprints.",
      },
      {
        icon: <DollarSign size={20} className="text-emerald-600" />,
        title: "Profit Margin Tracking",
        description:
          "Calculate true project margins factoring in labor costs and pass-through software fees.",
      },
      {
        icon: <Clock size={20} className="text-amber-600" />,
        title: "Burndown Projections",
        description:
          "Predict whether projects will finish early or late based on velocity trends.",
      },
      {
        icon: <Users size={20} className="text-purple-600" />,
        title: "Role Visibility",
        description:
          "Control whether clients see full task details or high-level milestone progress.",
      },
      {
        icon: <Zap size={20} className="text-indigo-600" />,
        title: "Automation Hooks",
        description:
          "Trigger status updates, Slack alerts, or invoices when milestones are completed.",
      },
      {
        icon: <CheckCircle2 size={20} className="text-teal-600" />,
        title: "Client Approvals",
        description:
          "Request formal sign-offs on milestone deliverables with audit trail timestamps.",
      },
    ],
  },

  tasks: {
    name: "Tasks",
    eyebrow: "Precision Task Execution",
    title: "Kanban, Lists & Subtasks Built for Speed",
    description:
      "Manage agency work your way with fluid Kanban boards, dense lists, subtask checklists, and integrated time tracking that keeps your entire team synchronized.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Tasks" },
    ],
    stats: [
      { value: "4.8", suffix: "x", label: "Faster Task Execution" },
      { value: "100", suffix: "%", label: "Team Alignment" },
      { value: "Zero", label: "Dropped Deadlines" },
      { value: "<50", suffix: "ms", label: "Instant Interface Updates" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Kanban & Lists",
        title: "Flexible Views That Adapt to Your Flow",
        description:
          "Switch between visual drag-and-drop Kanban columns and compact spreadsheet-like list views in a single keystroke. Filter by assignee, priority, or milestone.",
        points: [
          "Custom board stages with WIP limits",
          "Multi-select bulk editing and reassignments",
          "Rich Markdown task descriptions and image pasting",
          "Real-time collaborator avatars on active cards",
        ],
        image: "/images/20-tasks-kanban-board-in-progress-column.webp",
      },
      {
        idx: "02",
        eyebrow: "Subtasks & Checklists",
        title: "Granular Subtasks for Intricate Deliverables",
        description:
          "Break down complex tasks into bite-sized actionable checklists. Assign different subtasks to different specialists and track granular progress bars.",
        points: [
          "Subtask checklists with individual assignees",
          "Due dates and priority flags on sub-items",
          "Progress bar calculation on parent cards",
          "Keyboard shortcuts for lightning-fast creation",
        ],
        image: "/images/19-tasks-active-work-todo-list-view.webp",
      },
      {
        idx: "03",
        eyebrow: "Integrated Timers",
        title: "Never Lose a Billable Minute",
        description:
          "Start a timer directly on any task card with one click. When you stop, the time entry is tied to the task, project, and client invoice automatically.",
        points: [
          "One-click task stopwatch with pause/resume",
          "Manual time corrections and notes",
          "Billable vs non-billable toggle",
          "Auto-syncs with invoice generation modules",
        ],
        image: "/images/22-tasks-active-work-dashboard-overview.webp",
      },
    ],
    bentoCards: [
      {
        icon: <CheckCircle2 size={20} className="text-emerald-600" />,
        title: "Priority Tagging",
        description:
          "Flag urgent tasks with Low, Medium, High, and Urgent indicators.",
      },
      {
        icon: <Clock size={20} className="text-[#3F72AF]" />,
        title: "Recurring Tasks",
        description:
          "Automate weekly client check-ins, monthly maintenance, and SEO audits.",
      },
      {
        icon: <FileText size={20} className="text-amber-600" />,
        title: "File Attachments",
        description:
          "Attach briefs, PDFs, Figma links, and code snippets directly inside task cards.",
      },
      {
        icon: <Users size={20} className="text-purple-600" />,
        title: "Multi-Assignees",
        description:
          "Collaborate with multiple owners, reviewers, and client observers.",
      },
      {
        icon: <Bell size={20} className="text-rose-600" />,
        title: "Due Date Reminders",
        description:
          "Automated email and in-app alerts 24 hours before deadlines approach.",
      },
      {
        icon: <Zap size={20} className="text-indigo-600" />,
        title: "Keyboard Shortcuts",
        description:
          "Navigate, create, assign, and resolve tasks without ever touching your mouse.",
      },
    ],
  },

  crm: {
    name: "CRM & Clients",
    eyebrow: "Client Relationship Engine",
    title: "Client Health & Pipeline Intelligence",
    description:
      "Track every client from lead acquisition to repeat retainer. Monitor customer health scores, centralize communication history, and never lose track of an account.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "CRM" },
    ],
    stats: [
      { value: "98", suffix: "%", label: "Client Retention Rate" },
      { value: "3.2", suffix: "x", label: "Pipeline Visibility" },
      { value: "100", suffix: "%", label: "Centralized History" },
      { value: "$0", label: "Per-Contact Fees" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Client Health Scoring",
        title: "Automated Customer Health Signals",
        description:
          "EidonCore continuously evaluates invoice payment speeds, ticket volume, project feedback, and portal logins to calculate an objective health score for every client.",
        points: [
          "Healthy, Neutral, and At-Risk account categorization",
          "Automated alerts when client engagement drops",
          "Lifetime value (LTV) and historical revenue analytics",
          "Custom account notes and quarterly business reviews",
        ],
        image: "/images/04-crm-organizations-list-table-view.webp",
      },
      {
        idx: "02",
        eyebrow: "Deal Pipelines",
        title: "Visual Sales & Proposal Funnels",
        description:
          "Track prospective deals through qualification, proposal sent, negotiation, and closed won stages. Seamlessly convert won deals into active projects with 1 click.",
        points: [
          "Custom pipeline stages tailored to your sales process",
          "Weighted deal revenue forecasts",
          "Auto-generate proposals and contracts from deals",
          "Instant one-click conversion to active client workspaces",
        ],
        image: "/images/07-crm-org-detail-steven-losada-overview.webp",
      },
      {
        idx: "03",
        eyebrow: "Contact Management",
        title: "Unified Communication Timeline",
        description:
          "Store company details, key stakeholders, billing contacts, and communication logs in one searchable hub. Say goodbye to scattered contact spreadsheets.",
        points: [
          "Multi-contact accounts with specific billing and tech leads",
          "Activity log tracking emails, calls, and project updates",
          "Tagging and filtering for targeted email campaigns",
          "Direct invitation to branded client portals",
        ],
        image: "/images/05-crm-organizations-metrics-account-stability.webp",
      },
    ],
    bentoCards: [
      {
        icon: <Users size={20} className="text-amber-600" />,
        title: "Unlimited Contacts",
        description:
          "Keep every client contact in one place, with room for 3 clients on Free, 50 on Pro, and unlimited on Enterprise.",
      },
      {
        icon: <DollarSign size={20} className="text-emerald-600" />,
        title: "Revenue Tracking",
        description:
          "Track total billed, outstanding balance, and monthly recurring revenue per client.",
      },
      {
        icon: <Sparkles size={20} className="text-[#3F72AF]" />,
        title: "AI CRM Insights",
        description:
          "Ask AI to summarize client relationship history or suggest upsell opportunities.",
      },
      {
        icon: <Workflow size={20} className="text-purple-600" />,
        title: "Auto-Onboarding",
        description:
          "Trigger automated onboarding emails and welcome portal links upon deal closing.",
      },
      {
        icon: <FolderKanban size={20} className="text-indigo-600" />,
        title: "Cross-Project View",
        description:
          "See all past and active projects associated with a client in a single tab.",
      },
      {
        icon: <LifeBuoy size={20} className="text-rose-600" />,
        title: "Ticket History",
        description:
          "View all customer support interactions and resolution times in their profile.",
      },
    ],
  },

  invoicing: {
    name: "Invoicing",
    eyebrow: "Automated Agency Billing",
    title: "Get Paid Faster With Zero Invoice Chasing",
    description:
      "Generate beautiful, professional invoices in seconds. Support recurring retainer billing, milestone disbursements, and instant Stripe payment processing.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Invoicing" },
    ],
    stats: [
      { value: "2.1", suffix: "x", label: "Faster Payment Speed" },
      { value: "$0", label: "Hidden Transaction Fees" },
      { value: "100", suffix: "%", label: "Automated Reminders" },
      { value: "135", suffix: "+", label: "Global Currencies" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Automated Recurring Billing",
        title: "Effortless Retainers & Subscriptions",
        description:
          "Set up weekly, monthly, or quarterly recurring invoices with automated credit card charging via Stripe. Retainers run on autopilot without manual invoicing.",
        points: [
          "Flexible billing schedules (monthly, quarterly, annual)",
          "Auto-charge stored payment methods via Stripe Billing",
          "Automated failed payment retries (dunning management)",
          "Prorated charges and rollover hours calculation",
        ],
        image: "/images/30-invoicing-my-invoices-and-drafts-list.webp",
      },
      {
        idx: "02",
        eyebrow: "Milestone & Time Billing",
        title: "Convert Hours & Milestones to Invoices",
        description:
          "Pull tracked project hours or completed milestones directly onto an invoice with a single click. Every line item is linked back to the underlying work.",
        points: [
          "1-click import from tracked billable time logs",
          "Milestone-based release triggers",
          "Custom discounts, tax rates, and currency options",
          "Itemized breakdowns with transparent client visibility",
        ],
        image: "/images/31-invoicing-invoice-detail-inv-00043-paid.webp",
      },
      {
        idx: "03",
        eyebrow: "Frictionless Client Payment",
        title: "Pay via Stripe, Apple Pay, or Bank Transfer",
        description:
          "Clients receive mobile-optimized invoice links and pay instantly with credit cards, Apple Pay, Google Pay, or ACH transfers. No account registration needed.",
        points: [
          "Instant credit card and debit card processing",
          "ACH, Wire, and SEPA bank payment instructions",
          "Downloadable PDF receipts with your agency branding",
          "Automatic status sync to client balance and accounting reports",
        ],
        image: "/images/32-expenses-tracking-dashboard-overview.webp",
      },
    ],
    bentoCards: [
      {
        icon: <Receipt size={20} className="text-purple-600" />,
        title: "Custom Invoice Branding",
        description:
          "Add your agency logo, signature colors, payment terms, and custom notes.",
      },
      {
        icon: <Bell size={20} className="text-amber-600" />,
        title: "Smart Chaser Emails",
        description:
          "Polite, automated reminder emails sent 3 days before and after due dates.",
      },
      {
        icon: <DollarSign size={20} className="text-emerald-600" />,
        title: "Multi-Currency Support",
        description:
          "Bill international clients in USD, EUR, GBP, CAD, AUD, and 130+ local currencies.",
      },
      {
        icon: <Shield size={20} className="text-blue-600" />,
        title: "PCI-DSS Level 1 Safe",
        description:
          "Zero cardholder data touches your servers - powered securely by Stripe.",
      },
      {
        icon: <Sparkles size={20} className="text-indigo-600" />,
        title: "AI Invoice Drafting",
        description:
          "Ask AI to generate and email invoices based on recent milestone deliveries.",
      },
      {
        icon: <BarChart3 size={20} className="text-teal-600" />,
        title: "Real-Time Aging Reports",
        description:
          "Monitor current vs. 30/60/90-day overdue receivables at a glance.",
      },
    ],
  },

  services: {
    name: "Offerings & Services",
    eyebrow: "Productized Agency Offerings",
    title: "Productize Your Services & Sell On Autopilot",
    description:
      "We provide a productized service catalog inside EidonCore so agencies can turn custom hourly work into standardized packages with direct Stripe checkout.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Services" },
    ],
    stats: [
      { value: "3.5", suffix: "x", label: "Higher Order Conversion" },
      { value: "0", label: "Back-and-Forth Scoping" },
      { value: "100", suffix: "%", label: "Upfront Payment Rate" },
      { value: "1-Click", label: "Project Spin-Up" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Productized Catalog",
        title: "Turn Bespoke Services Into Click-to-Buy Packages",
        description:
          "Define scope, deliverables, turnaround times, and pricing. Clients view high-converting cards and purchase without endless scoping calls.",
        points: [
          "Fixed price and recurring retainer package options",
          "Detailed deliverable breakdowns and SLAs",
          "Optional add-ons and rush delivery upsells",
          "Public catalog links or private client portal listings",
        ],
        image: "/images/23-offerings-services-catalog-grid.webp",
      },
      {
        idx: "02",
        eyebrow: "Automated Onboarding",
        title: "Instant Project Creation on Order Placement",
        description:
          "When a client purchases an offering, EidonCore automatically captures payment, creates their client record, and deploys the matching project template.",
        points: [
          "Triggers intake form completion immediately after checkout",
          "Generates pre-configured task board with assigned team members",
          "Sends automated welcome email with portal credentials",
          "Zero administrative latency between payment and kickoff",
        ],
        image: "/images/24-offerings-digital-products-catalog-grid.webp",
      },
      {
        idx: "03",
        eyebrow: "Client Self-Serve",
        title: "Empower Clients to Add Deliverables Anytime",
        description:
          "Give existing clients a private catalog inside their white-label portal to purchase additional scope, maintenance packages, or design sprints with one click.",
        points: [
          "Existing credit card on file charging",
          "Clear scope guardrails preventing scope creep",
          "Custom pricing tiers for VIP clients",
          "Real-time service utilization tracking",
        ],
        image: "/images/15-projects-internal-tasks-budget-time.webp",
      },
    ],
    bentoCards: [
      {
        icon: <Package size={20} className="text-emerald-600" />,
        title: "Add-On Tiers",
        description:
          "Offer high-margin upgrades like 48hr express delivery and source files.",
      },
      {
        icon: <Receipt size={20} className="text-purple-600" />,
        title: "Stripe Checkout",
        description:
          "Collect full upfront payments or recurring subscriptions automatically.",
      },
      {
        icon: <Layout size={20} className="text-blue-600" />,
        title: "Intake Integration",
        description:
          "Mandate form completion before the project clock begins ticking.",
      },
      {
        icon: <FolderKanban size={20} className="text-[#3F72AF]" />,
        title: "Template Mapping",
        description:
          "Each service auto-generates a customized project structure and tasks.",
      },
      {
        icon: <Users size={20} className="text-amber-600" />,
        title: "Capacity Limiting",
        description:
          "Set maximum monthly client slots to prevent team over-commitment.",
      },
      {
        icon: <Sparkles size={20} className="text-indigo-600" />,
        title: "AI Service Bundling",
        description:
          "Get AI recommendations for package pricing and high-converting copy.",
      },
    ],
  },

  proposals: {
    name: "Proposals",
    eyebrow: "High-Converting Estimates",
    title: "Proposals & Contracts With Legally Binding E-Signatures",
    description:
      "Send interactive proposals that clients can review, customize with optional line items, and sign digitally in seconds from any desktop or mobile device.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Proposals" },
    ],
    stats: [
      { value: "48", suffix: "%", label: "Faster Closing Rate" },
      { value: "ESIGN", label: "Compliant Signatures" },
      { value: "100", suffix: "%", label: "Audit Trail Logging" },
      { value: "1-Click", label: "Project & Invoice Creation" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Interactive Estimates",
        title: "Let Clients Select Add-Ons Before Signing",
        description:
          "Give clients an interactive proposal experience where they can toggle optional services, see real-time price updates, and accept terms on the spot.",
        points: [
          "Interactive line items with optional checkboxes and quantity selectors",
          "Real-time total calculation including taxes and discounts",
          "Rich text scope explanations and milestone schedules",
          "Mobile-responsive web view for easy signing on phones",
        ],
        image: "/images/09-proposals-pipeline-dashboard-list.webp",
      },
      {
        idx: "02",
        eyebrow: "Legally Binding E-Signatures",
        title: "Full ESIGN & UETA Compliance",
        description:
          "Clients draw or type their signature directly on screen. EidonCore logs IP address, timestamp, and user agent, producing a legally binding certificate.",
        points: [
          "Digital signature capture with audit certificate",
          "Automated PDF generation sent to all signatories",
          "Tamper-evident verification hash",
          "Custom legal terms and conditions boilerplate",
        ],
        image: "/images/10-proposals-editor-draft-preview-prop-015.webp",
      },
      {
        idx: "03",
        eyebrow: "Instant Kickoff",
        title: "Automatically Trigger Deposit & Project",
        description:
          "The instant a proposal is signed, EidonCore can collect the upfront deposit invoice and create the project board with all agreed deliverables.",
        points: [
          "Redirect immediately to Stripe deposit payment",
          "Converts proposal items into project tasks and milestones",
          "Notifies team leads via Slack or email instantly",
          "Tracks proposal open and view activity in real time",
        ],
        image: "/images/37-reports-proposals-conversion-analytics.webp",
      },
    ],
    bentoCards: [
      {
        icon: <FileText size={20} className="text-blue-600" />,
        title: "Proposal Templates",
        description:
          "Save proven proposal designs for branding, web development, and marketing.",
      },
      {
        icon: <Eye size={20} className="text-emerald-600" />,
        title: "View Tracking",
        description:
          "Get notified the moment a prospect opens your proposal link.",
      },
      {
        icon: <CheckCircle2 size={20} className="text-[#3F72AF]" />,
        title: "E-Signatures",
        description:
          "Clean digital signing workflow eliminating paper prints and third-party tools.",
      },
      {
        icon: <Receipt size={20} className="text-purple-600" />,
        title: "Deposit Invoicing",
        description:
          "Lock in projects with automatic deposit collection upon proposal approval.",
      },
      {
        icon: <Sparkles size={20} className="text-indigo-600" />,
        title: "AI Proposal Drafter",
        description:
          "Generate customized scope sections from client meeting notes in seconds.",
      },
      {
        icon: <Lock size={20} className="text-amber-600" />,
        title: "Version Control",
        description:
          "Maintain clear historical records if terms or deliverables are revised.",
      },
    ],
  },

  portal: {
    name: "Client Portal",
    eyebrow: "White-Label Client Experience",
    title: "A 100% White-Label Portal Your Clients Will Love",
    description:
      "Deliver an unforgettable client experience with a custom-branded portal under your own domain. Clients track projects, approve deliverables, pay invoices, and submit tickets.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Client Portal" },
    ],
    stats: [
      { value: "100", suffix: "%", label: "White-Label Brand" },
      { value: "CNAME", label: "Custom Domain" },
      { value: "Zero", label: "EidonCore Mentions" },
      { value: "24/7", label: "Self-Service Access" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Custom Domain & Branding",
        title: "portal.youragency.com With Your Identity",
        description:
          "Point your custom CNAME domain to EidonCore. Configure your logo, primary color scheme, and favicon. Clients never see EidonCore branding anywhere.",
        points: [
          "Custom domain CNAME mapping with free automated SSL",
          "Agency logo, custom color palette, and bespoke favicon",
          "Custom welcome announcements and onboard greeting",
          "Branded automated transactional notification emails",
        ],
        image: "/images/07-crm-org-detail-steven-losada-overview.webp",
      },
      {
        idx: "02",
        eyebrow: "Self-Service Management",
        title: "Fewer 'What's the Status?' Emails",
        description:
          "Clients log in to see real-time project milestones, download files, view outstanding invoices, and test deliverables without interrupting your team.",
        points: [
          "Milestone progress bars and delivery timelines",
          "Invoice history with one-click online credit card payments",
          "Centralized file library with download links",
          "Support ticket submission with status tracking",
        ],
        image: "/images/08-crm-org-detail-steven-losada-settings.webp",
      },
      {
        idx: "03",
        eyebrow: "Permission Scoping",
        title: "You Control Exactly What Clients See",
        description:
          "Keep internal team chats, task discussions, and cost margins strictly private. Only public-flagged tasks, milestones, and deliverables appear in the portal.",
        points: [
          "Public vs. private internal task toggles",
          "Strict multi-tenant security guarantees",
          "Magic-link or passwordless login options",
          "Role-based client seats (Owner, Billing, Reviewer)",
        ],
        image: "/images/31-invoicing-invoice-detail-inv-00043-paid.webp",
      },
    ],
    bentoCards: [
      {
        icon: <Layout size={20} className="text-sky-600" />,
        title: "Deliverables Showcase",
        description:
          "Present completed work with download links and client sign-off buttons.",
      },
      {
        icon: <Palette size={20} className="text-fuchsia-600" />,
        title: "Bespoke Theming",
        description:
          "Match your agency's brand identity with custom CSS accents and logos.",
      },
      {
        icon: <Shield size={20} className="text-emerald-600" />,
        title: "Tenant Isolation",
        description:
          "Each client workspace is strictly isolated at the database query level.",
      },
      {
        icon: <Receipt size={20} className="text-purple-600" />,
        title: "Billing Portal",
        description:
          "Clients view billing history, download receipts, and update credit cards.",
      },
      {
        icon: <LifeBuoy size={20} className="text-rose-600" />,
        title: "Integrated Support",
        description:
          "Clients submit tickets directly with attachment uploads.",
      },
      {
        icon: <Send size={20} className="text-indigo-600" />,
        title: "Direct Client Messaging",
        description:
          "Chat with clients directly in context of their active projects.",
      },
    ],
  },

  automations: {
    name: "Automations",
    eyebrow: "Autonomous Agency Workflows",
    title: "Put Your Agency Operations on Autopilot",
    description:
      "Eliminate repetitive manual tasks with powerful trigger-and-action rules. Connect project milestones, invoice payments, ticket alerts, and client emails effortlessly.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Automations" },
    ],
    stats: [
      { value: "10+", label: "Hours Saved / Week" },
      { value: "100", suffix: "%", label: "Automated Triggers" },
      { value: "0", label: "Zapier Subscription Needed" },
      { value: "<100", suffix: "ms", label: "Workflow Execution" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Trigger & Action Engine",
        title: "Visual Rule Builder With Zero Code",
        description:
          "Create rules like 'When invoice is marked paid → move project stage to In Production → notify Slack #dev-channel'. Keep teams moving without manual reminders.",
        points: [
          "Pre-built automation recipes for agency workflows",
          "Conditional logic filters (e.g. only if invoice > $2,000)",
          "Cross-module triggers spanning CRM, tasks, and billing",
          "Real-time execution log and error monitoring",
        ],
        image: "/images/02-dashboard-command-palette-modal.webp",
      },
      {
        idx: "02",
        eyebrow: "Automated Communications",
        title: "Smart Client Emails & Slack Alerts",
        description:
          "Automatically send welcome sequences when proposals are signed, alert clients when milestone reviews are ready, and notify teams of urgent support tickets.",
        points: [
          "Personalized email templates with dynamic merge tags",
          "Slack and webhook notifications for team channels",
          "Escalation alerts for overdue tasks and invoices",
          "Automated review requests after project delivery",
        ],
        image: "/images/03-dashboard-flightdeck-launch-window-agenda.webp",
      },
      {
        idx: "03",
        eyebrow: "Outbound Webhooks",
        title: "Connect Seamlessly to Any External Tool",
        description:
          "Push real-time payload webhooks to custom APIs, Airtable, Make.com, or internal endpoints whenever any workspace event occurs.",
        points: [
          "Signed HMAC-SHA256 webhook payloads for enterprise security",
          "Retry logic with exponential backoff",
          "Payload testing and inspection console",
          "Full REST API compatibility",
        ],
        image: "/images/12-projects-internal-tasks-sidebar-expanded.webp",
      },
    ],
    bentoCards: [
      {
        icon: <Zap size={20} className="text-amber-500" />,
        title: "Multi-Step Sequences",
        description:
          "Chain multiple actions from a single event without writing code.",
      },
      {
        icon: <Workflow size={20} className="text-[#3F72AF]" />,
        title: "Auto-Assignment",
        description:
          "Round-robin task and ticket allocation among team members.",
      },
      {
        icon: <Clock size={20} className="text-purple-600" />,
        title: "Scheduled Workflows",
        description:
          "Run recurring maintenance jobs and Monday morning status digests.",
      },
      {
        icon: <Sparkles size={20} className="text-indigo-600" />,
        title: "AI-Assisted Rules",
        description:
          "Describe your desired workflow in plain English and let AI build the rule.",
      },
      {
        icon: <Shield size={20} className="text-emerald-600" />,
        title: "Execution History",
        description:
          "Inspect full trace logs for every workflow execution and delivery.",
      },
      {
        icon: <Send size={20} className="text-blue-600" />,
        title: "Slack & Email Sync",
        description:
          "Keep distributed remote teams instantly updated where they already work.",
      },
    ],
  },

  messaging: {
    name: "Messaging & Chat",
    eyebrow: "Contextual Agency Communication",
    title: "Project-Linked Chat for Teams and Clients",
    description:
      "Centralize team discussions, client channels, and project files. Say goodbye to lost Slack threads and unorganized WhatsApp messages.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Messaging" },
    ],
    stats: [
      { value: "100", suffix: "%", label: "Contextual Threading" },
      { value: "Zero", label: "Lost Messages" },
      { value: "Private", label: "Internal Chat Guards" },
      { value: "Instant", label: "Push & Email Notifications" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Project Channels",
        title: "Discussions Anchored to Active Deliverables",
        description:
          "Every project automatically has dedicated communication spaces. Every comment, file attachment, and decision is preserved right alongside the work.",
        points: [
          "Direct project chat channels and 1-on-1 team direct messages",
          "Rich Markdown formatting, code snippets, and image previews",
          "File attachments with thumbnail previews and downloads",
          "Searchable communication archive spanning all clients",
        ],
        image: "/images/26-messaging-project-channels-and-dms.webp",
      },
      {
        idx: "02",
        eyebrow: "Client & Team Separation",
        title: "Strict Internal Notes vs. Client-Visible Channels",
        description:
          "Collaborate with internal teammates without worrying about clients reading draft thoughts. Toggle client visibility with crystal clear visual badges.",
        points: [
          "Distinct internal-only channels with orange security badges",
          "Client-facing channels embedded directly in the Client Portal",
          "Email notifications with reply-by-email convenience",
          "Unread badges and typing indicators for real-time responsiveness",
        ],
        image: "/images/25-team-directory-members-list.webp",
      },
      {
        idx: "03",
        eyebrow: "Threaded Focus",
        title: "Eliminate Chaotic Message Sprawl",
        description:
          "Reply in focused threads so multiple conversations can happen simultaneously without cluttering the main project timeline.",
        points: [
          "Message threading on specific tasks or milestone deliverables",
          "@mentions to loop in team specialists",
          "Read receipts and delivery confirmation",
          "Exportable chat logs for compliance and records",
        ],
        image: "/images/26-messaging-project-channels-and-dms.webp",
      },
    ],
    bentoCards: [
      {
        icon: <MessageSquare size={20} className="text-blue-600" />,
        title: "Dedicated Channels",
        description: "Organized rooms for team and client discussions.",
      },
      {
        icon: <Lock size={20} className="text-amber-600" />,
        title: "Internal Privacy",
        description: "Safely discuss budgets and strategy away from client eyes.",
      },
      {
        icon: <Folder size={20} className="text-purple-600" />,
        title: "Asset Vault",
        description: "Every file shared in chat is indexed into project files.",
      },
      {
        icon: <Bell size={20} className="text-rose-600" />,
        title: "Notification Routing",
        description: "Custom notification preferences per user and channel.",
      },
      {
        icon: <Sparkles size={20} className="text-indigo-600" />,
        title: "AI Chat Summarizer",
        description: "Catch up on 50+ unread client messages in 2 bullet points.",
      },
      {
        icon: <Send size={20} className="text-emerald-600" />,
        title: "Reply via Email",
        description: "Clients can respond to emails directly into the channel.",
      },
    ],
  },

  reports: {
    name: "Reports & Intelligence",
    eyebrow: "Executive Agency Analytics",
    title: "Financial & Delivery Intelligence That Drives Growth",
    description:
      "Actionable reports on agency profitability, team billable utilization, client revenue concentration, and on-time delivery rates.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Reports" },
    ],
    stats: [
      { value: "100", suffix: "%", label: "Profitability Visibility" },
      { value: "Real-Time", label: "Revenue Recognition" },
      { value: "0", label: "Spreadsheet Hassle" },
      { value: "CSV/PDF", label: "One-Click Data Export" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Financial Intelligence",
        title: "Revenue, Margins & Cash Flow at a Glance",
        description:
          "Track gross revenue, collected payments, outstanding aging receivables, and true project margins accounting for internal labor rates.",
        points: [
          "Monthly recurring revenue (MRR) and retainer stability metrics",
          "Accounts receivable aging buckets (Current, 30, 60, 90+ days)",
          "Net profit margin by service offering and client category",
          "Revenue projections based on active milestone schedules",
        ],
        image: "/images/33-reports-workspace-overview-at-a-glance.webp",
      },
      {
        idx: "02",
        eyebrow: "Utilization & Capacity",
        title: "Team Billable Hours vs. Non-Billable Overhead",
        description:
          "Identify who is over-allocated and who has capacity. Measure true agency efficiency to make confident hiring decisions before bottlenecks occur.",
        points: [
          "Billable utilization percentage per employee and department",
          "Overtime and burnout warning signals",
          "Time audit logs exportable for payroll reconciliation",
          "Historical capacity vs. demand trendlines",
        ],
        image: "/images/34-reports-delivery-projects-and-tasks.webp",
      },
      {
        idx: "03",
        eyebrow: "Client Intelligence",
        title: "Client Health & Lifetime Value Analytics",
        description:
          "Understand which clients drive the highest profit margins and which drain the most non-billable support hours.",
        points: [
          "Client Lifetime Value (LTV) and churn tracking",
          "Delivery timeliness score per client",
          "Automated quarterly executive PDF summaries",
          "Custom filtered exports for accounting software",
        ],
        image: "/images/36-reports-organizations-client-portfolio.webp",
      },
    ],
    bentoCards: [
      {
        icon: <BarChart3 size={20} className="text-indigo-600" />,
        title: "Visual Charts",
        description: "Interactive bar charts, line graphs, and donut distributions.",
      },
      {
        icon: <DollarSign size={20} className="text-emerald-600" />,
        title: "Margin Breakdown",
        description: "Calculate real profit after deducting hourly labor costs.",
      },
      {
        icon: <Clock size={20} className="text-blue-600" />,
        title: "Time Audits",
        description: "Comprehensive audit logs of all team logged timers.",
      },
      {
        icon: <Sparkles size={20} className="text-purple-600" />,
        title: "AI Report Synthesis",
        description: "Get AI-generated executive summaries of monthly performance.",
      },
      {
        icon: <Send size={20} className="text-amber-600" />,
        title: "Scheduled Delivery",
        description: "Auto-email monthly profit summaries to partners every 1st.",
      },
      {
        icon: <FileText size={20} className="text-rose-600" />,
        title: "CSV & PDF Export",
        description: "Export any data table with one click for CPA review.",
      },
    ],
  },

  notifications: {
    name: "Notifications",
    eyebrow: "Real-Time Agency Alerts",
    title: "Stay In The Loop Without The Noise",
    description:
      "Granular notification controls spanning in-app alerts, desktop notifications, and mobile emails. Never miss a critical client approval or urgent payment.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Notifications" },
    ],
    stats: [
      { value: "0", label: "Inbox Clutter" },
      { value: "Instant", label: "Real-Time Push Alerts" },
      { value: "100", suffix: "%", label: "Configurable Subscriptions" },
      { value: "Unified", label: "Activity Notification Stream" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Smart Notification Center",
        title: "A Clean Inbox for All Agency Activity",
        description:
          "Review comments, assignments, invoice payments, and ticket updates in a single chronological feed with one-click navigation directly to the item.",
        points: [
          "Categorized tabs: All, Unread, Mentions, and Billing",
          "Mark all as read or archive with single click",
          "Direct jump links to tasks, proposals, or tickets",
          "Clean desktop browser notifications",
        ],
        image: "/images/01-dashboard-myday-flightdeck-overview.webp",
      },
      {
        idx: "02",
        eyebrow: "Granular Preferences",
        title: "You Decide What Wakes Up Your Phone",
        description:
          "Customize notification delivery per event type. Get instant alerts for paid invoices, daily digests for task assignments, and mute non-critical project chats.",
        points: [
          "Per-channel notification toggles (In-App, Email, Slack)",
          "Daily or weekly email digest summaries",
          "Do Not Disturb quiet hours for work-life balance",
          "Priority bypass for urgent security or payment alerts",
        ],
        image: "/images/03-dashboard-flightdeck-launch-window-agenda.webp",
      },
      {
        idx: "03",
        eyebrow: "Client Communication",
        title: "White-Label Notifications for Clients",
        description:
          "When clients receive emails regarding project approvals or invoices, they come from your agency's name, logo, and domain.",
        points: [
          "Custom SMTP server support for complete domain alignment",
          "Customizable email headers, logos, and button colors",
          "Direct login links embedded in each alert",
          "Zero EidonCore branding visible to clients",
        ],
        image: "/images/26-messaging-project-channels-and-dms.webp",
      },
    ],
    bentoCards: [
      {
        icon: <Bell size={20} className="text-amber-500" />,
        title: "Activity Center",
        description: "Unified drop-down menu showing real-time event updates.",
      },
      {
        icon: <SlidersHorizontal size={20} className="text-[#3F72AF]" />,
        title: "Granular Controls",
        description: "Fine-tune alerts by project, role, or notification channel.",
      },
      {
        icon: <Clock size={20} className="text-emerald-600" />,
        title: "Daily Digest",
        description: "Consolidated morning summary of what requires attention.",
      },
      {
        icon: <Lock size={20} className="text-purple-600" />,
        title: "Quiet Hours",
        description: "Mute non-urgent notifications outside of business hours.",
      },
      {
        icon: <Palette size={20} className="text-rose-600" />,
        title: "Branded Emails",
        description: "All client notifications carry your logo and color styling.",
      },
      {
        icon: <Send size={20} className="text-indigo-600" />,
        title: "Slack Webhooks",
        description: "Route alerts directly into corresponding team channels.",
      },
    ],
  },

  security: {
    name: "Security & Compliance",
    eyebrow: "Enterprise-Grade Protection",
    title: "Bank-Grade Encryption and Total Tenant Isolation",
    description:
      "Enterprise security built from the ground up: AES-256 encryption at rest, TLS 1.3 in transit, role-based access controls, and strict tenant isolation.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Security" },
    ],
    stats: [
      { value: "AES-256", label: "Database Encryption" },
      { value: "Isolated", label: "Multi-Tenant Data" },
      { value: "OAuth 2.1", label: "PKCE AI Auth" },
      { value: "2FA", label: "Hardware & App Auth" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Data Protection",
        title: "Cryptographic Protection at Every Layer",
        description:
          "All data is encrypted in transit using TLS 1.3 with modern cipher suites and encrypted at rest with military-grade AES-256 standards.",
        points: [
          "Strict row-level database tenant isolation",
          "Automated encrypted daily database snapshots",
          "DDoS mitigation and automated rate-limiting via Cloudflare",
          "PCI-DSS Level 1 payment compliance via Stripe",
        ],
        image: "/images/08-crm-org-detail-steven-losada-settings.webp",
      },
      {
        idx: "02",
        eyebrow: "Identity & Access",
        title: "Two-Factor Authentication & Granular Roles",
        description:
          "Protect agency accounts with 2FA support. Assign fine-grained roles (Owner, Admin, Project Manager, Member, Client) ensuring least-privilege access.",
        points: [
          "TOTP Two-Factor Authentication (Google Authenticator, 1Password)",
          "Single Sign-On (SSO) for Enterprise plans",
          "Session management and remote device revocation",
          "Role-based privilege boundaries on all API calls",
        ],
        image: "/images/25-team-directory-members-list.webp",
      },
      {
        idx: "03",
        eyebrow: "Audit & Governance",
        title: "Immutable Audit Trails for Every Action",
        description:
          "Know who did what, when, and from where. Every invoice modification, team deletion, permission change, and AI prompt is logged in immutable audit records.",
        points: [
          "Complete timestamped audit log exportable to CSV/JSON",
          "IP address and user agent tracking on critical mutations",
          "GDPR & CCPA compliance tools (Right to be Forgotten)",
          "OAuth 2.1 PKCE security for all API and MCP tokens",
        ],
        image: "/images/02-dashboard-command-palette-modal.webp",
      },
    ],
    bentoCards: [
      {
        icon: <Shield size={20} className="text-emerald-600" />,
        title: "AES-256 Storage",
        description: "Zero plain-text storage of sensitive data or credentials.",
      },
      {
        icon: <Key size={20} className="text-blue-600" />,
        title: "2FA Enforcement",
        description: "Require two-factor authentication across your entire agency.",
      },
      {
        icon: <Lock size={20} className="text-amber-600" />,
        title: "Tenant Isolation",
        description: "Multi-tenant architecture ensuring no cross-workspace access.",
      },
      {
        icon: <CheckCircle2 size={20} className="text-indigo-600" />,
        title: "OAuth 2.1 & PKCE",
        description: "Scoped token authentication with automatic rotation for AI tools.",
      },
      {
        icon: <Eye size={20} className="text-purple-600" />,
        title: "Audit Logging",
        description: "Track all administrative actions with timestamped logs.",
      },
      {
        icon: <Globe size={20} className="text-teal-600" />,
        title: "Privacy-First Controls",
        description: "Built-in data export, deletion, and consent mechanisms.",
      },
    ],
  },

  team: {
    name: "Team Management",
    eyebrow: "Workforce Orchestration",
    title: "Manage Your Agency Team & Roles Without Per-Seat Fees",
    description:
      "We provide role-based agency team management for designers, developers, account managers, and contractors with 5 permission levels and zero per-seat fees.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Team" },
    ],
    stats: [
      { value: "Flat", label: "Agency Tier Pricing" },
      { value: "$0", label: "Per-User Penalties" },
      { value: "5", label: "Granular Permission Roles" },
      { value: "100", suffix: "%", label: "Workload Visibility" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Role-Based Permissions",
        title: "Five Distinct Roles For Seamless Operations",
        description:
          "Easily assign team members to pre-configured security roles: Owner, Admin, Project Manager, Member, and Contractor - keeping financials private from contractors.",
        points: [
          "Financial visibility locked to Owners and Admins only",
          "Project Managers limited to their assigned projects",
          "Contractors see only their assigned task checklists",
          "Instant one-click role upgrades or revocations",
        ],
        image: "/images/25-team-directory-members-list.webp",
      },
      {
        idx: "02",
        eyebrow: "Capacity & Workload",
        title: "Balance Agency Workloads & Prevent Burnout",
        description:
          "View current task loads across all team members in a single dashboard. See who has bandwidth for a new client project and who is over-allocated.",
        points: [
          "Visual workload distribution bars across team members",
          "Real-time task count and active timer tracking",
          "Vacation and out-of-office scheduling",
          "Project reassignment in two clicks",
        ],
        image: "/images/21-tasks-team-workload-capacity-allocation.webp",
      },
      {
        idx: "03",
        eyebrow: "Collaborative Directory",
        title: "Centralized Team Directory and Profiles",
        description:
          "Store contact details, job titles, hourly billing rates, and assigned departments. Maintain clean records of everyone contributing to your agency.",
        points: [
          "Custom hourly billing rate vs internal cost rate",
          "Department tags: Design, Engineering, Growth, Ops",
          "Fast email invitations with custom onboarding messages",
          "Audit history of all team contributions",
        ],
        image: "/images/08-crm-org-detail-steven-losada-settings.webp",
      },
    ],
    bentoCards: [
      {
        icon: <Users2 size={20} className="text-blue-600" />,
        title: "Flat Pricing",
        description: "Grow your agency team without paying per-seat software fees.",
      },
      {
        icon: <Shield size={20} className="text-emerald-600" />,
        title: "Financial Privacy",
        description: "Contractors only see task details, never invoices or revenue.",
      },
      {
        icon: <Clock size={20} className="text-amber-600" />,
        title: "Workload Cockpit",
        description: "Spot over-allocated teammates before deadlines slip.",
      },
      {
        icon: <SlidersHorizontal size={20} className="text-purple-600" />,
        title: "Custom Rates",
        description: "Set different internal cost and client billing rates per member.",
      },
      {
        icon: <Send size={20} className="text-indigo-600" />,
        title: "1-Click Invites",
        description: "Send instant email invitations to new hires and freelancers.",
      },
      {
        icon: <Lock size={20} className="text-rose-600" />,
        title: "Session Control",
        description: "Administrators can terminate team sessions anytime.",
      },
    ],
  },

  files: {
    name: "File Management",
    eyebrow: "Centralized Agency Storage",
    title: "Asset Vaults, Versioning & Client Deliverable Sharing",
    description:
      "Keep all project assets, design files, contracts, and brand kits organized in one secure cloud repository. Share files with clients securely with password protection.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Files" },
    ],
    stats: [
      { value: "100", suffix: " GB", label: "Cloud Storage on Enterprise" },
      { value: "100", suffix: "%", label: "Secure Client Access" },
      { value: "Zero", label: "Expired WeTransfer Links" },
      { value: "Full", label: "Version History Tracking" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Project-Linked Storage",
        title: "Files Organized By Project and Client",
        description:
          "Every project has an integrated files tab. Assets uploaded to tasks, chat channels, or deliverables automatically index into the project file repository.",
        points: [
          "Folder hierarchy with drag-and-drop organization",
          "Rich previews for PNG, JPG, WebP, PDF, and video formats",
          "File size up to 25 MB per upload on Pro and 50 MB on Enterprise",
          "Tagging by deliverable stage (Draft, Review, Final)",
        ],
        image: "/images/13-projects-internal-tasks-overview-details.webp",
      },
      {
        idx: "02",
        eyebrow: "Secure Client Delivery",
        title: "Deliver Assets via Branded Client Portal",
        description:
          "Provide clients with clean download galleries directly inside their white-label portal. No broken Dropbox links or messy Google Drive permission requests.",
        points: [
          "Client-visible toggle preventing accidental leaks of raw source files",
          "Download tracking to verify when clients retrieve deliverables",
          "Branded download pages with agency watermark options",
          "Version history preventing accidental file overwrites",
        ],
        image: "/images/24-offerings-digital-products-catalog-grid.webp",
      },
      {
        idx: "03",
        eyebrow: "Public Share Links",
        title: "Expiring Links with Password Protection",
        description:
          "Share large files with external partners or clients without requiring an account. Set expiration dates and optional passcodes for maximum confidentiality.",
        points: [
          "Public secure URL generation with single-click copy",
          "Optional passcode protection on sensitive links",
          "Auto-expiration after 24 hours, 7 days, or 30 days",
          "Encrypted S3-compatible cloud storage architecture",
        ],
        image: "/images/16-projects-living-with-lolo-project-view.webp",
      },
    ],
    bentoCards: [
      {
        icon: <Folder size={20} className="text-amber-500" />,
        title: "Folder Hierarchy",
        description: "Organize raw assets, fonts, brand kits, and final deliverables.",
      },
      {
        icon: <Lock size={20} className="text-emerald-600" />,
        title: "Access Controls",
        description: "Tag files as internal-only or client-visible with one click.",
      },
      {
        icon: <Eye size={20} className="text-blue-600" />,
        title: "In-Browser Preview",
        description: "Preview PDFs, high-res images, and video clips without downloading.",
      },
      {
        icon: <Clock size={20} className="text-purple-600" />,
        title: "Version History",
        description: "Roll back to previous file revisions whenever needed.",
      },
      {
        icon: <Sparkles size={20} className="text-indigo-600" />,
        title: "AI Asset Search",
        description: "Find files by querying project context or client name.",
      },
      {
        icon: <Shield size={20} className="text-rose-600" />,
        title: "Encrypted Storage",
        description: "All assets stored with AES-256 cloud encryption at rest.",
      },
    ],
  },

  "intake-forms": {
    name: "Intake Forms",
    eyebrow: "Automated Client Onboarding",
    title: "Capture Leads & Onboard Clients on Autopilot",
    description:
      "Create beautiful, high-converting intake forms with conditional logic, file uploads, and auto-conversion into active CRM deals, clients, or tasks.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Intake Forms" },
    ],
    stats: [
      { value: "3.8", suffix: "x", label: "Higher Form Completion" },
      { value: "100", suffix: "%", label: "Customizable Fields" },
      { value: "Instant", label: "CRM & Task Generation" },
      { value: "0", label: "Typeform Fee Required" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Drag-and-Drop Builder",
        title: "Build Forms That Look Beautiful on Every Device",
        description:
          "Design multi-step questionnaires with short answers, long text, dropdowns, date pickers, budget ranges, and drag-and-drop file upload fields.",
        points: [
          "Conditional branching logic to show/hide follow-up questions",
          "File upload fields for briefs, brand assets, and references",
          "Custom welcome splash screens and thank-you confirmation pages",
          "Embed on your website or share as a standalone branded link",
        ],
        image: "/images/04-crm-organizations-list-table-view.webp",
      },
      {
        idx: "02",
        eyebrow: "Auto-Conversion Engine",
        title: "Turn Form Submissions Into Projects Instantly",
        description:
          "When a prospect submits your intake form, EidonCore can automatically create a CRM lead, spin up an active project, or assign onboarding tasks to team members.",
        points: [
          "Map form answers directly to client CRM profile fields",
          "Create task cards populated with client answers",
          "Trigger Slack notifications and welcome emails automatically",
          "Zero manual data entry between lead capture and project kickoff",
        ],
        image: "/images/07-crm-org-detail-steven-losada-overview.webp",
      },
      {
        idx: "03",
        eyebrow: "White-Label Experience",
        title: "Your Brand, Your Typography, Your Colors",
        description:
          "Forms carry your agency branding and custom domain. Clients experience a polished, cohesive onboarding flow from the very first click.",
        points: [
          "Hosted on your custom agency CNAME domain",
          "Custom primary colors, fonts, and company logo",
          "Embeddable iframe or full-page popup widget",
          "Spam protection and honeypot validation built in",
        ],
        image: "/images/08-crm-org-detail-steven-losada-settings.webp",
      },
    ],
    bentoCards: [
      {
        icon: <ClipboardList size={20} className="text-pink-600" />,
        title: "Conditional Logic",
        description: "Display relevant questions based on selected budget or service.",
      },
      {
        icon: <Workflow size={20} className="text-[#3F72AF]" />,
        title: "Auto-Task Creation",
        description: "Converts form submissions directly into actionable task cards.",
      },
      {
        icon: <Folder size={20} className="text-amber-600" />,
        title: "Direct File Uploads",
        description: "Collect client brand guidelines and project briefs securely.",
      },
      {
        icon: <Palette size={20} className="text-purple-600" />,
        title: "Custom Styling",
        description: "Match your agency typography and color palette flawlessly.",
      },
      {
        icon: <Send size={20} className="text-emerald-600" />,
        title: "Embed Anywhere",
        description: "Embed via clean iframe on Webflow, Framer, or WordPress.",
      },
      {
        icon: <Sparkles size={20} className="text-indigo-600" />,
        title: "AI Question Generator",
        description: "Generate tailored intake questions for any agency niche.",
      },
    ],
  },

  "white-label": {
    name: "White-Label & Domains",
    eyebrow: "Agency Brand Sovereignty",
    title: "Your Brand Front and Center. Zero EidonCore Mentions.",
    description:
      "Run your client portal under portal.youragency.com. Customize logos, brand color schemes, login screens, email SMTP, and invoice templates.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "White-Label" },
    ],
    stats: [
      { value: "100", suffix: "%", label: "Your Agency Brand" },
      { value: "CNAME", label: "Custom Domain Routing" },
      { value: "SSL", label: "Automated SSL Certificate" },
      { value: "SMTP", label: "Custom Email Domain" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Custom Domain CNAME",
        title: "Host Everything Under Your Own Agency URL",
        description:
          "Map any subdomain like portal.youragency.com or clients.youragency.com. EidonCore automatically provisions and renews SSL certificates at zero cost.",
        points: [
          "Custom CNAME DNS record setup in under 5 minutes",
          "Automated Let's Encrypt SSL certificate generation",
          "Clients visit your URL and see your favicon and page title",
          "Zero 'Powered by' badges or EidonCore watermarks",
        ],
        image: "/images/08-crm-org-detail-steven-losada-settings.webp",
      },
      {
        idx: "02",
        eyebrow: "Custom Email SMTP",
        title: "Send All Client Alerts From yourname@youragency.com",
        description:
          "Connect your Google Workspace, SendGrid, or custom SMTP server. All invoices, invitations, and milestone notifications originate from your company email.",
        points: [
          "Custom SMTP host, port, and authentication credentials",
          "DKIM and SPF verification for maximum inbox deliverability",
          "Branded email templates matching your portal style",
          "Direct reply-to routing back to your team inbox",
        ],
        image: "/images/07-crm-org-detail-steven-losada-overview.webp",
      },
      {
        idx: "03",
        eyebrow: "Visual Theme Engine",
        title: "Tailor Every Color, Logo, and Font",
        description:
          "Upload your primary dark/light logos, app icon, custom accent color, and typography. The entire client portal renders in your brand aesthetic.",
        points: [
          "Light and dark logo variations with auto-contrast detection",
          "Custom hex color accents for buttons, tabs, and active states",
          "Bespoke login page wallpaper and welcome messaging",
          "Branded invoice PDFs and contract signature certificates",
        ],
        image: "/images/01-dashboard-myday-flightdeck-overview.webp",
      },
    ],
    bentoCards: [
      {
        icon: <Palette size={20} className="text-fuchsia-600" />,
        title: "Bespoke Palette",
        description: "Infuse your primary and secondary brand colors everywhere.",
      },
      {
        icon: <Globe size={20} className="text-blue-600" />,
        title: "Custom Domain",
        description: "Run your portal entirely on portal.youragency.com.",
      },
      {
        icon: <Shield size={20} className="text-emerald-600" />,
        title: "Free SSL Certs",
        description: "Automatic TLS/SSL certificate provisioning and renewals.",
      },
      {
        icon: <Send size={20} className="text-indigo-600" />,
        title: "Custom SMTP",
        description: "Send transactional emails from your own domain address.",
      },
      {
        icon: <FileText size={20} className="text-amber-600" />,
        title: "Branded Invoices",
        description: "Clean invoice PDFs with your corporate address and VAT ID.",
      },
      {
        icon: <Sparkles size={20} className="text-purple-600" />,
        title: "Total Brand Removal",
        description: "Clients will believe you spent $50,000 building custom software.",
      },
    ],
  },

  "digital-products": {
    name: "Digital Products",
    eyebrow: "Passive Agency Revenue",
    title: "Sell Digital Downloads, Templates & Design Assets",
    description:
      "Monetize agency IP by selling Figma kits, Notion templates, code boilerplates, and creative assets directly to your audience with automated delivery.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Digital Products" },
    ],
    stats: [
      { value: "100", suffix: "%", label: "Automated Delivery" },
      { value: "$0", label: "Gumroad 10% Cut" },
      { value: "Instant", label: "Stripe Payouts" },
      { value: "Secure", label: "Expiring Download Links" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Instant Storefront",
        title: "Sell Agency Assets Without Paying 10% Marketplace Fees",
        description:
          "Launch digital product checkout pages in minutes. Upload ZIP files, Figma templates, or video courses and let EidonCore handle payment and instant fulfillment.",
        points: [
          "Zero platform marketplace fees - you keep 100% minus Stripe fees",
          "Automated expiring download links prevent unauthorized file sharing",
          "License key generation and validation for software tools",
          "Pay-what-you-want and discount coupon code support",
        ],
        image: "/images/24-offerings-digital-products-catalog-grid.webp",
      },
      {
        idx: "02",
        eyebrow: "Automated Fulfillment",
        title: "Immediate Receipt & Download Emails",
        description:
          "Buyers receive branded confirmation emails containing their secure download links and tax receipts seconds after successful checkout.",
        points: [
          "Download link generation with customizable max download counts",
          "Customer library inside their client account for redownloads",
          "Automated invoice and VAT/GST receipt generation",
          "Cross-sell agency services to digital product buyers",
        ],
        image: "/images/23-offerings-services-catalog-grid.webp",
      },
      {
        idx: "03",
        eyebrow: "Stripe Powered",
        title: "Direct Payouts Straight to Your Bank",
        description:
          "Transactions process through your own connected Stripe account. Funds settle directly into your bank account with no payout holds or escrow delays.",
        points: [
          "Supports credit cards, Apple Pay, Google Pay, and Klarna",
          "Real-time revenue tracking and buyer analytics",
          "Multi-currency conversion for international buyers",
          "Automatic refund and chargeback management",
        ],
        image: "/images/31-invoicing-invoice-detail-inv-00043-paid.webp",
      },
    ],
    bentoCards: [
      {
        icon: <Package size={20} className="text-emerald-600" />,
        title: "Zero Revenue Cut",
        description: "Say goodbye to marketplaces keeping 10-15% of your product sales.",
      },
      {
        icon: <Lock size={20} className="text-blue-600" />,
        title: "Expiring Links",
        description: "Protect intellectual property with single-use download links.",
      },
      {
        icon: <DollarSign size={20} className="text-amber-600" />,
        title: "Coupon Codes",
        description: "Run promotional discount campaigns and bundle sales.",
      },
      {
        icon: <Receipt size={20} className="text-purple-600" />,
        title: "Automatic Invoicing",
        description: "Compliant PDF sales receipts sent immediately to buyers.",
      },
      {
        icon: <Users size={20} className="text-indigo-600" />,
        title: "Lead Generation",
        description: "Convert digital product customers into high-ticket agency retainers.",
      },
      {
        icon: <Sparkles size={20} className="text-rose-600" />,
        title: "License Keys",
        description: "Auto-generate software activation keys upon purchase.",
      },
    ],
  },

  dashboard: {
    name: "Dashboard",
    eyebrow: "Agency Command Cockpit",
    title: "Every Key Metric and Action Item in One Screen",
    description:
      "Start your workday with instant clarity. See active projects, overdue deliverables, monthly revenue run-rate, team time logs, and recent client activity.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Dashboard" },
    ],
    stats: [
      { value: "360", suffix: "°", label: "Agency Visibility" },
      { value: "0", label: "Spreadsheet Toggling" },
      { value: "Real-Time", label: "Activity Stream" },
      { value: "<100", suffix: "ms", label: "Loading Speed" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Executive KPIs",
        title: "Revenue, Active Retainers & Cash Flow",
        description:
          "Track gross revenue collected this month, outstanding receivables, open project counts, and team billable utilization in top-level metric tiles.",
        points: [
          "Monthly recurring revenue (MRR) and cash flow trends",
          "Overdue invoice alerts requiring immediate follow-up",
          "Active project health indicators (On Track vs. At Risk)",
          "Real-time currency localization for international agencies",
        ],
        image: "/images/01-dashboard-myday-flightdeck-overview.webp",
      },
      {
        idx: "02",
        eyebrow: "Activity Timeline",
        title: "Live Pulse of Everything Happening in Your Agency",
        description:
          "Watch work unfold in real time. See team task completions, client portal comments, invoice payments, and proposal views as they happen.",
        points: [
          "Chronological agency-wide activity feed",
          "Filter by project, team member, or client",
          "One-click jump to inspect any referenced task or invoice",
          "Real-time websocket updates with zero manual page refreshing",
        ],
        image: "/images/03-dashboard-flightdeck-launch-window-agenda.webp",
      },
      {
        idx: "03",
        eyebrow: "Action Priority Queue",
        title: "Never Let An Urgent Deliverable Fall Through",
        description:
          "The priority action widget surfaces tasks due today, pending client approvals, and unresolved support tickets so your team always knows what to tackle first.",
        points: [
          "Tasks due today and overdue items highlighted in red",
          "Client approvals waiting for team review",
          "Unassigned customer support tickets",
          "Quick-action buttons to create projects, tasks, or invoices",
        ],
        image: "/images/33-reports-workspace-overview-at-a-glance.webp",
      },
    ],
    bentoCards: [
      {
        icon: <Gauge size={20} className="text-[#3F72AF]" />,
        title: "Quick KPI Tiles",
        description: "Monitor monthly billings, outstanding balances, and active clients.",
      },
      {
        icon: <Clock size={20} className="text-emerald-600" />,
        title: "Due Today Feed",
        description: "Keep teams focused on items that must ship before 5 PM.",
      },
      {
        icon: <ActivityIcon size={20} className="text-indigo-600" />,
        title: "Live Activity",
        description: "Real-time updates on comments, uploads, and payments.",
      },
      {
        icon: <DollarSign size={20} className="text-amber-600" />,
        title: "Cash Flow Chart",
        description: "Interactive visual charts showing monthly inflow vs aging bills.",
      },
      {
        icon: <Sparkles size={20} className="text-purple-600" />,
        title: "AI Daily Brief",
        description: "Wake up to an AI summary of what was completed yesterday.",
      },
      {
        icon: <Zap size={20} className="text-rose-600" />,
        title: "Quick Create",
        description: "Spawn new tasks, projects, or invoices with 1 keyboard shortcut.",
      },
    ],
  },

  integrations: {
    name: "Integrations",
    eyebrow: "Connected Ecosystem",
    title: "Connect EidonCore With Your Existing Tech Stack",
    description:
      "Integrate seamlessly with Stripe, Slack, Zapier, Webhooks, Google Workspace, and GitHub. Sync notifications, automate billing, and streamline workflows.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Integrations" },
    ],
    stats: [
      { value: "50", suffix: "+", label: "Supported Integrations" },
      { value: "REST", label: "Comprehensive JSON API" },
      { value: "Webhooks", label: "Real-Time Event Streams" },
      { value: "Real-Time", label: "Webhook Event Delivery" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Payment & Finance",
        title: "Stripe & Global Payment Gateways",
        description:
          "Connect your Stripe account with 1 click. Accept credit cards, Apple Pay, Google Pay, and bank transfers with instant invoice status reconciliation.",
        points: [
          "Direct Stripe Connect integration with zero merchant markup",
          "Automated reconciliation of invoice balances upon payment",
          "Customer portal integration for updating credit cards on file",
          "Full multi-currency support covering 135+ international currencies",
        ],
        image: "/images/02-dashboard-command-palette-modal.webp",
      },
      {
        idx: "02",
        eyebrow: "Team Communication",
        title: "Slack & Microsoft Teams Sync",
        description:
          "Send instant alerts to dedicated Slack channels whenever an invoice is paid, a new lead submits an intake form, or a milestone is completed.",
        points: [
          "Interactive Slack notifications with quick-action buttons",
          "Configurable channel routing per client or project",
          "Daily morning digest posted directly into team channels",
          "Support ticket alerts for rapid SLA resolution",
        ],
        image: "/images/26-messaging-project-channels-and-dms.webp",
      },
      {
        idx: "03",
        eyebrow: "Developer Extensibility",
        title: "REST APIs & Outbound HMAC Webhooks",
        description:
          "Build custom internal tools or connect with Zapier and Make.com using our developer-friendly REST API and cryptographic webhooks.",
        points: [
          "REST API with comprehensive Swagger/OpenAPI documentation",
          "HMAC-SHA256 signed webhook payloads for tamper-proof security",
          "API keys with granular read/write permission scopes",
          "Full MCP (Model Context Protocol) compliance for AI assistants",
        ],
        image: "/images/12-projects-internal-tasks-sidebar-expanded.webp",
      },
    ],
    bentoCards: [
      {
        icon: <Receipt size={20} className="text-purple-600" />,
        title: "Stripe Connect",
        description: "Process credit cards and retainers with zero merchant markup.",
      },
      {
        icon: <Send size={20} className="text-emerald-600" />,
        title: "Slack Channels",
        description: "Stream agency notifications into your existing team workspace.",
      },
      {
        icon: <Workflow size={20} className="text-amber-500" />,
        title: "Zapier & Make",
        description: "Connect 5,000+ web applications via pre-built webhook recipes.",
      },
      {
        icon: <Bot size={20} className="text-indigo-600" />,
        title: "Model Context Protocol",
        description: "Native protocol for connecting Cursor, Windsurf, and Claude.",
      },
      {
        icon: <Shield size={20} className="text-blue-600" />,
        title: "Secure Webhooks",
        description: "Real-time cryptographic webhook events with retry logic.",
      },
      {
        icon: <Key size={20} className="text-rose-600" />,
        title: "Developer API",
        description: "Complete REST API access to automate every internal system.",
      },
    ],
  },

  tickets: {
    name: "Support Tickets",
    eyebrow: "Client Helpdesk & SLAs",
    title: "Client Support Tickets With SLA Prioritization",
    description:
      "Replace messy email support with an organized ticketing system. Clients submit tickets in their portal, team members resolve with SLA clocks, and issues get tracked.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/features/" },
      { label: "Tickets" },
    ],
    stats: [
      { value: "2.4", suffix: "x", label: "Faster Resolution Time" },
      { value: "100", suffix: "%", label: "SLA Accountability" },
      { value: "0", label: "Zendesk Monthly Fees" },
      { value: "Portal", label: "Integrated Client Submission" },
    ],
    features: [
      {
        idx: "01",
        eyebrow: "Client Portal Helpdesk",
        title: "Clients Submit Issues In Their Branded Portal",
        description:
          "Clients file support tickets with priority tags, categorizations, and file attachments without ever sending fragmented emails or WhatsApp messages.",
        points: [
          "Ticket form embedded directly in client white-label portal",
          "File attachments with screenshot and video recording uploads",
          "Clients view real-time status: Open, In Progress, and Resolved",
          "Automated email updates when team post responses",
        ],
        image: "/images/27-tickets-support-inbox-table-view.webp",
      },
      {
        idx: "02",
        eyebrow: "SLA Prioritization",
        title: "Priority Queues & Response Time Clocks",
        description:
          "Tag tickets as Urgent, High, Medium, or Low. SLA timers keep team members accountable so high-value retainer clients never wait on answers.",
        points: [
          "SLA response and resolution countdown timers",
          "Automatic ticket routing based on client tier or topic",
          "Internal team notes invisible to clients",
          "Canned response templates for frequent client questions",
        ],
        image: "/images/28-tickets-support-inbox-active-queue-1.webp",
      },
      {
        idx: "03",
        eyebrow: "Task Conversion",
        title: "Convert Complex Tickets to Project Tasks in 1 Click",
        description:
          "When a support ticket requires significant engineering or design work, convert it instantly into an active project task with full context preserved.",
        points: [
          "1-click conversion to task board cards",
          "Preserves original client description and file attachments",
          "Ticket automatically updates when corresponding task is resolved",
          "Tracks billable time spent resolving customer support requests",
        ],
        image: "/images/35-reports-support-response-times-and-sla.webp",
      },
    ],
    bentoCards: [
      {
        icon: <LifeBuoy size={20} className="text-rose-600" />,
        title: "Portal Helpdesk",
        description: "Clients track and submit tickets directly inside their portal.",
      },
      {
        icon: <Clock size={20} className="text-amber-500" />,
        title: "SLA Countdown",
        description: "Keep teams accountable to client contract response SLAs.",
      },
      {
        icon: <Lock size={20} className="text-blue-600" />,
        title: "Internal Notes",
        description: "Collaborate privately on tickets before sending client replies.",
      },
      {
        icon: <Workflow size={20} className="text-[#3F72AF]" />,
        title: "Convert to Task",
        description: "Elevate bug reports into project development sprint tasks.",
      },
      {
        icon: <Sparkles size={20} className="text-indigo-600" />,
        title: "AI Response Assist",
        description: "Draft helpful, polite replies to client questions in seconds.",
      },
      {
        icon: <BarChart3 size={20} className="text-emerald-600" />,
        title: "Ticket Analytics",
        description: "Measure average first-response time and total resolution hours.",
      },
    ],
  },
};

function ActivityIcon(props: { size?: number; className?: string }) {
  return (
    <svg
      width={props.size || 20}
      height={props.size || 20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}

