/** Tiny window-event bus so server-rendered buttons can reach the two global client widgets. */
export const OPEN_PALETTE = "portfolio:open-palette";
export const TOAST = "portfolio:toast";

export const openPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE));
export const toast = (message: string) => window.dispatchEvent(new CustomEvent<string>(TOAST, { detail: message }));

/** Copy text and report whether it worked. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
