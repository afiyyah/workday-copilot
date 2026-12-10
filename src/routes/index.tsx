import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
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

const STATS = [
  { icon: Zap, label: "AI tools", value: "5" },
  { icon: Clock, label: "Avg. time saved per task", value: "~15 min" },
  { icon: ShieldCheck, label: "Outputs you can edit", value: "100%" },
];

function Index() {
  const tools = NAV.filter((n) => n.url !== "/");
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <section className="relative overflow-hidden rounded-2xl bg-gradient-primary p-8 text-primary-foreground shadow-elegant md:p-10">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5" /> AI Workplace Productivity Assistant
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">Spend less time on busywork, more on what matters.</h1>
          <p className="mt-3 text-primary-foreground/85">Draft emails, summarize meetings, plan your day and research topics — all with structured AI that you stay in control of.</p>
          <Link to="/email" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-background px-4 py-2 text-sm font-semibold text-primary transition hover:bg-background/90">
            Start with an email <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary-foreground/10" />
        <div className="absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-primary-foreground/10" />
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {STATS.map((s) => (
          <Card key={s.label} className="flex-row items-center gap-4 p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground"><s.icon className="h-5 w-5" /></div>
            <div className="min-w-0"><p className="text-2xl font-bold">{s.value}</p><p className="text-xs text-muted-foreground">{s.label}</p></div>
          </Card>
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold">Your AI tools</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <Link key={t.url} to={t.url} className="group">
              <Card className="h-full gap-3 p-5 transition group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-elegant">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground"><t.icon className="h-5 w-5" /></div>
                <div><p className="font-semibold">{t.title}</p><p className="text-sm text-muted-foreground">{t.desc}</p></div>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary">Open <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <Disclaimer />
    </div>
  );
}
