import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "./page-header";
import { AiOutput } from "./ai-output";

type Props = {
  icon: LucideIcon;
  title: string;
  description: string;
  children: ReactNode;
  canSubmit: boolean;
  onGenerate: () => void;
  ai: { output: string; setOutput: (v: string) => void; loading: boolean; error: string | null };
};

export function ToolLayout({ icon, title, description, children, canSubmit, onGenerate, ai }: Props) {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader icon={icon} title={title} description={description} />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Card className="h-fit gap-0 p-5">
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (canSubmit && !ai.loading) onGenerate();
            }}
          >
            {children}
            <Button type="submit" className="w-full bg-gradient-primary shadow-elegant" disabled={!canSubmit || ai.loading}>
              {ai.loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {ai.loading ? "Generating…" : "Generate"}
            </Button>
          </form>
        </Card>
        <AiOutput {...ai} onRegenerate={onGenerate} />
      </div>
    </div>
  );
}

export function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium">{label}</label>
      {children}
    </div>
  );
}

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function SelectField({ id, label, value, onChange, options }: { id: string; label: string; value: string; onChange: (v: string) => void; options: readonly string[] }) {
  return (
    <Field label={label} htmlFor={id}>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="w-full"><SelectValue /></SelectTrigger>
        <SelectContent>
          {options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
        </SelectContent>
      </Select>
    </Field>
  );
}
