import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FileText } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, SelectField, ToolLayout } from "@/components/app/tool-layout";
import { useAiGenerate } from "@/hooks/use-ai-stream";

export const Route = createFileRoute("/meetings")({
  head: () => ({
    meta: [
      { title: "Meeting Notes Summarizer — AI Workplace Productivity Assistant" },
      { name: "description", content: "Turn raw meeting notes into summaries, decisions and action items." },
      { property: "og:title", content: "Meeting Notes Summarizer — AI Workplace Productivity Assistant" },
      { property: "og:description", content: "Turn raw meeting notes into summaries, decisions and action items." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MeetingsPage,
});

function MeetingsPage() {
  const ai = useAiGenerate("meeting");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [detail, setDetail] = useState("Standard");
  const run = () =>
    ai.generate(`MEETING: ${title || "Untitled meeting"}
Detail level: ${detail}
NOTES / TRANSCRIPT:
"""
${notes}
"""`);
  return (
    <ToolLayout icon={FileText} title="Meeting Notes Summarizer" description="Paste notes or a transcript — get decisions and action items." canSubmit={notes.trim().length > 20} onGenerate={run} ai={ai}>
      <Field label="Meeting title" htmlFor="title"><Input id="title" placeholder="e.g. Q3 marketing sync" value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
      <Field label="Notes or transcript" htmlFor="notes"><Textarea id="notes" rows={12} placeholder="Paste your meeting notes here…" value={notes} onChange={(e) => setNotes(e.target.value)} /></Field>
      <SelectField id="detail" label="Detail level" value={detail} onChange={setDetail} options={["Brief", "Standard", "Detailed"]} />
    </ToolLayout>
  );
}
