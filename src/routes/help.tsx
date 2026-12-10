import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, HeartHandshake, Phone } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Disclaimer } from "@/components/app/disclaimer";

export const Route = createFileRoute("/help")({
  head: () => ({ meta: [{ title: "Get Help — Workplace Productivity Assistant" }] }),
  component: HelpPage,
});

const SERVICES = [
  { name: "South African Depression and Anxiety Group (SADAG)", number: "0800 567 567", href: "tel:0800567567" },
  { name: "Lifeline South Africa", number: "0861 322 322", href: "tel:0861322322" },
];

function HelpPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader icon={HeartHandshake} title="Get help" description="Connecting with a person can help. These South African services may be a place to start." />
      <section aria-label="South African support helplines" className="overflow-hidden rounded-lg border border-border">
        {SERVICES.map((service) => (
          <div key={service.name} className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-4 last:border-b-0">
            <div>
              <h2 className="text-sm font-medium">{service.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{service.number}</p>
            </div>
            <a href={service.href} className="inline-flex h-9 items-center gap-2 rounded-md border border-border px-3 text-sm font-medium hover:bg-muted">
              <Phone className="h-4 w-4" /> Call
            </a>
          </div>
        ))}
      </section>
      <section className="space-y-2 rounded-lg border border-border p-4">
        <h2 className="text-sm font-semibold">If you feel unsafe right now</h2>
        <p className="text-sm text-muted-foreground">Contact someone you trust and tell them what is happening. If you or someone else is in immediate danger, contact local emergency services or go to the nearest emergency department. If you are a young person, reach out to a trusted adult.</p>
      </section>
      <p className="flex items-start gap-2 text-xs text-muted-foreground"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />Helpline availability can change. If a number does not connect, seek another trusted local service or emergency care.</p>
      <Disclaimer />
    </div>
  );
}