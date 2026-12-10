import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, SelectField, ToolLayout } from "@/components/app/tool-layout";
import { useAiGenerate } from "@/hooks/use-ai-stream";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "AI Research Assistant — AI Workplace Productivity Assistant" },
      { name: "description", content: "Get structured research briefings on any business topic." },
      { property: "og:title", content: "AI Research Assistant — AI Workplace Productivity Assistant" },
      { property: "og:description", content: "Get structured research briefings on any business topic." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  const ai = useAiGenerate("research");
  const [topic, setTopic] = useState("");
  const [context, setContext] = useState("");
  const [depth, setDepth] = useState("Standard");
  const [audience, setAudience] = useState("Team members");
  const run = () =>
    ai.generate(`RESEARCH REQUEST
Topic / question: ${topic}
Context & purpose: ${context || "Not specified"}
Depth: ${depth}
Audience: ${audience}`);
  return (
    <ToolLayout icon={Search} title="AI Research Assistant" description="Ask a question — get an organized briefing." canSubmit={topic.trim().length > 0} onGenerate={run} ai={ai}>
      <Field label="Topic or question" htmlFor="topic"><Input id="topic" placeholder="e.g. Benefits of a 4-day work week" value={topic} onChange={(e) => setTopic(e.target.value)} /></Field>
      <Field label="Context" htmlFor="context"><Textarea id="context" rows={5} placeholder="Why you need this and what you'll use it for" value={context} onChange={(e) => setContext(e.target.value)} /></Field>
      <div className="grid grid-cols-2 gap-3">
        <SelectField id="depth" label="Depth" value={depth} onChange={setDepth} options={["Quick overview", "Standard", "In-depth"]} />
        <SelectField id="audience" label="Audience" value={audience} onChange={setAudience} options={["Team members", "Executives", "Clients", "Technical experts"]} />
      </div>
    </ToolLayout>
  );
}
