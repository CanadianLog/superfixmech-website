import fs from "node:fs";
import { currentUser } from "@/lib/auth";
import { get } from "@/lib/db";
import { photoFile, type InvoicePhoto } from "@/lib/photos";

export const dynamic = "force-dynamic";

/** A photo for the team (any photo, signed-in users only). */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await currentUser())) return new Response("Not found", { status: 404 });
  const p = get<InvoicePhoto>("SELECT * FROM invoice_photos WHERE id = ?", Number((await params).id));
  if (!p || !fs.existsSync(photoFile(p))) return new Response("Not found", { status: 404 });
  return new Response(fs.readFileSync(photoFile(p)), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, max-age=86400" } });
}
