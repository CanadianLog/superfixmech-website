/**
 * Shared page scroll lock for overlays (mobile menu, booking popup). Each overlay
 * locks while open; the page scrolls again only when every lock is released, so
 * overlays that open and close in quick succession can't leave the page stuck.
 */
let holders = 0;

export function lockPageScroll(): () => void {
  holders += 1;
  document.body.style.overflow = "hidden";
  let released = false;
  return () => {
    if (released) return;
    released = true;
    holders -= 1;
    if (holders === 0) document.body.style.overflow = "";
  };
}
