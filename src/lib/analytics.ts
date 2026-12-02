/**
 * Google Tag Manager / Google Analytics 4 configuration.
 *
 * IDs come from NEXT_PUBLIC_* env vars, which Next.js inlines at build time.
 * A missing, empty or malformed ID resolves to `null`, and every caller skips
 * that integration silently. The strict format check also guarantees the value
 * is safe to interpolate into the inline bootstrap scripts.
 *
 * Privacy: never push personal or sensitive data (email, phone, tax ID,
 * passwords, customer or document data) into dataLayer or gtag events.
 * Page paths are sent without query string or hash for the same reason.
 */

const GTM_ID_PATTERN = /^GTM-[A-Z0-9]{4,12}$/;
const GA_ID_PATTERN = /^G-[A-Z0-9]{4,16}$/;

function readId(raw: string | undefined, pattern: RegExp): string | null {
  const value = raw?.trim().toUpperCase();
  return value && pattern.test(value) ? value : null;
}

// Must be written as literal `process.env.NEXT_PUBLIC_*` so Next.js can inline them.
export const GTM_ID = readId(process.env.NEXT_PUBLIC_GTM_ID, GTM_ID_PATTERN);
export const GA_MEASUREMENT_ID = readId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, GA_ID_PATTERN);

export const analyticsEnabled = Boolean(GTM_ID || GA_MEASUREMENT_ID);

type DataLayerEntry = Record<string, unknown> | IArguments;

declare global {
  interface Window {
    dataLayer?: DataLayerEntry[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

/**
 * Set up dataLayer/gtag once, before any page view is sent, so calls are
 * queued in the right order even if gtag.js / gtm.js haven't loaded yet.
 */
export function initAnalytics(): void {
  if (initialized || typeof window === "undefined" || !analyticsEnabled) return;
  initialized = true;

  window.dataLayer = window.dataLayer || [];

  if (GTM_ID) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  }

  if (GA_MEASUREMENT_ID) {
    if (typeof window.gtag !== "function") {
      window.gtag = function gtag() {
        // gtag.js expects the raw `arguments` object, not an array.
        window.dataLayer!.push(arguments);
      };
    }
    window.gtag("js", new Date());
    // Page views are sent manually on every route change (see trackPageView),
    // so the automatic one on load is turned off to avoid double counting.
    window.gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });
  }
}

/**
 * Send one page view for a client-side route. Only the pathname is sent.
 * - GA4 (direct): `page_view` event via gtag (initial auto page_view is disabled in config).
 * - GTM: a `virtual_page_view` dataLayer event for GTM triggers to use.
 */
export function trackPageView(pathname: string): void {
  if (typeof window === "undefined" || !analyticsEnabled) return;

  const pagePath = pathname || "/";
  const pageLocation = `${window.location.origin}${pagePath}`;
  const pageTitle = document.title;

  try {
    if (GA_MEASUREMENT_ID && typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        send_to: GA_MEASUREMENT_ID,
        page_path: pagePath,
        page_location: pageLocation,
        page_title: pageTitle,
      });
    }

    if (GTM_ID) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "virtual_page_view",
        page_path: pagePath,
        page_location: pageLocation,
        page_title: pageTitle,
      });
    }
  } catch {
    // Analytics must never break the page.
  }
}
