import { aiJson, readPrompt, textResponse } from "@/lib/ai-http";

export { OPTIONS } from "@/lib/ai-http";
export const maxDuration = 40;

const models = ["openai/gpt-oss-20b", "openai/gpt-oss-120b"];
const instruction = "You are a CSS Flexbox teacher writing a short study note for beginner students in formal, textbook-style language. Follow the language rules and answer format in the user message exactly. Never use code blocks, slang, exclamations, analogies, or slogans. Reply in the language the user message asks for, keep it under 180 words, and always finish every sentence.";

interface GroqResponse {
  choices?: Array<{ message?: { content?: string } }>;
}

export async function POST(request: Request) {
  const prompt = await readPrompt(request);
  if (!prompt) return aiJson({ error: "A valid prompt is required (maximum 16,000 characters)." }, 400);

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return aiJson({ error: "GROQ_API_KEY belum disetel." }, 500);

  for (const model of models) {
    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        signal: AbortSignal.timeout(18000),
        body: JSON.stringify({
          model,
          messages: [{ role: "system", content: instruction }, { role: "user", content: prompt }],
          temperature: 0.4,
          max_completion_tokens: 2000,
          reasoning_effort: "low",
        }),
      });
      if (!response.ok) {
        console.warn("MagicFlex: Groq rejected model", model, response.status);
        continue;
      }
      const data: GroqResponse = await response.json();
      const text = data.choices?.[0]?.message?.content;
      if (typeof text === "string" && text.trim()) return textResponse(text);
    } catch {
      console.warn("MagicFlex: Groq request failed for model", model);
    }
  }
  return aiJson({ error: "Groq tidak mengembalikan respons yang valid." }, 502);
}
