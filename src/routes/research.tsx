import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Field, SelectField, ToolLayout } from "@/components/app/tool-layout";
import { useAiGenerate } from "@/hooks/use-ai-stream";

export const Route = createFileRoute("/research")({
  head: () => ({ meta: [{ title: "AI Research Assistant — Workplace Productivity Assistant" }] }),
  component: ResearchPage,
});

function ResearchPage() {
  const ai = useAiGenerate("research");
  const [sourceType, setSourceType] = useState("Topic");
  const [source, setSource] = useState("");
  const [focus, setFocus] = useState("");
  const [depth, setDepth] = useState("Standard");

  function runResearch() {
    ai.generate(`SOURCE TYPE: ${sourceType}
${sourceType === "Topic" ? "TOPIC OR QUESTION" : "ARTICLE TEXT"}:
"""
${source}
"""
FOCUS OR AUDIENCE: ${focus || "Not specified"}
DETAIL LEVEL: ${depth}`);
  }

  return (
    <ToolLayout
      icon={Search}
      title="AI Research Assistant"
      description="Summarize a topic or pasted article, then get insights and recommendations. This tool does not browse the live web."
      canSubmit={source.trim().length > 0}
      onGenerate={runResearch}
      ai={ai}
    >
      <SelectField id="source-type" label="Research input" value={sourceType} onChange={setSourceType} options={["Topic", "Article"]} />
      <Field label={sourceType === "Topic" ? "Topic or question" : "Article text"} htmlFor="research-source">
        <Textarea
          id="research-source"
          rows={10}
          maxLength={40000}
          placeholder={sourceType === "Topic" ? "e.g. How can teams reduce meeting overload?" : "Paste the article you want summarized..."}
          value={source}
          onChange={(event) => setSource(event.target.value)}
        />
      </Field>
      <Field label="Focus or audience (optional)" htmlFor="research-focus">
        <Textarea id="research-focus" rows={3} maxLength={1000} placeholder="e.g. Recommendations for a small remote team" value={focus} onChange={(event) => setFocus(event.target.value)} />
      </Field>
      <SelectField id="research-depth" label="Detail level" value={depth} onChange={setDepth} options={["Brief", "Standard", "Detailed"]} />
    </ToolLayout>
  );
}