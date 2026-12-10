import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { Disclaimer } from "@/components/app/disclaimer";
import { NAV } from "@/components/app/nav";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — AI Workplace Productivity Assistant" },
      { name: "description", content: "Automate emails, meeting summaries, task planning and research with AI." },
      { property: "og:title", content: "Dashboard — AI Workplace Productivity Assistant" },
      { property: "og:description", content: "Automate emails, meeting summaries, task planning and research with AI." },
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
          <p className="text-sm text-muted-foreground">Workspace overview</p>
          <h1 className="text-2xl font-semibold tracking-tight">Your tools, all in one place</h1>
          <p className="text-sm text-muted-foreground">Choose a workflow to get started.</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-md border border-border px-2.5 py-1.5 text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {tools.length} tools available
        </span>
      </section>

      <section aria-labelledby="tools-heading">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="tools-heading" className="text-sm font-semibold">AI tools</h2>
          <span className="text-xs text-muted-foreground">{tools.length} workflows</span>
        </div>
        <div className="overflow-hidden rounded-lg border border-border">
          <div className="hidden grid-cols-[minmax(12rem,1.3fr)_minmax(14rem,2fr)_7rem_2rem] items-center gap-4 bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground sm:grid">
            <span>Tool</span>
            <span>Description</span>
            <span>Status</span>
            <span />
          </div>
          {tools.map((t) => (
            <Link
              key={t.url}
              to={t.url}
              className="group flex min-w-0 items-start gap-3 border-t border-border px-4 py-3 transition-colors hover:bg-muted/40 sm:grid sm:grid-cols-[minmax(12rem,1.3fr)_minmax(14rem,2fr)_7rem_2rem] sm:items-center sm:gap-4"
            >
              <span className="flex min-w-0 flex-1 items-start gap-3 sm:items-center">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <t.icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{t.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground sm:hidden">{t.desc}</span>
                </span>
              </span>
              <span className="hidden text-sm text-muted-foreground sm:block">{t.desc}</span>
              <span className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex">
                <Check className="h-3.5 w-3.5 text-emerald-600" /> Ready
              </span>
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground sm:mt-0" />
            </Link>
          ))}
        </div>
      </section>

      <Disclaimer />
    </div>
  );
}
