import { CHAT_LIMITS as L, GROQ_MODEL, GROQ_URL } from "@/lib/chat-config";
import { REMINDER, SYSTEM_PROMPT } from "@/lib/chat-knowledge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Msg = { role: "user" | "assistant"; content: string };

const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...extra } });

/* ---- simple per-IP rate limit (in memory: best effort, resets when the server instance restarts) ---- */
const hits = new Map<string, number[]>();
function limited(ip: string): number {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  const lastMin = list.filter((t) => now - t < 60_000).length;
  if (lastMin >= L.ratePerMinute || list.length >= L.ratePerHour) { hits.set(ip, list); return lastMin >= L.ratePerMinute ? 60 : 600; }
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < 3_600_000)) hits.delete(k);
  return 0;
}
function clientIp(req: Request) {
  const h = req.headers;
  return (h.get("x-vercel-forwarded-for") || h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0] || "unknown").trim();
}

/* ---- sensitive data: never forwarded to the model ---- */
// 12+ digits (Aadhaar, card, account), PAN (any case), and UPI IDs (name@handle with no dot after the handle, so ordinary emails pass).
const SENSITIVE_SRC = String.raw`(?:\d[ -]?){12,}|\b[A-Za-z]{5}\d{4}[A-Za-z]\b|\b[A-Za-z0-9._-]{2,}@[A-Za-z]{2,}\b(?!\.)`;
const SENSITIVE = new RegExp(SENSITIVE_SRC);
/** Removes sensitive data from every earlier message too, since the browser resends the whole history each turn. */
const redact = (t: string) => t.replace(new RegExp(SENSITIVE_SRC, "g"), "[removed]");

function parse(body: unknown): { msgs: Msg[] } | { error: string } {
  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > L.maxTurns) return { error: "bad_request" };
  const msgs: Msg[] = [];
  for (const m of raw) {
    const role = (m as Msg)?.role, content = (m as Msg)?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return { error: "bad_request" };
    const text = content.trim();
    if (!text || text.length > (role === "user" ? L.maxChars : 2000)) return { error: role === "user" ? "too_long" : "bad_request" };
    msgs.push({ role, content: text });
  }
  if (msgs[msgs.length - 1].role !== "user") return { error: "bad_request" };
  if (msgs.filter((m) => m.role === "user").length > L.maxUserMessages) return { error: "conversation_limit" };
  return { msgs };
}

const MESSAGES: Record<string, string> = {
  bad_request: "Sorry, that message could not be read. Please try again.",
  too_long: `Please keep each message under ${L.maxChars} characters.`,
  conversation_limit: "This chat has reached its length limit. Please start a new chat.",
  rate: "You are sending messages quickly. Please wait a moment and try again.",
  not_configured: "The assistant is not switched on yet. Please use the contact page for now.",
  upstream: "The assistant is busy or unavailable right now. Please try again shortly, or use the contact page.",
  timeout: "That took too long. Please try again, or use the contact page.",
  forbidden: "This request was not allowed.",
};
const fail = (code: string, status: number, extra?: Record<string, string>) => json({ error: code, message: MESSAGES[code] }, status, extra);

export async function POST(req: Request) {
  // Same-origin only: a browser request from another site is refused.
  const origin = req.headers.get("origin"), host = req.headers.get("host");
  if (origin) { try { if (new URL(origin).host !== host) return fail("forbidden", 403); } catch { return fail("forbidden", 403); } }

  const retry = limited(clientIp(req));
  if (retry) return fail("rate", 429, { "retry-after": String(retry) });

  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > L.maxBodyBytes) return fail("bad_request", 413);
  let body: unknown;
  try { const text = await req.text(); if (text.length > L.maxBodyBytes) return fail("bad_request", 413); body = JSON.parse(text); } catch { return fail("bad_request", 400); }
  const parsed = parse(body);
  if ("error" in parsed) return fail(parsed.error, parsed.error === "bad_request" ? 400 : 422);
  const { msgs } = parsed;

  if (SENSITIVE.test(msgs[msgs.length - 1].content)) {
    return json({ reply: "That looks like a sensitive number (such as an Aadhaar, card, bank, PAN or UPI detail). Please do not share personal or financial details in this chat. I have not sent it anywhere. How else can I help with AGRIKUL?" });
  }

  const key = process.env.GROQ_API_KEY;
  if (!key) {
    if (process.env.CHAT_MOCK === "1" && process.env.NODE_ENV !== "production") {
      return json({ reply: "(Mock reply, local testing only.) AGRIKUL is an ISKUL INDIA Initiative, run by LIOS J.V. with Gousamuh Gramaya Foundation, Lios Agrotech Private Limited and Gramya Sarvodaya Foundation. For anything else, please use the contact page." });
    }
    return fail("not_configured", 503);
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), L.upstreamTimeoutMs);
  try {
    const res = await fetch(GROQ_URL, {
      method: "POST",
      signal: ctrl.signal,
      headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: GROQ_MODEL,
        temperature: 0.3,
        max_tokens: L.maxOutputTokens,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...msgs.map((m) => ({ role: m.role, content: redact(m.content) })), { role: "system", content: REMINDER }],
      }),
    });
    if (!res.ok) { console.error("chat upstream status", res.status); return fail("upstream", 502); }
    const data = await res.json();
    const reply = String(data?.choices?.[0]?.message?.content ?? "").trim().slice(0, 2000);
    if (!reply) return fail("upstream", 502);
    return json({ reply });
  } catch (e) {
    const aborted = e instanceof Error && e.name === "AbortError";
    console.error("chat upstream error", aborted ? "timeout" : "network");
    return aborted ? fail("timeout", 504) : fail("upstream", 502);
  } finally { clearTimeout(timer); }
}

export function GET() { return fail("bad_request", 405, { allow: "POST" }); }
