import { aiJson, readPrompt, textResponse } from "@/lib/ai-http";

export { OPTIONS } from "@/lib/ai-http";

interface GeminiResponse {
  candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
}

export async function POST(request: Request) {
  const prompt = await readPrompt(request);
  if (!prompt) return aiJson({ error: "A valid prompt is required (maximum 16,000 characters)." }, 400);

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return aiJson({ error: "GEMINI_API_KEY belum disetel." }, 500);

  try {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      signal: AbortSignal.timeout(18000),
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    });
    if (!response.ok) return aiJson({ error: `Gemini API gagal diproses (HTTP ${response.status}).` }, response.status);
    const data: GeminiResponse = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (typeof text === "string" && text.trim()) return textResponse(text);
  } catch {
    return aiJson({ error: "Gemini API tidak dapat dihubungi." }, 502);
  }
  return aiJson({ error: "Gemini API tidak mengembalikan respons yang valid." }, 502);
}
