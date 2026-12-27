"use client";

import React from "react";
import Link from "next/link";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";
import UseCaseFeatureRows from "@/components/UseCaseFeatureRows";
import UseCaseComparison from "@/components/UseCaseComparison";
import ResearchCharts, { ResearchChartCard } from "@/components/ResearchCharts";
import RetainerDoodle from "@/components/doodles/RetainerDoodle";

const linkClass = "font-semibold text-[#2F5F96] hover:underline";

function Source({ href, name, children }: { href: string; name: string; children: React.ReactNode }) {
  return (
    <>
      Source:{" "}
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {name}
      </a>
      {children}
    </>
  );
}

/** The study's result as one full sentence that names its source. */
function Finding({ children }: { children: React.ReactNode }) {
  return <span className="block mb-2 font-medium text-[#0F172A]">{children}</span>;
}

export default function SeoAgenciesPage() {
  return (
    <UseCasePageTemplate
      slug="seo-agencies"
      eyebrow="SEO Agencies"
      title="SEO Agency Management Software for Retainers, Audits and Reports"
      description="Your SEO tools show what to fix. EidonCore runs everything around that work: the retainer, the monthly tasks, the hours, the client's approvals, the report and the invoice."
      dateModified="2026-12-28"
      takeaways={[
        "Sell audits as one-time services and SEO retainers as monthly plans, each with its own hours or number of tasks.",
        "Hours come off the client's retainer as your team logs them, with alerts at 80% and 100%.",
        "You pay a flat price: free for 2 team members, $79 a month for 15, or $199 a month for unlimited.",
        "EidonCore works alongside Ahrefs, Semrush or Search Console. It doesn't track rankings or crawl sites.",
      ]}
      cardsHeading="Built for the Monthly Rhythm of SEO Work"
      cardsSubheading="Every client needs technical fixes, content, links and a report, all in the same month. These parts keep that from living in six spreadsheets."
      cards={[
        {
          title: "Lists for Technical, Content and Links",
          description: "Give each kind of work its own list and statuses. A crawl fix and a blog post don't have to follow the same steps.",
        },
        {
          title: "Audits From a Template",
          description: "Save your audit checklist as a project template. The next client starts with the same milestones, lists and tasks already in place.",
        },
        {
          title: "Content Approved in the Portal",
          description: "Send an article or a page draft for approval. The client approves it or asks for changes, and you can see how long it's been waiting.",
        },
        {
          title: "A Monthly Report in Plain Words",
          description: "AI drafts a summary of last month's work from your records. Add your ranking and traffic figures, check it, then share it with the client.",
        },
        {
          title: "Audit Findings Turned Into Tasks",
          description: "Connect Claude or Cursor and ask it to turn a list of findings into tasks. On Pro it can edit tasks and read the rest of your workspace.",
        },
        {
          title: "Profit by Client",
          description: "Compare what each client pays with the cost of your team's hours and expenses, so you can see which retainers need a new price.",
        },
      ]}
      customSection={
        <>
          <UseCaseFeatureRows
            rows={[
              {
                eyebrow: "Selling SEO",
                title: "Turn Your SEO Services Into Clear Packages",
                description:
                  "\"It depends\" is an honest answer to what SEO costs, but it's hard to buy. Put your audit and your monthly plans in a store with your own prices, so a client can see what they get.",
                points: [
                  "A starter template for an SEO audit, ready for your own price and scope",
                  "Two to four retainer tiers, sold monthly, quarterly or yearly",
                  "A limit on hours or tasks, such as four articles a month",
                  "An intake form for site access, goals and target pages after they buy",
                ],
                screen: {
                  moduleName: "Offerings & Services",
                  featureIndex: "01",
                  title: "SEO service catalog",
                  samples: {
                    services: {
                      filterLabel: "SEO",
                      items: [
                        {
                          title: "Technical SEO Audit",
                          description: "Crawl review, speed, indexing and a prioritized list of fixes.",
                          price: "$1,200",
                          badge: "One-time",
                        },
                        {
                          title: "Growth SEO Retainer",
                          description: "20 hours a month for fixes, content, links and a monthly report.",
                          price: "$2,000",
                          period: "/mo",
                          badge: "Recurring",
                        },
                        { title: "Local SEO Plan", description: "", price: "", badge: "Recurring" },
                        { title: "Content Pack: 4 Articles", description: "", price: "", badge: "Recurring" },
                      ],
                    },
                  },
                },
              },
              {
                eyebrow: "Doing the Work",
                title: "Show Clients Progress Before the Rankings Move",
                description:
                  "SEO takes months, and a quiet month makes clients nervous. Split the work into milestones they can follow in their portal, so they see what's finished even while the results are still building.",
                points: [
                  "Milestones for the audit, the fixes and the first content",
                  "Tasks marked as shared or internal, so clients see only what you choose",
                  "Milestones and files sent to the client for approval",
                  "Project updates with tasks done and milestone progress filled in for you",
                ],
                screen: {
                  moduleName: "Projects",
                  featureIndex: "02",
                  title: "SEO project milestones",
                  samples: {
                    milestones: [
                      { title: "Technical Audit", description: "Crawl, indexing and speed checks, with fixes ranked by impact" },
                      { title: "On-Page Fixes", description: "Titles, internal links and schema on the ten most valuable pages" },
                      { title: "Content Plan & First Articles", description: "Topic map, four briefs and two drafts for client approval" },
                    ],
                  },
                },
              },
              {
                eyebrow: "Protecting the Retainer",
                title: "Know Where the Hours Went Before the Invoice Goes Out",
                description:
                  "One \"quick question\" about a migration can use up a week of the retainer. When time is logged against the task, you see it as it happens and not at the end of the month.",
                points: [
                  "Logged hours come off the client's monthly allowance",
                  "Alerts when a client has used 80% and 100% of their hours",
                  "Extra hours billed at the overtime rate you set",
                  "Unused hours that expire or carry over, whichever you agreed",
                ],
                screen: {
                  moduleName: "Projects",
                  featureIndex: "03",
                  title: "SEO time tracking",
                  samples: {
                    timeEntryTasks: [
                      "Fix redirect chains after migration",
                      "Brief: local service pages",
                      "Internal links for top ten pages",
                      "Monthly report and client call",
                    ],
                  },
                },
              },
            ]}
          />
          <ResearchCharts
            heading="What the Research Says About Selling SEO"
            description="Three published studies, and what each one means for how you run your agency."
            charts={[
              {
                title: "Most SEO providers charge a monthly retainer",
                measure: "How 439 SEO providers charge",
                max: 100,
                suffix: "%",
                rows: [
                  { label: "Monthly retainer", values: [78.2] },
                  { label: "Per project", values: [48.9] },
                  { label: "By the hour", values: [34.8] },
                ],
                meaning:
                  (
                  <>
                    <Finding>In an Ahrefs poll of 439 SEO providers, 78.2% charge a monthly retainer.</Finding>
                    It adds up to more than 100% because many charge in more than one way. Your software should handle a retainer and a one-time audit for the same client.
                  </>
                ),
                source: (
                  <Source href="https://ahrefs.com/blog/seo-pricing" name="Ahrefs, SEO pricing poll">
                    , published December 2023 and updated August 2024.
                  </Source>
                ),
              },
              {
                title: "Nearly two in three agencies charge under $1,000 a month",
                measure: "Monthly SEO retainers at 260 agencies",
                max: 50,
                suffix: "%",
                rows: [
                  { label: "Under $500", values: [30] },
                  { label: "$500 to $1,000", values: [34] },
                  { label: "$1,000 to $2,000", values: [20] },
                  { label: "$2,000 to $5,000", values: [13] },
                  { label: "Over $5,000", values: [2] },
                ],
                meaning: (
                  <>
                    <Finding>SE Ranking&apos;s SEO pricing study says 64% of agencies offer monthly retainers under $1,000.</Finding>
                    On a retainer that size, a few extra hours cost you real margin. Agree what&apos;s included, then count it as you go.
                  </>
                ),
                source: (
                  <Source href="https://seranking.com/blog/seo-pricing/" name="SE Ranking, SEO pricing survey">
                    , published December 2024. The $500 to $1,000 share is worked out from its totals, which are rounded.
                  </Source>
                ),
              },
              {
                title: "Google's top ten is mostly older pages",
                measure: "Share of top-ten pages by age, 1.3 million US keywords",
                series: ["2017 study", "2025 study"],
                max: 100,
                suffix: "%",
                rows: [
                  { label: "Under 1 year old", values: [22, 13.7] },
                  { label: "Over 3 years old", values: [59, 72.9] },
                ],
                meaning:
                  (
                  <>
                    <Finding>An Ahrefs study published in May 2025 found that 72.9% of top-ten pages are over 3 years old, up from 59% in its 2017 study.</Finding>
                    New content needs time, and clients get nervous while they wait. Show them the work that&apos;s finished, not only the rankings.
                  </>
                ),
                source: (
                  <Source href="https://ahrefs.com/blog/how-long-does-it-take-to-rank/" name="Ahrefs, How long does it take to rank">
                    , published May 2025. It says some of the change since 2017 may come from sampling.
                  </Source>
                ),
              },
            ]}
          />
          <RetainerDoodle />
          <UseCaseComparison
            tables={[
              {
                title: "SEO Agency Project Management Software vs. SEO Tools",
                description:
                  "These two get mixed up a lot, and most agencies need both. SEO tools look at the website. Agency software looks after the client, the work and the money.",
                head: ["The job", "EidonCore", "SEO tools (Ahrefs, Semrush, Search Console)"],
                rows: [
                  ["Track rankings, links and site errors", "No, keep your SEO tool", "Yes"],
                  ["Plan and assign the fixes", "Tasks, templates and time tracking", "Limited, and it depends on the tool"],
                  ["Get content approved by the client", "Approvals in the client portal", "Not their main job"],
                  ["Count retainer hours and overtime", "Counted as your team logs time", "Not their main job"],
                  ["Send proposals, invoices and take payment", "Yes, with recurring invoices on Pro", "Not their main job"],
                  ["Report to the client", "A written summary of the work, with your figures added", "Charts of rankings and traffic"],
                ],
              },
            ]}
          >
            <ResearchChartCard
              className="sm:p-8"
              chart={{
                title: "What Agency Software Costs an SEO Team of 5 or 15",
                measure: "One year of each plan at list price, billed yearly",
                series: ["5 people", "15 people"],
                max: 4498,
                prefix: "$",
                rows: [
                  { label: "SuiteDash Thrive", note: "flat, unlimited staff", values: [480, 480] },
                  { label: "Plutio Pro", note: "flat, up to 30 contributors", values: [490, 490] },
                  { label: "EidonCore Pro", note: "flat, up to 15 people", values: [799, 799], own: true },
                  { label: "ManyRequests Pro", note: "5 seats, then $12 a seat each month", values: [828, 2268] },
                  { label: "Teamwork.com Accelerate", note: "$24.99 a user each month", values: [1499, 4498] },
                ],
                meaning: (
                  <>
                    Agencies grow by adding writers and link builders, so check the price at the size you expect to be.
                    SuiteDash and Plutio cost less than our Pro plan, so compare what each one does as well as the price. Our{" "}
                    <Link href="/blog/agency-management-software-cost/" className={linkClass}>
                      guide to agency software costs
                    </Link>{" "}
                    goes through the details, and the{" "}
                    <Link href="/pricing/" className={linkClass}>
                      pricing page
                    </Link>{" "}
                    lists every EidonCore limit.
                  </>
                ),
                source: (
                  <>
                    Source: the pricing pages of{" "}
                    <a href="https://suitedash.com/pricing/" target="_blank" rel="noopener noreferrer" className={linkClass}>SuiteDash</a>,{" "}
                    <a href="https://www.plutio.com/pricing" target="_blank" rel="noopener noreferrer" className={linkClass}>Plutio</a>,{" "}
                    <a href="https://manyrequests.com/pricing" target="_blank" rel="noopener noreferrer" className={linkClass}>ManyRequests</a> and{" "}
                    <a href="https://www.teamwork.com/pricing/" target="_blank" rel="noopener noreferrer" className={linkClass}>Teamwork.com</a>, checked December 26, 2026.
                  </>
                ),
              }}
            />
          </UseCaseComparison>
        </>
      }
      relatedModules={[
        { label: "Services & Packages", href: "/services/", description: "Sell audits, retainers and content packs with your own prices." },
        { label: "Projects & Milestones", href: "/projects/", description: "Plan each client's work, track the budget and get stages approved." },
        { label: "Client Portal", href: "/portal/", description: "Give clients one place for approvals, reports, files and invoices." },
        { label: "Invoicing & Retainers", href: "/invoicing/", description: "Bill retainers, one-time audits and extra hours from one place." },
        { label: "Reports", href: "/reports/", description: "Follow profit, billable time and cash collected by client." },
        { label: "AI Workspace", href: "/ai-workspace/", description: "Connect Claude or Cursor to your tasks, projects and client records." },
      ]}
      relatedUseCases={{
        heading: "Do More Than SEO?",
        description: "These pages cover the other work your agency might take on.",
        links: [
          { label: "Marketing Agencies", href: "/use-cases/marketing-agencies/" },
          { label: "Web Design & WordPress Agencies", href: "/use-cases/web-design-agencies/" },
          { label: "Social Media Agencies", href: "/use-cases/social-media-agencies/" },
          { label: "Freelancers", href: "/use-cases/freelancers/" },
        ],
      }}
      faqs={[
        {
          q: "What is SEO agency management software?",
          a: "It's the system an SEO agency uses to run its clients, not their websites. It holds the proposals, retainers, tasks, hours, approvals, reports and invoices for each client. Ranking and crawl data still come from an SEO tool such as Ahrefs, Semrush or Google Search Console.",
        },
        {
          q: "Does EidonCore track keyword rankings?",
          a: "No. EidonCore doesn't track rankings, check backlinks or crawl websites, and it doesn't pull data from Search Console. You can upload the PDF or spreadsheet from your SEO tool to the client's project, and add the main figures to the monthly report.",
        },
        {
          q: "What is the best project management software for an SEO agency?",
          a: "It depends on what you want it to cover. If you only need tasks and deadlines, a general project tool will do. If you also want retainer hours, client approvals and invoices tied to the same work, look at agency software such as EidonCore, SuiteDash or Teamwork.com, and test it with one real client first.",
        },
        {
          q: "How does it handle monthly SEO retainers?",
          a: "You set the price and what it includes, such as 20 hours or four articles a month. Logged time comes off the allowance, and anything above it is billed at your overtime rate. If the plan is based on a number of tasks, new tasks stop at the limit until the client tops up or the next period starts.",
        },
        {
          q: "Can clients see reports under our own brand?",
          a: "Clients see their reports, approvals and invoices in a portal. Pro adds your logo and colors to client emails. Your own domain and the removal of EidonCore's name come with Enterprise.",
        },
        {
          q: "How much does EidonCore cost for an SEO agency?",
          a: "The Free plan covers 2 team members, 3 clients and 5 active projects. Pro is $79 a month, or $799 a year, for 15 team members, 50 clients and 100 active projects. Enterprise is $199 a month with no limit on any of those. Proposals, project templates, recurring invoices and client reports start on Pro, and every new workspace gets a 14-day Pro trial with no credit card.",
        },
      ]}
    />
  );
}
