import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, SelectField, ToolLayout } from "@/components/app/tool-layout";
import { useAiGenerate } from "@/hooks/use-ai-stream";

export const Route = createFileRoute("/email")({
  head: () => ({
    meta: [
      { title: "Smart Email Generator — AI Workplace Productivity Assistant" },
      { name: "description", content: "Draft professional emails with the right tone in seconds." },
      { property: "og:title", content: "Smart Email Generator — AI Workplace Productivity Assistant" },
      { property: "og:description", content: "Draft professional emails with the right tone in seconds." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EmailPage,
});

function EmailPage() {
  const ai = useAiGenerate("email");
  const [recipient, setRecipient] = useState("");
  const [purpose, setPurpose] = useState("");
  const [points, setPoints] = useState("");
  const [tone, setTone] = useState("Professional");
  const [length, setLength] = useState("Medium");
  const run = () =>
    ai.generate(`EMAIL BRIEF
Recipient: ${recipient || "Not specified"}
Purpose: ${purpose}
Key points to include:
${points || "None provided"}
Tone: ${tone}
Length: ${length}`);
  return (
    <ToolLayout icon={Mail} title="Smart Email Generator" description="Describe what you need — get a ready-to-send draft." canSubmit={purpose.trim().length > 0} onGenerate={run} ai={ai}>
      <Field label="Recipient" htmlFor="recipient"><Input id="recipient" placeholder="e.g. Client, my manager, the hiring team" value={recipient} onChange={(e) => setRecipient(e.target.value)} /></Field>
      <Field label="Purpose" htmlFor="purpose"><Input id="purpose" placeholder="e.g. Follow up on project proposal" value={purpose} onChange={(e) => setPurpose(e.target.value)} /></Field>
      <Field label="Key points" htmlFor="points"><Textarea id="points" rows={5} placeholder="- Budget approved&#10;- Kickoff next Monday" value={points} onChange={(e) => setPoints(e.target.value)} /></Field>
      <div className="grid grid-cols-2 gap-3">
        <SelectField id="tone" label="Tone" value={tone} onChange={setTone} options={["Professional", "Friendly", "Formal", "Persuasive", "Apologetic", "Concise"]} />
        <SelectField id="length" label="Length" value={length} onChange={setLength} options={["Short", "Medium", "Detailed"]} />
      </div>
    </ToolLayout>
  );
}
