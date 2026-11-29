import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth/session";

const client = new Anthropic();

export async function POST(req: Request) {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  try {
    const body: unknown = await req.json();
    if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) {
      return NextResponse.json({ error: "Invalid messages." }, { status: 400 });
    }

    const rawMessages = (body as { messages: unknown[] }).messages;
    if (rawMessages.length < 1 || rawMessages.length > 20) {
      return NextResponse.json({ error: "Send between 1 and 20 messages." }, { status: 400 });
    }

    const messages = rawMessages.map((message) => {
      if (!message || typeof message !== "object") throw new Error("Invalid message.");
      const item = message as { role?: unknown; content?: unknown };
      if (
        (item.role !== "user" && item.role !== "assistant") ||
        typeof item.content !== "string" ||
        item.content.trim().length === 0 ||
        item.content.length > 4000
      ) throw new Error("Invalid message.");
      return { role: item.role, content: item.content.trim() } as const;
    });

    const stream = await client.messages.stream({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: "You are a helpful assistant for the Prediction Platform. Provide general educational information only. Do not diagnose, prescribe medication, or replace professional medical care.",
      messages,
    });
    return new Response(stream.toReadableStream(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    if (error instanceof SyntaxError || (error instanceof Error && error.message === "Invalid message.")) {
      return NextResponse.json({ error: "Invalid chat request." }, { status: 400 });
    }
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "The assistant is temporarily unavailable." }, { status: 502 });
  }
}
