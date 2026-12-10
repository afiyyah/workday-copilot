import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Mail, Phone } from "lucide-react";
import { Disclaimer } from "@/components/app/disclaimer";
import { NAV } from "@/components/app/nav";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — AI-Powered Workplace Productivity Assistant" },
      { name: "description", content: "One workspace for AI-powered emails, meeting notes, task planning, and wellbeing." },
      { property: "og:title", content: "Dashboard — AI-Powered Workplace Productivity Assistant" },
      { property: "og:description", content: "One workspace for AI-powered emails, meeting notes, task planning, and wellbeing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const tools = NAV.filter((n) => n.url !== "/");
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <section className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
        <div className="space-y-1.5">
          <p className="text-sm text-muted-foreground">Your workplace productivity assistant</p>
          <h1 className="text-2xl font-semibold tracking-tight">Make your workday more manageable</h1>
          <p className="max-w-xl text-sm text-muted-foreground">Use AI to handle everyday work, with wellbeing tools here when you need a pause.</p>
        </div>
        <Link to="/email" className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
          <Mail className="h-4 w-4" /> Start with an email
        </Link>
      </section>

      <section aria-labelledby="productivity-heading">
        <h2 id="productivity-heading" className="mb-3 text-sm font-semibold">AI productivity tools</h2>
        <div className="overflow-hidden rounded-lg border border-border">
          <div className="hidden grid-cols-[minmax(12rem,1.3fr)_minmax(14rem,2fr)_7rem_2rem] items-center gap-4 bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground sm:grid">
            <span>Tool</span><span>What it helps with</span><span>Available</span><span />
          </div>
          {tools.filter((tool) => tool.group === "Productivity").map((t) => (
            <ToolRow key={t.url} tool={t} />
          ))}
        </div>
      </section>

      <section aria-labelledby="assistants-heading">
        <h2 id="assistants-heading" className="mb-3 text-sm font-semibold">AI assistants</h2>
        <div className="overflow-hidden rounded-lg border border-border">
          <div className="hidden grid-cols-[minmax(12rem,1.3fr)_minmax(14rem,2fr)_7rem_2rem] items-center gap-4 bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground sm:grid">
            <span>Tool</span><span>What it helps with</span><span>Available</span><span />
          </div>
          {tools.filter((tool) => tool.group === "AI assistants").map((tool) => (
            <ToolRow key={tool.url} tool={tool} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wellbeing-heading">
        <h2 id="wellbeing-heading" className="mb-3 text-sm font-semibold">Wellbeing and self-care</h2>
        <div className="overflow-hidden rounded-lg border border-border">
          <div className="hidden grid-cols-[minmax(12rem,1.3fr)_minmax(14rem,2fr)_7rem_2rem] items-center gap-4 bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground sm:grid">
            <span>Tool</span><span>What it helps with</span><span>Available</span><span />
          </div>
          {tools.filter((tool) => tool.group === "Wellbeing").map((t) => (
            <ToolRow key={t.url} tool={t} />
          ))}
        </div>
      </section>

      <Link to="/help" className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted/40">
        <span className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-muted-foreground"><Phone className="h-4 w-4" /></span>
          <span><span className="block text-sm font-medium">Need to talk to someone?</span><span className="text-sm text-muted-foreground">Find trusted South African support services.</span></span>
        </span>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
      </Link>

      <Disclaimer />
    </div>
  );
}

function ToolRow({ tool }: { tool: (typeof NAV)[number] }) {
  const Icon = tool.icon;
  return (
    <Link
      to={tool.url}
      className="group flex min-w-0 items-start gap-3 border-t border-border px-4 py-3 transition-colors hover:bg-muted/40 sm:grid sm:grid-cols-[minmax(12rem,1.3fr)_minmax(14rem,2fr)_7rem_2rem] sm:items-center sm:gap-4"
    >
      <span className="flex min-w-0 flex-1 items-start gap-3 sm:items-center">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground"><Icon className="h-4 w-4" /></span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium">{tool.title}</span>
          <span className="mt-1 block text-sm text-muted-foreground sm:hidden">{tool.desc}</span>
        </span>
      </span>
      <span className="hidden text-sm text-muted-foreground sm:block">{tool.desc}</span>
      <span className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex"><Check className="h-3.5 w-3.5 text-emerald-600" /> Ready</span>
      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground sm:mt-0" />
    </Link>
  );
}
