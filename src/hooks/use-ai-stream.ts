import { useCallback, useState } from "react";
import type { ChatMessage, ToolId } from "@/lib/prompts";

export async function streamAi(tool: ToolId, messages: ChatMessage[], onChunk: (full: string) => void) {
  const res = await fetch("/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tool, messages }),
  });
  if (!res.ok || !res.body) throw new Error((await res.text()) || "Something went wrong.");
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let full = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    full += dec.decode(value, { stream: true });
    onChunk(full);
  }
  return full;
}

export function useAiGenerate(tool: ToolId) {
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const generate = useCallback(
    async (prompt: string) => {
      setLoading(true);
      setError(null);
      setOutput("");
      try {
        await streamAi(tool, [{ role: "user", content: prompt }], setOutput);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Something went wrong.");
      } finally {
        setLoading(false);
      }
    },
    [tool],
  );
  return { output, setOutput, loading, error, generate };
}
