import { KINDS, audit, currentAdmin, type Kind } from "@/lib/admin";
import { docFile, refOf } from "@/lib/adminData";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EXT: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "application/pdf": "pdf" };

/** One uploaded document, decrypted, for a signed-in admin. Never cached; every view is logged. */
export async function GET(req: Request) {
  const a = await currentAdmin().catch(() => null);
  if (!a || a.mustChange) return new Response("Please log in at /admin/", { status: 401 });
  const u = new URL(req.url), kind = u.searchParams.get("k") as Kind, id = Number(u.searchParams.get("id"));
  if (!KINDS.includes(kind) || !Number.isInteger(id) || id < 1) return new Response("Not found", { status: 404 });
  const f = await docFile(kind, id);
  if (!f) return new Response("Not found", { status: 404 });
  const name = `${refOf(kind, f.owner)}-${f.field}.${EXT[f.mime] ?? "bin"}`;
  await audit(a.email, u.searchParams.get("dl") ? "Downloaded document" : "Viewed document", `${refOf(kind, f.owner)} ${f.field}`);
  return new Response(new Uint8Array(f.data), { headers: {
    "content-type": f.mime, "cache-control": "no-store, private", "x-content-type-options": "nosniff",
    "content-security-policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox",
    "content-disposition": `${u.searchParams.get("dl") ? "attachment" : "inline"}; filename="${name}"`,
  } });
}
