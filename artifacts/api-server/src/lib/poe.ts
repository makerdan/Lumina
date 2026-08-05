import OpenAI from "openai";

export const DEFAULT_POE_MODEL = "Claude-Sonnet-4.6";

export const poe = new OpenAI({
  apiKey: process.env.POE_API_KEY ?? "",
  baseURL: "https://api.poe.com/v1",
});

export type PoeKeyStatus = "valid" | "rejected" | "quota_exceeded" | "unknown";

/**
 * Probe GET /v1/models to classify the key.
 * Fail-open rule: return "unknown" (not an error) on network errors or
 * timeouts, so a valid key isn't rejected during a Poe outage.
 */
export async function checkPoeKey(
  apiKey: string = process.env.POE_API_KEY ?? "",
): Promise<PoeKeyStatus> {
  const client = new OpenAI({ apiKey, baseURL: "https://api.poe.com/v1" });
  try {
    await client.models.list();
    return "valid";
  } catch (err: unknown) {
    if (err instanceof OpenAI.APIError) {
      if (err.status === 401 || err.status === 403) return "rejected";
      if (err.status === 402) return "quota_exceeded";
    }
    return "unknown";
  }
}
