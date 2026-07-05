import { streamText } from "ai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { personas } from "@/lib/personas";

export const maxDuration = 30; // Max execution time for the serverless function

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { messages, personaId } = await req.json();

    if (!personaId || !personas[personaId]) {
      return new Response(JSON.stringify({ error: "Invalid personaId" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const persona = personas[personaId];
    const model = process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini";
    
    // Map UIMessages from the client into standard CoreMessages
    const coreMessages = messages.map((msg: any) => {
      let textContent = "";
      if (msg.parts) {
        textContent = msg.parts
          .filter((part: any) => part.type === "text")
          .map((part: any) => part.text)
          .join("");
      } else {
        textContent = msg.content || "";
      }
      
      return {
        role: msg.role,
        content: textContent,
      };
    });

    const result = streamText({
      model: openrouter(model),
      system: persona.systemPrompt,
      messages: coreMessages,
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Error in chat API:", error);
    return new Response(JSON.stringify({ error: "An error occurred" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
