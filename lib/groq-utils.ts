export function getGroqChatMessageContent(response: unknown): string {
  const r = response as any;
  return r?.choices?.[0]?.message?.content ?? "";
}

export function parseJSONFromModel<T>(content: string): T {
  try {
    return JSON.parse(content) as T;
  }
  catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to parse model JSON. ${message}`);
  }
}

