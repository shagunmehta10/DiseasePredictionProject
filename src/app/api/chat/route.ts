import Anthropic from "@anthropic-ai/sdk"
 
const client = new Anthropic()
 
export async function POST(req: Request) {
  const { messages } = await req.json()
  const stream = await client.messages.stream({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1024,
    system: 'You are a helpful assistant for the Prediction Platform.',
    messages,
  })
  return new Response(stream.toReadableStream())
}
