import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Bot, Check, Pencil, Send, Trash2, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/app/page-header";
import { Disclaimer } from "@/components/app/disclaimer";
import { streamAi } from "@/hooks/use-ai-stream";
import type { ChatMessage } from "@/lib/prompts";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "AI Chat — AI Workplace Productivity Assistant" },
      { name: "description", content: "Chat with an AI assistant about any workplace question." },
      { property: "og:title", content: "AI Chat — AI Workplace Productivity Assistant" },
      { property: "og:description", content: "Chat with an AI assistant about any workplace question." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChatPage,
});

const STARTERS = ["Help me write a polite reminder to a colleague", "How do I run an effective 1:1?", "Give me 5 ideas to reduce meeting overload"];

function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || loading) return;
    const history: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);
    try {
      await streamAi("chat", history, (full) =>
        setMessages([...history, { role: "assistant", content: full }]),
      );
    } catch (e) {
      setMessages([...history, { role: "assistant", content: `⚠️ ${e instanceof Error ? e.message : "Something went wrong."}` }]);
    } finally {
      setLoading(false);
    }
  };

  const update = (i: number, content: string) =>
    setMessages((m) => m.map((msg, j) => (j === i ? { ...msg, content } : msg)));

  return (
    <div className="mx-auto flex max-w-4xl flex-col">
      <div className="flex items-start justify-between gap-3">
        <PageHeader icon={Bot} title="AI Chat" description="Your always-on workplace assistant." />
        {messages.length > 0 && (
          <Button variant="ghost" size="sm" onClick={() => setMessages([])} disabled={loading}><Trash2 className="h-4 w-4" /> Clear</Button>
        )}
      </div>
      <Card className="flex h-[calc(100vh-15rem)] min-h-[420px] flex-col gap-0 p-0">
        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <Bot className="h-10 w-10 text-primary/50" />
              <p className="text-sm text-muted-foreground">Ask anything, or try a suggestion:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {STARTERS.map((s) => <Button key={s} variant="outline" size="sm" onClick={() => send(s)}>{s}</Button>)}
              </div>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${m.role === "user" ? "bg-secondary text-secondary-foreground" : "bg-gradient-primary text-primary-foreground"}`}>
                {m.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>
              <div className={`group min-w-0 max-w-[85%] rounded-2xl px-4 py-2.5 ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                {editIdx === i ? (
                  <div className="space-y-2">
                    <Textarea aria-label="Edit response" value={m.content} onChange={(e) => update(i, e.target.value)} className="min-h-[160px] bg-background text-sm text-foreground" />
                    <Button size="sm" onClick={() => setEditIdx(null)}><Check className="h-4 w-4" /> Done</Button>
                  </div>
                ) : m.role === "assistant" ? (
                  <>
                    <div className="prose prose-sm max-w-none dark:prose-invert"><ReactMarkdown>{m.content || "_Thinking…_"}</ReactMarkdown></div>
                    {m.content && !(loading && i === messages.length - 1) && (
                      <button type="button" onClick={() => setEditIdx(i)} className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                        <Pencil className="h-3 w-3" /> Edit
                      </button>
                    )}
                  </>
                ) : (
                  <p className="whitespace-pre-wrap text-sm">{m.content}</p>
                )}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <form className="flex items-end gap-2 border-t border-border p-3" onSubmit={(e) => { e.preventDefault(); void send(input); }}>
          <Textarea
            aria-label="Message"
            rows={1}
            placeholder="Type a message… (Enter to send, Shift+Enter for new line)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(input); } }}
            className="max-h-40 min-h-10 resize-none"
          />
          <Button type="submit" size="icon" aria-label="Send" className="bg-gradient-primary" disabled={!input.trim() || loading}><Send className="h-4 w-4" /></Button>
        </form>
      </Card>
      <div className="mt-3"><Disclaimer /></div>
    </div>
  );
}
