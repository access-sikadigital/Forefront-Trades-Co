/** Push an event to the GTM dataLayer. Safe to call before GTM loads. */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}

type Fbq = (...args: unknown[]) => void;

/**
 * Send a Meta Pixel standard event. `eventId` lets Meta dedupe it against the same
 * event sent server-side (Conversions API) later. Safe to call before the pixel loads.
 */
export function trackMeta(event: string, params: Record<string, unknown> = {}, eventId?: string) {
  if (typeof window === "undefined") return;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (!fbq) return;
  if (eventId) fbq("track", event, params, { eventID: eventId });
  else fbq("track", event, params);
}

/** A unique id for one conversion, shared by the pixel, the dataLayer and the lead sent to GHL. */
export function newEventId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
