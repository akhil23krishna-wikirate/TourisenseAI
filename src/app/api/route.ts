import { NextResponse } from "next/server";

export async function POST(req: Request) {

  const { message } = await req.json();

  const res = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "mistral",
      prompt: `
You are TouriSense AI, a smart tourism assistant for Bamberg Germany.

Help tourists with:
- attractions
- crowd levels
- routes
- activities
- breweries
- events

User question:
${message}
`,
      stream: false,
    }),
  });

  const data = await res.json();

  return NextResponse.json({
    reply: data.response,
  });
}