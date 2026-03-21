export function getGroqChatMessageContent(response: unknown): string {
  const r = response as any;
  return r?.choices?.[0]?.message?.content ?? "";
}

export function parseJSONFromModel<T>(content: string): T {
  let cleaned = content.trim();
  if (cleaned.startsWith("```")) {
    // Remove starting and ending code fences (e.g., ```json and ```)
    cleaned = cleaned.replace(/^```[a-zA-Z]*\s+/, "");
    cleaned = cleaned.replace(/\s+```$/, "");
  }
  try {
    return JSON.parse(cleaned) as T;
  }
  catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to parse model JSON. ${message}`);
  }
}