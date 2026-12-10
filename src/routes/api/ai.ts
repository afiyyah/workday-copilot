import { createFileRoute } from "@tanstack/react-router";
import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { z } from "zod";
import { SYSTEM_PROMPTS } from "@/lib/prompts";

const Body = z.object({
  tool: z.enum(["email", "meeting", "tasks", "mood", "research", "chat"]),
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(60000) }))
    .min(1)
    .max(60),
});

export const Route = createFileRoute("/api/ai")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = Body.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return new Response("Invalid request", { status: 400 });
        const { tool, messages } = parsed.data;
        try {
          const stream = await streamResponse({
            model: "openai/gpt-6-astra",
            instructions: SYSTEM_PROMPTS[tool],
            input: messages.map((m) => ({ role: m.role, content: m.content })),
          });
          const enc = new TextEncoder();
          const body = new ReadableStream<Uint8Array>({
            async start(controller) {
              try {
                for await (const ev of stream) {
                  if (ev.type === "response.output_text.delta") controller.enqueue(enc.encode(ev.delta));
                }
              } catch (e) {
                console.error("AI stream error", e);
                controller.enqueue(enc.encode("\n\n[The response was interrupted. Please try again.]"));
              }
              controller.close();
            },
          });
          return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
        } catch (e) {
          console.error("AI request failed", e);
          const status = e instanceof GatewayError && e.httpStatus === 429 ? 429 : e instanceof GatewayError && e.httpStatus === 402 ? 402 : 500;
          const msg = status === 429 ? "Too many requests — please wait a moment and try again." : status === 402 ? "AI credits are used up. Please add credits to continue." : "The AI service is unavailable right now. Please try again.";
          return new Response(msg, { status });
        }
      },
    },
  },
});
