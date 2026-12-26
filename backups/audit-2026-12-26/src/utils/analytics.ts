declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA4_ID_PATTERN = /^G-[A-Z0-9]{6,16}$/i;
const PLACEHOLDER_GA4_PATTERN = /^G-(?:X+|0+|TEST[A-Z0-9]*|EXAMPLE[A-Z0-9]*|YOUR[A-Z0-9]*)$/i;
export const GA4_SCRIPT_ELEMENT_ID = 'waref-ga4-script';

let initializedMeasurementId: string | null = null;

/**
 * Validates and normalizes a Google Analytics 4 Measurement ID (e.g. G-ABC123DEF4).
 * Returns an empty string if unset, malformed, or a placeholder value.
 */
export function normalizeGaMeasurementId(rawId?: string): string {
  if (!rawId) return '';
  const cleaned = rawId.trim().toUpperCase();
  if (!cleaned || PLACEHOLDER_GA4_PATTERN.test(cleaned)) {
    return '';
  }
  return GA4_ID_PATTERN.test(cleaned) ? cleaned : '';
}

export function isValidGaMeasurementId(rawId?: string): boolean {
  return normalizeGaMeasurementId(rawId).length > 0;
}

export function getConfiguredGaMeasurementId(): string {
  const raw =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_GA_MEASUREMENT_ID
      ? String(import.meta.env.VITE_GA_MEASUREMENT_ID)
      : '';
  return normalizeGaMeasurementId(raw);
}

/**
 * Loads Google Analytics 4 (gtag.js) cleanly once when a valid VITE_GA_MEASUREMENT_ID
 * is configured. Does nothing when unconfigured or running outside the browser.
 */
export function initGoogleAnalytics(explicitId?: string): boolean {
  const measurementId = normalizeGaMeasurementId(explicitId ?? getConfiguredGaMeasurementId());
  if (!measurementId || typeof document === 'undefined' || typeof window === 'undefined') {
    return false;
  }

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args);
    };
  }

  const alreadyLoaded =
    Boolean(document.getElementById(GA4_SCRIPT_ELEMENT_ID)) ||
    Boolean(
      document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${measurementId}"]`)
    );

  if (!alreadyLoaded) {
    const script = document.createElement('script');
    script.id = GA4_SCRIPT_ELEMENT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  if (initializedMeasurementId !== measurementId) {
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      send_page_view: false,
    });
    initializedMeasurementId = measurementId;
  }

  return true;
}

/**
 * Sends a clean GA4 page_view event on route change when GA4 is active.
 */
export function trackPageView(path: string, title?: string): boolean {
  if (!initializedMeasurementId || typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return false;
  }
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  window.gtag('event', 'page_view', {
    page_path: normalizedPath,
    page_title: title || (typeof document !== 'undefined' ? document.title : undefined),
    page_location:
      typeof window !== 'undefined' && window.location ? window.location.href : undefined,
  });
  return true;
}
