import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Check, Copy, Eye, Loader2, Pencil, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Disclaimer } from "./disclaimer";

type Props = {
  output: string;
  setOutput: (v: string) => void;
  loading: boolean;
  error: string | null;
  onRegenerate?: () => void;
};

export function AiOutput({ output, setOutput, loading, error, onRegenerate }: Props) {
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Card className="flex min-h-[420px] flex-col gap-0 overflow-hidden p-0">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Sparkles className="h-4 w-4 text-primary" /> AI Output
          {loading && <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />}
        </div>
        <div className="flex gap-1">
          <Button size="sm" variant="ghost" disabled={!output || loading} onClick={() => setEditing((e) => !e)}>
            {editing ? <Eye className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
            {editing ? "Preview" : "Edit"}
          </Button>
          <Button size="sm" variant="ghost" disabled={!output || loading} onClick={copy}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? "Copied" : "Copy"}
          </Button>
          {onRegenerate && (
            <Button size="sm" variant="ghost" disabled={loading || !output} onClick={onRegenerate}>
              <RotateCcw className="h-4 w-4" /> Regenerate
            </Button>
          )}
        </div>
      </div>
      <div className="flex-1 p-4">
        {error ? (
          <p className="text-sm text-destructive">{error}</p>
        ) : !output && !loading ? (
          <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center text-sm text-muted-foreground">
            <Sparkles className="mb-3 h-8 w-8 text-primary/40" />
            Fill in the form and click Generate. Your result appears here and you can edit it.
          </div>
        ) : editing ? (
          <Textarea
            aria-label="Edit output"
            value={output}
            onChange={(e) => setOutput(e.target.value)}
            className="min-h-[340px] font-mono text-sm"
          />
        ) : (
          <div className="prose prose-sm max-w-none dark:prose-invert prose-table:text-sm">
            <ReactMarkdown>{output || "_Thinking…_"}</ReactMarkdown>
          </div>
        )}
      </div>
      <div className="border-t border-border p-3">
        <Disclaimer compact />
      </div>
    </Card>
  );
}
