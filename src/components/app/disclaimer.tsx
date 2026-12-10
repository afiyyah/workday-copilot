import { ShieldCheck } from "lucide-react";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-start gap-2 text-xs text-muted-foreground">
      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
      <p>
        <span className="font-semibold text-foreground">Responsible AI:</span> AI can make mistakes. Review and
        edit generated content before using it, and avoid sharing personal or confidential information.
        {!compact && " Wellbeing tools offer general support only and do not replace professional care. If you feel unsafe, contact someone you trust or call SADAG on 0800 567 567 or Lifeline on 0861 322 322."}
      </p>
    </div>
  );
}
