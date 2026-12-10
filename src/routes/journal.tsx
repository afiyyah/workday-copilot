import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BookHeart, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/app/page-header";
import { Disclaimer } from "@/components/app/disclaimer";

export const Route = createFileRoute("/journal")({
  head: () => ({ meta: [{ title: "My Journal — Workplace Productivity Assistant" }] }),
  component: JournalPage,
});

const STORAGE_KEY = "mindful-workspace-journal";
type JournalEntry = { id: string; createdAt: string; text: string };

function JournalPage() {
  const [text, setText] = useState("");
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setEntries(JSON.parse(saved) as JournalEntry[]);
    } catch {
      setEntries([]);
    }
    setReady(true);
  }, []);

  function persist(nextEntries: JournalEntry[]) {
    setEntries(nextEntries);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEntries));
  }

  function saveEntry() {
    const content = text.trim();
    if (!content) return;
    persist([{ id: crypto.randomUUID(), createdAt: new Date().toISOString(), text: content }, ...entries]);
    setText("");
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader icon={BookHeart} title="My journal" description="Make space for a private reflection. Write as much or as little as you like." />
      <section className="space-y-3 rounded-lg border border-border p-4">
        <label htmlFor="journal-entry" className="text-sm font-medium">What's on your mind today?</label>
        <Textarea id="journal-entry" rows={6} maxLength={5000} placeholder="Start wherever feels comfortable..." value={text} onChange={(event) => setText(event.target.value)} />
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">Saved only in this browser on this device. Clearing browser data may erase entries.</p>
          <Button type="button" onClick={saveEntry} disabled={!ready || !text.trim()}><Save className="h-4 w-4" /> Save entry</Button>
        </div>
      </section>
      <section aria-labelledby="entries-title" className="space-y-3">
        <h2 id="entries-title" className="text-sm font-semibold">Previous entries</h2>
        {!entries.length ? (
          <p className="rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">Your saved reflections will appear here.</p>
        ) : entries.map((entry) => (
          <article key={entry.id} className="rounded-lg border border-border p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <time className="text-xs text-muted-foreground" dateTime={entry.createdAt}>{new Date(entry.createdAt).toLocaleString()}</time>
              <Button type="button" variant="ghost" size="icon" aria-label="Delete journal entry" title="Delete entry" onClick={() => persist(entries.filter((item) => item.id !== entry.id))}><Trash2 className="h-4 w-4" /></Button>
            </div>
            <p className="whitespace-pre-wrap text-sm">{entry.text}</p>
          </article>
        ))}
      </section>
      <Disclaimer />
    </div>
  );
}