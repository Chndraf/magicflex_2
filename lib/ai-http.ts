const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export function OPTIONS() {
  return new Response(null, { status: 204, headers });
}

export function aiJson(data: object, status = 200) {
  return Response.json(data, { status, headers });
}

export async function readPrompt(request: Request) {
  try {
    const value: unknown = await request.json();
    if (value && typeof value === "object" && "prompt" in value && typeof value.prompt === "string") {
      const prompt = value.prompt.trim();
      if (prompt.length && prompt.length <= 16000) return prompt;
    }
  } catch {
    return null;
  }
  return null;
}

export function textResponse(text: string) {
  return aiJson({ candidates: [{ content: { parts: [{ text }] } }] });
}
