"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { GA_MEASUREMENT_ID, GTM_ID, analyticsEnabled, initAnalytics, trackPageView } from "@/lib/analytics";

/**
 * Loads GTM and/or GA4 and sends one page view per route.
 * Renders nothing (and loads nothing) when neither ID is configured.
 */
export default function Analytics() {
  const pathname = usePathname();
  const lastTracked = useRef<string | null>(null);

  useEffect(() => {
    if (!analyticsEnabled || !pathname) return;
    // Guards against duplicate sends for the same route (e.g. React Strict Mode
    // re-running effects in dev, or re-renders that don't change the path).
    if (lastTracked.current === pathname) return;

    initAnalytics();
    // Wait a frame so document.title reflects the new route's metadata.
    // The ref is updated only when the hit is actually sent, so a cancelled
    // frame (effect cleanup) doesn't swallow the page view.
    const frame = window.requestAnimationFrame(() => {
      if (lastTracked.current === pathname) return;
      lastTracked.current = pathname;
      trackPageView(pathname);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  if (!analyticsEnabled) return null;

  return (
    <>
      {GTM_ID && (
        <Script
          id="gtm-loader"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        />
      )}
      {GA_MEASUREMENT_ID && (
        <Script
          id="ga4-loader"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
      )}
    </>
  );
}
