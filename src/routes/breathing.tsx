import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/app/page-header";
import { Disclaimer } from "@/components/app/disclaimer";

export const Route = createFileRoute("/breathing")({
  head: () => ({ meta: [{ title: "Breathing Exercise — Workplace Productivity Assistant" }] }),
  component: BreathingPage,
});

const PHASES = [
  { label: "Breathe in", seconds: 4, size: "scale-110" },
  { label: "Hold", seconds: 4, size: "scale-110" },
  { label: "Breathe out", seconds: 6, size: "scale-90" },
] as const;

function BreathingPage() {
  const [running, setRunning] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(PHASES[0].seconds);
  const phase = PHASES[phaseIndex];

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (secondsLeft > 1) {
        setSecondsLeft(secondsLeft - 1);
      } else {
        const nextPhase = (phaseIndex + 1) % PHASES.length;
        setPhaseIndex(nextPhase);
        setSecondsLeft(PHASES[nextPhase].seconds);
      }
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [running, phaseIndex, secondsLeft]);

  function reset() {
    setRunning(false);
    setPhaseIndex(0);
    setSecondsLeft(PHASES[0].seconds);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader icon={Wind} title="Breathing exercise" description="Follow a gentle pace, or pause whenever you like. Keep each breath comfortable." />
      <section className="flex flex-col items-center gap-8 rounded-lg border border-border px-5 py-10 text-center">
        <div className="flex h-52 w-52 items-center justify-center rounded-full bg-accent/70" aria-hidden="true">
          <div className={`flex h-36 w-36 items-center justify-center rounded-full bg-primary/15 transition-transform duration-[4000ms] ease-in-out motion-reduce:transition-none ${running ? phase.size : "scale-100"}`}>
            <div className="h-20 w-20 rounded-full bg-primary/20" />
          </div>
        </div>
        <div aria-live="polite">
          <p className="text-xl font-semibold">{running ? phase.label : "Ready when you are"}</p>
          {running && <p className="mt-1 text-sm text-muted-foreground">{secondsLeft} seconds</p>}
          <p className="mt-2 text-sm text-muted-foreground">In for 4 · hold for 4 · out for 6</p>
        </div>
        <div className="flex gap-2">
          <Button type="button" onClick={() => setRunning((value) => !value)}>
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? "Pause" : "Begin"}
          </Button>
          <Button type="button" variant="outline" onClick={reset}><RotateCcw className="h-4 w-4" /> Reset</Button>
        </div>
        <p className="max-w-md text-xs text-muted-foreground">If holding your breath doesn't feel comfortable, skip the hold and breathe naturally. Stop if you feel dizzy or unwell.</p>
      </section>
      <Disclaimer />
    </div>
  );
}