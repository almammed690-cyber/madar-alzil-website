import type {
  CompanyStatItem,
  ProjectCategory,
  ProjectImageCropFocus,
  ProjectItem,
  ServiceId,
} from '../data/siteData';
import { ARTICLE_SLUGS } from '../data/articlesMeta';
import {
  EXTENDED_SERVICE_IDS,
  type ExtendedServiceId,
} from '../data/extendedServices';

export interface QuoteFormInput {
  fullName: string;
  phone: string;
  serviceId: ServiceId;
  details: string;
}

export interface QuoteFormErrors {
  fullName?: string;
  phone?: string;
}

export interface SubmittedQuote {
  refCode: string;
  fullName: string;
  phone: string;
  serviceLabel: string;
  details: string;
}

export function normalizeDigits(input: string): string {
  const arabicIndic = '٠١٢٣٤٥٦٧٨٩';
  const extendedArabic = '۰۱۲۳۴۵۶۷۸۹';
  return input
    .split('')
    .map((ch) => {
      const idx1 = arabicIndic.indexOf(ch);
      if (idx1 !== -1) return String(idx1);
      const idx2 = extendedArabic.indexOf(ch);
      if (idx2 !== -1) return String(idx2);
      return ch;
    })
    .join('');
}

export function sanitizePhone(raw: string): string {
  return normalizeDigits(raw).replace(/[\s\-()]/g, '');
}

export function isValidPhone(raw: string): boolean {
  const normalized = sanitizePhone(raw);
  return /^\+?\d{7,15}$/.test(normalized);
}

export function validateQuoteForm(input: Pick<QuoteFormInput, 'fullName' | 'phone'>): QuoteFormErrors {
  const errors: QuoteFormErrors = {};
  const trimmedName = input.fullName.trim();
  const trimmedPhone = input.phone.trim();

  if (trimmedName.length < 3) {
    errors.fullName = 'يرجى إدخال الاسم الكامل (3 أحرف على الأقل).';
  }
  if (!isValidPhone(trimmedPhone)) {
    errors.phone = 'يرجى إدخال رقم هاتف صحيح.';
  }

  return errors;
}

export function buildQuoteSummaryText(quote: SubmittedQuote): string {
  return [
    `طلب عرض سعر — وارف للمظلات والسواتر (${quote.refCode})`,
    `الاسم: ${quote.fullName}`,
    `الهاتف: ${quote.phone}`,
    `الخدمة: ${quote.serviceLabel}`,
    quote.details ? `التفاصيل: ${quote.details}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildWhatsAppUrl(phoneDigits: string, message?: string): string {
  let cleaned = sanitizePhone(phoneDigits).replace(/^\+/, '');
  if (/^05\d{8}$/.test(cleaned)) {
    cleaned = `966${cleaned.slice(1)}`;
  }
  if (!message || !message.trim()) {
    return `https://wa.me/${cleaned}`;
  }
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message.trim())}`;
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getAdjacentIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev'
): number {
  if (total <= 0) return -1;
  const normalizedCurrent = ((currentIndex % total) + total) % total;
  return direction === 'next'
    ? (normalizedCurrent + 1) % total
    : (normalizedCurrent - 1 + total) % total;
}

export function getConfirmedStats(stats: CompanyStatItem[]): CompanyStatItem[] {
  return stats.filter((item) => item.confirmed && item.value.trim().length > 0);
}

export function toggleAccordionId(currentOpenId: string | null, clickedId: string): string | null {
  return currentOpenId === clickedId ? null : clickedId;
}

const VALID_SERVICE_IDS: readonly ServiceId[] = [
  'car-shades',
  'outdoor-shades',
  'fences',
  'pergolas',
  'misc',
] as const;

export type StaticPageId =
  | 'about'
  | 'contact'
  | 'projects'
  | 'warranty'
  | 'privacy-policy'
  | 'prices'
  | 'balady-car-shade-rules';

const VALID_STATIC_PAGE_IDS: readonly StaticPageId[] = [
  'about',
  'contact',
  'projects',
  'warranty',
  'privacy-policy',
  'prices',
  'balady-car-shade-rules',
] as const;

export type AppRoute =
  | { type: 'home' }
  | { type: 'service'; serviceId: ServiceId }
  | { type: 'extended-service'; extendedServiceId: ExtendedServiceId }
  | { type: 'static-page'; pageId: StaticPageId }
  | { type: 'articles' }
  | { type: 'article'; slug: string }
  | { type: 'not-found' };

export function isValidServiceId(value: string): value is ServiceId {
  return (VALID_SERVICE_IDS as readonly string[]).includes(value);
}

export function isValidExtendedServiceId(value: string): value is ExtendedServiceId {
  return (EXTENDED_SERVICE_IDS as readonly string[]).includes(value);
}

export function isValidStaticPageId(value: string): value is StaticPageId {
  return (VALID_STATIC_PAGE_IDS as readonly string[]).includes(value);
}

export function ensureTrailingSlashPath(pathOrUrl: string): string {
  const trimmed = (pathOrUrl || '/').trim();
  if (!trimmed || trimmed === '/') return '/';
  if (/^(https?:|mailto:|tel:|#)/i.test(trimmed)) return trimmed;
  const hashIdx = trimmed.indexOf('#');
  const hashPart = hashIdx !== -1 ? trimmed.slice(hashIdx) : '';
  const withoutHash = hashIdx !== -1 ? trimmed.slice(0, hashIdx) : trimmed;
  const queryIdx = withoutHash.indexOf('?');
  const queryPart = queryIdx !== -1 ? withoutHash.slice(queryIdx) : '';
  const pathname = queryIdx !== -1 ? withoutHash.slice(0, queryIdx) : withoutHash;
  if (!pathname || pathname === '/') return `/${queryPart}${hashPart}`;
  if (/\.[a-z0-9]+$/i.test(pathname)) return `${pathname}${queryPart}${hashPart}`;
  const normalized = `/${pathname.replace(/^\/+|\/+$/g, '')}/`;
  return `${normalized}${queryPart}${hashPart}`;
}

export function buildServiceRoutePath(serviceId: ServiceId | ExtendedServiceId): string {
  return `/services/${serviceId}/`;
}

export function buildStaticPageRoutePath(pageId: StaticPageId): string {
  return `/${pageId}/`;
}

export function buildServiceRouteHash(serviceId: ServiceId): string {
  return `#/services/${serviceId}`;
}

