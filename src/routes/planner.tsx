import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, SelectField, ToolLayout } from "@/components/app/tool-layout";
import { useAiGenerate } from "@/hooks/use-ai-stream";

export const Route = createFileRoute("/planner")({
  head: () => ({
    meta: [
      { title: "AI Task Planner — AI Workplace Productivity Assistant" },
      { name: "description", content: "Prioritize tasks and build a realistic time-blocked plan." },
      { property: "og:title", content: "AI Task Planner — AI Workplace Productivity Assistant" },
      { property: "og:description", content: "Prioritize tasks and build a realistic time-blocked plan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlannerPage,
});

function PlannerPage() {
  const ai = useAiGenerate("tasks");
  const [tasks, setTasks] = useState("");
  const [timeframe, setTimeframe] = useState("Today");
  const [hours, setHours] = useState("09:00 – 17:00");
  const [goal, setGoal] = useState("");
  const run = () =>
    ai.generate(`PLANNING REQUEST
Timeframe: ${timeframe}
Working hours: ${hours}
Main goal: ${goal || "Not specified"}
TASKS (with any deadlines/estimates):
${tasks}`);
  return (
    <ToolLayout icon={CalendarCheck} title="AI Task Planner" description="List your tasks — get priorities and a schedule." canSubmit={tasks.trim().length > 0} onGenerate={run} ai={ai}>
      <Field label="Tasks" htmlFor="tasks"><Textarea id="tasks" rows={8} placeholder="- Finish client report (due 3pm, ~2h)&#10;- Review pull requests&#10;- Prepare slides for Friday" value={tasks} onChange={(e) => setTasks(e.target.value)} /></Field>
      <Field label="Main goal" htmlFor="goal"><Input id="goal" placeholder="e.g. Ship the report and clear my inbox" value={goal} onChange={(e) => setGoal(e.target.value)} /></Field>
      <div className="grid grid-cols-2 gap-3">
        <SelectField id="timeframe" label="Timeframe" value={timeframe} onChange={setTimeframe} options={["Today", "Tomorrow", "This week"]} />
        <Field label="Working hours" htmlFor="hours"><Input id="hours" value={hours} onChange={(e) => setHours(e.target.value)} /></Field>
      </div>
    </ToolLayout>
  );
}
