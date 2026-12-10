import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Bot, Send, Trash2, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/app/page-header";
import { Disclaimer } from "@/components/app/disclaimer";
import { streamAi } from "@/hooks/use-ai-stream";
import type { ChatMessage } from "@/lib/prompts";

export const Route = createFileRoute("/chat")({
  head: () => ({ meta: [{ title: "AI Chatbot — Workplace Productivity Assistant" }] }),
  component: ChatPage,
});

const STARTERS = [
  "Help me write a polite follow-up email",
  "How can I make this meeting more focused?",
  "Help me prioritize my tasks for today",
];

function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView?.({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(value: string) {
    const content = value.trim();
    if (!content || loading) return;

    const history: ChatMessage[] = [...messages.filter((message) => message.content.trim()), { role: "user", content }].slice(-20);
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);

    try {
      await streamAi("chat", history, (full) => setMessages([...history, { role: "assistant", content: full }]));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setMessages([...history, { role: "assistant", content: `Unable to respond: ${message}` }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col">
      <div className="flex items-start justify-between gap-3">
        <PageHeader icon={Bot} title="AI Chatbot" description="Ask an interactive assistant about workplace writing, meetings, planning, and everyday tasks." />
        {messages.length > 0 && <Button type="button" variant="ghost" size="sm" onClick={() => setMessages([])} disabled={loading}><Trash2 className="h-4 w-4" /> Clear chat</Button>}
      </div>
      <Card className="flex h-[calc(100vh-15rem)] min-h-[420px] flex-col gap-0 p-0">
        <div className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
          {messages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <Bot className="h-9 w-9 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Ask a workplace question or try a suggestion.</p>
              <div className="flex flex-wrap justify-center gap-2">
                {STARTERS.map((starter) => <Button key={starter} type="button" variant="outline" size="sm" onClick={() => void sendMessage(starter)} disabled={loading}>{starter}</Button>)}
              </div>
            </div>
          )}
          {messages.map((message, index) => (
            <div key={`${index}-${message.role}`} className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${message.role === "user" ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"}`}>
                {message.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </span>
              <div className={`min-w-0 max-w-[85%] rounded-lg px-4 py-2.5 ${message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                {message.role === "assistant" ? (
                  <div className="prose prose-sm max-w-none dark:prose-invert">{message.content ? <ReactMarkdown>{message.content}</ReactMarkdown> : <span className="text-muted-foreground">Thinking...</span>}</div>
                ) : <p className="whitespace-pre-wrap text-sm">{message.content}</p>}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <form className="flex items-end gap-2 border-t border-border p-3" onSubmit={(event) => { event.preventDefault(); void sendMessage(input); }}>
          <Textarea
            aria-label="Message the AI workplace assistant"
            rows={1}
            maxLength={6000}
            placeholder="Ask a workplace question..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); void sendMessage(input); } }}
            className="max-h-40 min-h-10 resize-none"
          />
          <Button type="submit" size="icon" aria-label="Send message" disabled={!input.trim() || loading}><Send className="h-4 w-4" /></Button>
        </form>
      </Card>
      <div className="mt-3"><Disclaimer /></div>
    </div>
  );
}