/**
 * Talks to *your backend*, never to Anthropic directly.
 *
 * An API key in frontend code ships to every visitor's browser, so the browser
 * only ever sees your own endpoint. The backend holds ANTHROPIC_API_KEY and
 * calls the Messages API with `claude-opus-4-8` (see README → AI assistant).
 *
 * Set VITE_AI_API_URL to your proxy endpoint to enable live answers; with it
 * unset the assistant falls back to the canned demo responses.
 */

const ENDPOINT = import.meta.env.VITE_AI_API_URL ?? "";

export const AI_ENABLED = Boolean(ENDPOINT);

/**
 * @param {{role: 'user'|'assistant', content: string}[]} messages
 * @returns {Promise<string>} the assistant's reply text
 */
export async function askAI(messages, { signal } = {}) {
  if (!AI_ENABLED) throw new Error("AI backend not configured");

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
    signal,
  });

  if (!res.ok) {
    throw new Error(`AI backend responded ${res.status}`);
  }

  const data = await res.json();

  // Accept either a plain {reply} or a raw Messages API response passed through.
  if (typeof data.reply === "string") return data.reply;
  if (Array.isArray(data.content)) {
    return data.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();
  }

  throw new Error("Unrecognised AI backend response shape");
}
