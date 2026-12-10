import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Disclaimer } from "@/components/app/disclaimer";
import { Field, ToolLayout } from "@/components/app/tool-layout";
import { useAiGenerate } from "@/hooks/use-ai-stream";

export const Route = createFileRoute("/feeling")({
  head: () => ({ meta: [{ title: "How Are You Feeling? — Workplace Productivity Assistant" }] }),
  component: FeelingPage,
});

const FEELINGS = ["Happy", "Okay", "Stressed", "Sad", "Anxious"] as const;

function FeelingPage() {
  const ai = useAiGenerate("mood");
  const [feeling, setFeeling] = useState<(typeof FEELINGS)[number] | "">("");
  const [context, setContext] = useState("");

  return (
    <div className="mx-auto max-w-6xl">
      <ToolLayout
        icon={HeartPulse}
        title="How are you feeling today?"
        description="Choose a feeling to receive a kind, practical check-in. Sharing more is optional."
        canSubmit={Boolean(feeling)}
        onGenerate={() => ai.generate(`The user says they feel ${feeling}.${context.trim() ? ` Optional context: ${context.trim()}` : ""}`)}
        ai={ai}
      >
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Choose what feels closest</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {FEELINGS.map((option) => (
              <Button
                key={option}
                type="button"
                variant={feeling === option ? "secondary" : "outline"}
                aria-pressed={feeling === option}
                onClick={() => setFeeling(option)}
              >
                {option}
              </Button>
            ))}
          </div>
        </fieldset>
        <Field label="Anything else you'd like to share? (optional)" htmlFor="feeling-context">
          <Textarea
            id="feeling-context"
            rows={4}
            maxLength={1200}
            placeholder="You can keep this brief. Please don't include identifying or sensitive details."
            value={context}
            onChange={(event) => setContext(event.target.value)}
          />
        </Field>
        <Disclaimer compact />
      </ToolLayout>
    </div>
  );
}