/** Chat assistant settings. The API key is NEVER stored here: it is read on the server from the GROQ_API_KEY environment variable. */
export const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
/** One place to change the model. Check https://console.groq.com/docs/models for current production models. */
export const GROQ_MODEL = "llama-3.3-70b-versatile";

export const CHAT_LIMITS = {
  maxChars: 500,          // characters per user message
  maxUserMessages: 10,    // user messages per conversation
  maxTurns: 21,           // total messages accepted per request (history + new)
  maxBodyBytes: 24_000,   // request body size
  maxOutputTokens: 450,
  upstreamTimeoutMs: 20_000,
  ratePerMinute: 8,       // requests per IP per minute
  ratePerHour: 60,        // requests per IP per hour
};

export const CONTACT_PATH = "/contact/";
