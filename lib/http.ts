import type { Site } from "@/lib/mail";

/** Shared helpers for the sign-up routes. The main site (static) posts here too. */
const ORIGINS = ["https://iskulindia.org", "https://www.iskulindia.org", "https://agri.iskulindia.org"];
export const cors = (req: Request): Record<string, string> => {
  const o = req.headers.get("origin") ?? "";
  return ORIGINS.includes(o) || /^https:\/\/iskullindia-[a-z0-9-]+\.vercel\.app$/.test(o)
    ? { "access-control-allow-origin": o, "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "content-type", vary: "origin" }
    : {};
};
export const json = (req: Request, body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...cors(req) } });

/* Best-effort per-IP limit on sign-ups (in memory). Set high because a whole school often signs up from one connection. */
const hits = new Map<string, number[]>();
export const limited = (ip: string) => {
  const now = Date.now(), list = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  list.push(now); hits.set(ip, list);
  return list.length > 300;
};
export const ipOf = (req: Request) => (req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown").trim();

export const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
/** Optional email: kept only long enough to send the confirmation, never stored. */
export const email = (v: unknown) => { const e = str(v, 160); return /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[a-z]{2,}$/i.test(e) ? e : ""; };
/** Sign-ups from the main site's pages get emails from info@, the rest from agrikul@. */
export const siteOf = (req: Request): Site => {
  const o = req.headers.get("origin") ?? "";
  return /^https:\/\/(www\.)?iskulindia\.org$/.test(o) || /^https:\/\/iskullindia-[a-z0-9-]+\.vercel\.app$/.test(o) ? "main" : "agri";
};
export const ref = (site: Site, kind: "S" | "I" | "T", id: number) => `${site === "main" ? "ISK" : "AGK"}-${kind}-${String(id).padStart(6, "0")}`;

/** Choices on the main site's teacher form. */
export const EXPERIENCE = ["No experience yet", "Less than 1 year", "1 to 3 years", "3 to 5 years", "5 to 10 years", "More than 10 years"];

export const MIME = { jpeg: "image/jpeg", png: "image/png", pdf: "application/pdf" } as const;
/** File type from its first bytes, not from the name or the browser's claim. */
export const sniff = (b: Buffer): keyof typeof MIME | null =>
  b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff ? "jpeg"
  : b.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47])) ? "png"
  : b.subarray(0, 4).toString("latin1") === "%PDF" ? "pdf" : null;
