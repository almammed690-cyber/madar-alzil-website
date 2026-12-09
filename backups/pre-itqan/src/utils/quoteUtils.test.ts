import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildQuoteSummaryText,
  buildWhatsAppUrl,
  filterProjectsByCategory,
  isValidPhone,
  normalizeDigits,
  sanitizePhone,
  validateQuoteForm,
} from './quoteUtils';
import { PROJECTS } from '../data/siteData';

test('normalizeDigits converts Arabic-Indic and Extended Arabic numerals to Latin digits', () => {
  assert.equal(normalizeDigits('٠٥٥١٢٣٤٥٦٧'), '0551234567');
  assert.equal(normalizeDigits('۷۷۹۲۶۰۰۴۸'), '779260048');
  assert.equal(normalizeDigits('+966 55-123-4567'), '+966 55-123-4567');
});

test('isValidPhone validates formatted Arabic and Latin numbers while rejecting invalid input', () => {
  assert.equal(isValidPhone('779260048'), true);
  assert.equal(isValidPhone('٧٧٩٢٦٠٠٤٨'), true);
  assert.equal(isValidPhone('+966 50 123 4567'), true);
  assert.equal(isValidPhone('12345'), false);
  assert.equal(isValidPhone('abc779260048'), false);
  assert.equal(isValidPhone(''), false);
});

test('validateQuoteForm returns inline Arabic validation errors when fields are empty or invalid', () => {
  const emptyErrors = validateQuoteForm({ fullName: '  ', phone: '' });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);

  const shortNameErrors = validateQuoteForm({ fullName: 'علي', phone: '779260048' });
  assert.equal(shortNameErrors.fullName, undefined);
  assert.equal(shortNameErrors.phone, undefined);

  const tooShortName = validateQuoteForm({ fullName: 'سع', phone: '779260048' });
  assert.ok(tooShortName.fullName);
  assert.equal(tooShortName.phone, undefined);
});

test('buildQuoteSummaryText formats all fields cleanly and omits empty details', () => {
  const withDetails = buildQuoteSummaryText({
    refCode: 'MZ-123456',
    fullName: 'عبدالله السبيعي',
    phone: '779260048',
    serviceLabel: 'مظلات سيارات',
    details: 'مظلة لموقف سيارتين',
  });
  assert.match(withDetails, /MZ-123456/);
  assert.match(withDetails, /عبدالله السبيعي/);
  assert.match(withDetails, /مظلة لموقف سيارتين/);

  const withoutDetails = buildQuoteSummaryText({
    refCode: 'MZ-654321',
    fullName: 'خالد الدوسري',
    phone: '779260048',
    serviceLabel: 'سواتر خصوصية',
    details: '',
  });
  assert.doesNotMatch(withoutDetails, /التفاصيل:/);
});

test('buildWhatsAppUrl encodes Arabic messages safely and strips punctuation from phone', () => {
  assert.equal(buildWhatsAppUrl('779260048'), 'https://wa.me/779260048');
  const url = buildWhatsAppUrl('٧٧٩-٢٦٠-٠٤٨', 'طلب عرض سعر');
  assert.ok(url.startsWith('https://wa.me/779260048?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), 'طلب عرض سعر');
});

test('filterProjectsByCategory returns all items for all and filters accurately per category', () => {
  assert.equal(filterProjectsByCategory(PROJECTS, 'all').length, PROJECTS.length);
  const pergolas = filterProjectsByCategory(PROJECTS, 'pergolas');
  assert.ok(pergolas.length > 0);
  assert.ok(pergolas.every((item) => item.category === 'pergolas'));
  assert.equal(sanitizePhone(' 779 260 048 '), '779260048');
});
