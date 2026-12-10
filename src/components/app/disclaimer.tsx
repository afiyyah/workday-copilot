import { ShieldCheck } from "lucide-react";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-start gap-2 rounded-lg border border-border bg-muted/60 px-3 py-2 text-xs text-muted-foreground">
      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <p>
        <span className="font-semibold text-foreground">Responsible AI:</span> AI-generated content can be
        inaccurate or biased. Review and edit every output before using it.
        {!compact && " Don't share confidential, personal, or sensitive company data. You remain responsible for decisions made with this tool."}
      </p>
    </div>
  );
}
