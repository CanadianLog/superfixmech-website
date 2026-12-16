import fs from "node:fs";
import { get } from "@/lib/db";
import { photoFile, type InvoicePhoto } from "@/lib/photos";

export const dynamic = "force-dynamic";

/** A photo the customer can see: only ones marked "show to customer", by their unguessable link. */
export async function GET(_: Request, { params }: { params: Promise<{ token: string }> }) {
  const token = (await params).token.replace(/\.jpg$/i, "");
  const p = get<InvoicePhoto>("SELECT * FROM invoice_photos WHERE token = ? AND shared = 1", token);
  if (!p || !fs.existsSync(photoFile(p))) return new Response("Not found", { status: 404 });
  return new Response(fs.readFileSync(photoFile(p)), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=3600" } });
}
