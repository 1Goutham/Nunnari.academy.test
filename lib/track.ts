/** Send an event to Google Analytics, if the tag is on the page (it is only on the live domain). */
export function track(event: string, params?: Record<string, string>) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", event, params);
}
