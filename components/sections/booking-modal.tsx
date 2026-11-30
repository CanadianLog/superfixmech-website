"use client";

import { useEffect, useState } from "react";
import { BookingRequestForm } from "@/components/sections/booking-request-form";
import { lockPageScroll } from "@/lib/scroll-lock";
import { company } from "@/lib/site-data";

// Links to these pages open the booking form in a popup instead of navigating.
// The pages themselves still carry the form, so the links work without JavaScript
// and when opened in a new tab.
const POPUP_PATHS = new Set(["/online-booking", "/contact"]);

export function BookingModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link || link.getAttribute("target") === "_blank") return;
      const url = new URL(link.getAttribute("href")!, window.location.href);
      if (url.origin !== window.location.origin || !POPUP_PATHS.has(url.pathname)) return;
      event.preventDefault();
      setOpen(true);
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  useEffect(() => {
    if (!open) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    const unlockScroll = lockPageScroll();
    document.addEventListener("keydown", handleKey);
    return () => {
      unlockScroll();
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-3 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:p-6"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Request an appointment"
        className="booking-dialog relative flex w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#eedca7] bg-[#fff9e8] px-4 py-2.5 md:px-5">
          <p className="text-sm text-[#5f4714]">
            Prefer to call?{" "}
            <a href="tel:+16133667009" className="font-semibold underline">
              {company.phone}
            </a>
          </p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="flex h-11 shrink-0 items-center gap-1.5 rounded-full border border-[#9b7a2d] bg-white px-4 text-sm font-bold text-[#2f2512] transition hover:bg-[#f4e3b0]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            Close
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <BookingRequestForm compact />
        </div>
      </div>
    </div>
  );
}