export function buildArticlesRoutePath(): string {
  return '/articles/';
}

export function buildArticleRoutePath(slug: string): string {
  return `/articles/${slug}/`;
}

export function parseServiceRoute(routeOrHash: string): ServiceId | null {
  const cleaned = routeOrHash.trim().replace(/^#/, '');
  const match = cleaned.match(/^\/services\/([a-z-]+)\/?$/i);
  if (!match) return null;
  const candidate = match[1].toLowerCase();
  return isValidServiceId(candidate) ? candidate : null;
}

export function parseExtendedServiceRoute(routeOrHash: string): ExtendedServiceId | null {
  const cleaned = routeOrHash.trim().replace(/^#/, '');
  const match = cleaned.match(/^\/services\/([a-z-]+)\/?$/i);
  if (!match) return null;
  const candidate = match[1].toLowerCase();
  return isValidExtendedServiceId(candidate) ? candidate : null;
}

export function parseStaticPageRoute(routeOrHash: string): StaticPageId | null {
  const cleaned = routeOrHash.trim().replace(/^#/, '').replace(/\/+$/, '');
  const candidate = cleaned.replace(/^\//, '').toLowerCase();
  return isValidStaticPageId(candidate) ? candidate : null;
}

export function parseServiceLocation(pathname: string, hash = ''): ServiceId | null {
  return parseServiceRoute(pathname) ?? parseServiceRoute(hash);
}

export function parseArticleSlug(routeOrHash: string): string | null {
  const cleaned = routeOrHash.trim().replace(/^#/, '');
  const match = cleaned.match(/^\/articles\/([a-z0-9-]+)\/?$/i);
  if (!match) return null;
  const candidate = match[1].toLowerCase();
  return ARTICLE_SLUGS.includes(candidate) ? candidate : null;
}

export function isArticlesHubRoute(routeOrHash: string): boolean {
  const cleaned = routeOrHash.trim().replace(/^#/, '');
  return /^\/articles\/?$/i.test(cleaned);
}

export function parseAppLocation(pathname: string, hash = ''): AppRoute {
  const normalizedPath = (pathname || '/').trim().replace(/\/+$/, '').toLowerCase() || '/';
  const normalizedHash = (hash || '').trim();

  const serviceFromPath = parseServiceRoute(normalizedPath);
  if (serviceFromPath) {
    return { type: 'service', serviceId: serviceFromPath };
  }

  const extendedServiceFromPath = parseExtendedServiceRoute(normalizedPath);
  if (extendedServiceFromPath) {
    return { type: 'extended-service', extendedServiceId: extendedServiceFromPath };
  }

  const staticPageFromPath = parseStaticPageRoute(normalizedPath);
  if (staticPageFromPath) {
    return { type: 'static-page', pageId: staticPageFromPath };
  }

  if (isArticlesHubRoute(normalizedPath)) {
    return { type: 'articles' };
  }

  const articleFromPath = parseArticleSlug(normalizedPath);
  if (articleFromPath) {
    return { type: 'article', slug: articleFromPath };
  }

  if (normalizedPath === '/' || normalizedPath === '/index.html') {
    const serviceFromHash = parseServiceRoute(normalizedHash);
    if (serviceFromHash) {
      return { type: 'service', serviceId: serviceFromHash };
    }
    const extendedServiceFromHash = parseExtendedServiceRoute(normalizedHash);
    if (extendedServiceFromHash) {
      return { type: 'extended-service', extendedServiceId: extendedServiceFromHash };
    }
    const staticPageFromHash = parseStaticPageRoute(normalizedHash);
    if (staticPageFromHash) {
      return { type: 'static-page', pageId: staticPageFromHash };
    }
    if (isArticlesHubRoute(normalizedHash)) {
      return { type: 'articles' };
    }
    const articleFromHash = parseArticleSlug(normalizedHash);
    if (articleFromHash) {
      return { type: 'article', slug: articleFromHash };
    }
    return { type: 'home' };
  }

  return { type: 'not-found' };
}

export const DEFAULT_WHATSAPP_INQUIRY =
  'السلام عليكم، أرغب في الاستفسار وطلب عرض سعر من شركة وارف للمظلات والسواتر.';

export function buildGeneralWhatsAppUrl(phoneDigits: string, serviceTitle?: string): string {
  if (serviceTitle && serviceTitle.trim()) {
    return buildServiceWhatsAppUrl(phoneDigits, serviceTitle.trim());
  }
  return buildWhatsAppUrl(phoneDigits, DEFAULT_WHATSAPP_INQUIRY);
}

export function buildServiceWhatsAppUrl(phoneDigits: string, serviceTitle: string): string {
  const message = `السلام عليكم، أرغب في طلب عرض سعر لخدمة: ${serviceTitle} من شركة وارف للمظلات والسواتر.`;
  return buildWhatsAppUrl(phoneDigits, message);
}

export function computeSubtleTilt(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxDeg = 3.2
): { rotateX: number; rotateY: number } {
  if (rect.width <= 0 || rect.height <= 0 || maxDeg <= 0) {
    return { rotateX: 0, rotateY: 0 };
  }
  const relX = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
  const relY = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));
  const rotateY = Number((relX * maxDeg).toFixed(2));
  const rotateX = Number((-relY * maxDeg).toFixed(2));
  return { rotateX, rotateY };
}

export function computePointerSpotlight(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number }
): { xPercent: number; yPercent: number } {
  if (rect.width <= 0 || rect.height <= 0) {
    return { xPercent: 50, yPercent: 50 };
  }
  const xPercent = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
  const yPercent = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
  return {
    xPercent: Number(xPercent.toFixed(1)),
    yPercent: Number(yPercent.toFixed(1)),
  };
}

export function getGalleryCardSpan(
  index: number,
  total: number,
  isAllView: boolean
): 'featured' | 'standard' {
  if (!isAllView) {
    return 'featured';
  }
  if (total % 8 === 0) {
    return index % 8 < 2 ? 'featured' : 'standard';
  }
  return 'standard';
}

export function computeLightboxPan(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxShiftPercent = 18
): { xPercent: number; yPercent: number } {
  if (rect.width <= 0 || rect.height <= 0 || maxShiftPercent <= 0) {
    return { xPercent: 0, yPercent: 0 };
  }
  const relX = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
  const relY = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));
  return {
    xPercent: Number((-relX * maxShiftPercent).toFixed(2)),
    yPercent: Number((-relY * maxShiftPercent).toFixed(2)),
  };
}

export function computeParallaxOffset(
  scrollY: number,
  factor = 0.14,
  maxPx = 64
): number {
  if (!Number.isFinite(scrollY) || scrollY <= 0 || factor <= 0 || maxPx <= 0) {
    return 0;
  }
  return Number(Math.min(scrollY * factor, maxPx).toFixed(1));
}

export function getProjectImagePositionClass(focus?: ProjectImageCropFocus): string {
  switch (focus) {
    case 'upper':
      return 'object-[50%_30%]';
    case 'canopy':
      return 'object-[50%_40%]';
    case 'center':
    default:
      return 'object-center';
  }
}



