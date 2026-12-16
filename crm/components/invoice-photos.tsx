import { deleteInvoicePhoto, setPhotoShared, uploadInvoicePhotos } from "@/lib/actions";
import { invoicePhotos } from "@/lib/photos";
import { ActionForm, ConfirmButton, SubmitButton } from "./forms";
import { Card } from "./ui";

/** Team view: add photos to an invoice and choose which ones the customer sees. */
export function InvoicePhotosCard({ invoiceId, locked = false }: { invoiceId: number; locked?: boolean }) {
  const photos = invoicePhotos(invoiceId);
  const shown = photos.filter((p) => p.shared).length;
  return (
    <Card title={`Photos${photos.length ? ` (${photos.length})` : ""}`} actions={photos.length ? <span className="text-xs text-stone-500">{shown} shown to customer</span> : undefined}>
      <div className="space-y-4 text-sm">
        {photos.length > 0 && (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {photos.map((p) => (
              <li key={p.id} className={`overflow-hidden rounded-lg border ${p.shared ? "border-emerald-300" : "border-stone-200"}`}>
                <a href={`/api/photos/${p.id}`} target="_blank" rel="noreferrer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/api/photos/${p.id}`} alt="" className="aspect-square w-full bg-stone-100 object-cover" loading="lazy" />
                </a>
                <div className="flex items-center justify-between gap-1 px-2 py-1.5">
                  <form action={setPhotoShared}>
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="shared" value={p.shared ? "0" : "1"} />
                    <button
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${p.shared ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" : "bg-stone-100 text-stone-600 hover:bg-stone-200"}`}
                      title={p.shared ? "Click to hide from the customer" : "Click to show the customer"}
                    >
                      {p.shared ? "✓ Customer sees" : "Private"}
                    </button>
                  </form>
                  <form action={deleteInvoicePhoto}>
                    <input type="hidden" name="id" value={p.id} />
                    <ConfirmButton className="text-xs text-stone-400 hover:text-rose-700" message="Delete this photo?">
                      Delete
                    </ConfirmButton>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
        {!locked && (
          <ActionForm action={uploadInvoicePhotos} className="space-y-3">
            <input type="hidden" name="invoice_id" value={invoiceId} />
            <input type="file" name="photos" accept="image/*" multiple className="block w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-stone-900 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2">
                <input type="checkbox" name="shared" defaultChecked className="h-4 w-4 accent-amber-500" />
                Show these to the customer (invoice page &amp; email)
              </label>
              <SubmitButton className="btn-ghost" pendingText="Uploading…">Add photos</SubmitButton>
            </div>
            <p className="text-xs text-stone-400">Untick to keep photos private for your records. You can change each photo later by tapping its label.</p>
          </ActionForm>
        )}
        {locked && photos.length === 0 && <p className="text-stone-400">No photos.</p>}
      </div>
    </Card>
  );
}

/** Customer view: the photos marked to share. */
export function SharedPhotos({ invoiceId }: { invoiceId: number }) {
  const photos = invoicePhotos(invoiceId, true);
  if (!photos.length) return null;
  return (
    <section className="mt-8">
      <div className="label">Photos</div>
      <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((p) => (
          <a key={p.id} href={`/p/photo/${p.token}.jpg`} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-lg border border-stone-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/p/photo/${p.token}.jpg`} alt="Job photo" className="aspect-square w-full object-cover print:aspect-auto" loading="lazy" />
          </a>
        ))}
      </div>
    </section>
  );
}
