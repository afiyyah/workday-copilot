import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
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
    <div className="mx-auto max-w-5xl space-y-8">
      <section className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Workspace</p>
        <h1 className="text-2xl font-semibold tracking-tight">What would you like to work on?</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">Choose a tool to get started. Review and edit every AI-generated result.</p>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold">Tools</h2>
        <div className="grid border-t border-border sm:grid-cols-2">
          {tools.map((t) => (
            <Link
              key={t.url}
              to={t.url}
              className="group flex min-w-0 items-center gap-3 border-b border-border p-4 transition-colors hover:bg-muted/50 sm:odd:border-r sm:odd:pr-5 sm:even:pl-5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                <t.icon className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{t.title}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">{t.desc}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
            </Link>
          ))}
        </div>
      </section>

      <Disclaimer />
    </div>
  );
}
