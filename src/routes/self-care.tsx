import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Coffee, Droplets, Moon, Pause, PersonStanding, Wind } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Disclaimer } from "@/components/app/disclaimer";

export const Route = createFileRoute("/self-care")({
  head: () => ({ meta: [{ title: "Daily Self-Care Tips — Workplace Productivity Assistant" }] }),
  component: SelfCarePage,
});

const TIPS = [
  { title: "Sleep", detail: "Choose a gentle wind-down cue, like dimming lights or putting your phone aside a little earlier.", icon: Moon },
  { title: "Exercise", detail: "A short walk or stretch counts. Pick movement that feels comfortable for you today.", icon: PersonStanding },
  { title: "Talk to someone", detail: "Send a quick message to someone you trust. You don't need to have the perfect words.", icon: Coffee },
  { title: "Drink water", detail: "Take a moment for a glass of water, especially if you've been focused for a while.", icon: Droplets },
  { title: "Take a break", detail: "Step away from your screen for a few minutes and let your attention rest.", icon: Pause },
  { title: "Breathe", detail: "Try a few comfortable, unforced breaths. Stop if you feel light-headed.", icon: Wind },
];

function SelfCarePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader icon={Coffee} title="Daily self-care" description="Small, flexible ideas. Pick what feels manageable and leave the rest." />
      <section aria-label="Self-care ideas" className="overflow-hidden rounded-lg border border-border">
        {TIPS.map(({ title, detail, icon: Icon }) => (
          <div key={title} className="flex items-start gap-3 border-b border-border p-4 last:border-b-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground"><Icon className="h-4 w-4" /></span>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-medium">{title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
            </div>
          </div>
        ))}
      </section>
      <Link to="/breathing" className="flex items-center justify-between rounded-lg border border-border p-4 text-sm transition-colors hover:bg-muted/40">
        <span><span className="block font-medium">Take a guided breathing break</span><span className="text-muted-foreground">A simple paced exercise</span></span>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
      </Link>
      <Disclaimer />
    </div>
  );
}