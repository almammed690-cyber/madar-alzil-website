import type {
  CompanyStatItem,
  ProjectCategory,
  ProjectImageCropFocus,
  ProjectItem,
  ServiceId,
} from '../data/siteData';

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
    errors.fullName = 'يرجى إدخال الاسم الكامل (٣ أحرف على الأقل).';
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
  const cleaned = sanitizePhone(phoneDigits).replace(/^\+/, '');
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

export function isValidServiceId(value: string): value is ServiceId {
  return (VALID_SERVICE_IDS as readonly string[]).includes(value);
}

export function buildServiceRoutePath(serviceId: ServiceId): string {
  return `/services/${serviceId}`;
}

export function buildServiceRouteHash(serviceId: ServiceId): string {
  return `#/services/${serviceId}`;
}

export function parseServiceRoute(routeOrHash: string): ServiceId | null {
  const cleaned = routeOrHash.trim().replace(/^#/, '');
  const match = cleaned.match(/^\/services\/([a-z-]+)\/?$/);
  if (!match) return null;
  const candidate = match[1];
  return isValidServiceId(candidate) ? candidate : null;
}

export function parseServiceLocation(pathname: string, hash = ''): ServiceId | null {
  return parseServiceRoute(pathname) ?? parseServiceRoute(hash);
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



