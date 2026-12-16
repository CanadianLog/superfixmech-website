import "server-only";
import fs from "node:fs";
import path from "node:path";
import { all, get, run } from "./db";
import { randomToken } from "./auth";

/**
 * Photos attached to invoices. Files live next to the database (on Render: /var/data/uploads), shrunk to
 * at most 1600px and saved as JPEG so a 4 MB phone photo takes ~300 KB. Each photo is either shared with the
 * customer (shown on their invoice page and in the invoice email) or kept private for the team.
 */

export type InvoicePhoto = { id: number; invoice_id: number; token: string; filename: string; caption: string; shared: number; bytes: number; created_at: string };

export function uploadsDir(): string {
  const db = process.env.CRM_DB_PATH || path.join(process.cwd(), "data", "crm.db");
  const dir = path.join(path.dirname(db), "uploads");
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export function invoicePhotos(invoiceId: number, sharedOnly = false): InvoicePhoto[] {
  return all<InvoicePhoto>(`SELECT * FROM invoice_photos WHERE invoice_id = ?${sharedOnly ? " AND shared = 1" : ""} ORDER BY id`, invoiceId);
}

export function photoFile(p: Pick<InvoicePhoto, "filename">): string {
  return path.join(uploadsDir(), path.basename(p.filename));
}

const MAX_BYTES = 25 * 1024 * 1024;

/** Saves uploaded images for an invoice. Returns how many were saved and any that were skipped. */
export async function saveInvoicePhotos(invoiceId: number, files: File[], shared: boolean, userId: number | null): Promise<{ saved: number; skipped: string[] }> {
  const sharp = (await import("sharp")).default;
  let saved = 0;
  const skipped: string[] = [];
  for (const f of files) {
    if (!f || f.size === 0) continue;
    if (f.size > MAX_BYTES) {
      skipped.push(`${f.name} (over 25 MB)`);
      continue;
    }
    const input = Buffer.from(await f.arrayBuffer());
    let out: Buffer;
    try {
      out = await sharp(input, { failOn: "none" }).rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toBuffer();
    } catch {
      skipped.push(`${f.name} (not a photo the CRM can read; on iPhone, set Camera → Formats → Most Compatible)`);
      continue;
    }
    const token = randomToken(18);
    const filename = `inv${invoiceId}-${token}.jpg`;
    fs.writeFileSync(path.join(uploadsDir(), filename), out);
    run(
      "INSERT INTO invoice_photos (invoice_id, token, filename, caption, shared, bytes, uploaded_by) VALUES (?, ?, ?, ?, ?, ?, ?)",
      invoiceId,
      token,
      filename,
      "",
      shared ? 1 : 0,
      out.length,
      userId,
    );
    saved++;
  }
  return { saved, skipped };
}

export function deletePhotoRecord(id: number): number | null {
  const p = get<InvoicePhoto>("SELECT * FROM invoice_photos WHERE id = ?", id);
  if (!p) return null;
  run("DELETE FROM invoice_photos WHERE id = ?", id);
  try {
    fs.unlinkSync(photoFile(p));
  } catch {
    /* already gone */
  }
  return p.invoice_id;
}
