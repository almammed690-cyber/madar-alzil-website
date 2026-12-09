import type { ProjectCategory, ProjectItem, ServiceId } from '../data/siteData';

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
    `طلب عرض سعر (${quote.refCode})`,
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
