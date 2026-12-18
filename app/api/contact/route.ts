import { mailConfigured, sendContactMessage } from "@/lib/mail";
import { cors, json, limited, ipOf, str, email, siteOf } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WHO = ["A student or parent", "An institution", "An investor", "A trainer or expert", "A farmer", "Someone else"];

export function OPTIONS(req: Request) { return new Response(null, { status: 204, headers: cors(req) }); }

/** Contact page: emails the message to support@. Nothing is stored. */
export async function POST(req: Request) {
  if (!mailConfigured()) return json(req, { error: "not_configured" }, 503);
  if (limited(ipOf(req))) return json(req, { error: "rate_limited" }, 429);
  const b = await req.json().catch(() => null) as Record<string, unknown> | null;
  if (!b) return json(req, { error: "bad_request" }, 400);
  const name = str(b.name, 120), from = email(b.email), who = str(b.who, 40), message = str(b.message, 5000);
  if (!name || !from || !WHO.includes(who) || !message) return json(req, { error: "invalid" }, 400);
  try { await sendContactMessage(siteOf(req), { name, email: from, who, message }); }
  catch (e) { console.error("contact mail", (e as Error).message); return json(req, { error: "mail_error" }, 502); }
  return json(req, { ok: true });
}
