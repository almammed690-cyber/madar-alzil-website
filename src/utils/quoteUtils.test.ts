import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildArticleRoutePath,
  buildArticlesRoutePath,
  buildGeneralWhatsAppUrl,
  buildQuoteSummaryText,
  buildServiceRouteHash,
  buildServiceWhatsAppUrl,
  buildWhatsAppUrl,
  computeLightboxPan,
  computeParallaxOffset,
  computePointerSpotlight,
  computeSubtleTilt,
  ensureTrailingSlashPath,
  filterProjectsByCategory,
  getAdjacentIndex,
  getConfirmedStats,
  getGalleryCardSpan,
  getProjectImagePositionClass,
  isArticlesHubRoute,
  isValidPhone,
  normalizeDigits,
  parseAppLocation,
  parseArticleSlug,
  parseServiceRoute,
  sanitizePhone,
  toggleAccordionId,
  validateQuoteForm,
} from './quoteUtils';
import {
  ARTICLES_META,
  filterArticlesByCategory,
} from '../data/articlesMeta';
import {
  BRAND_INFO,
  COMPANY_OVERVIEW,
  COMPANY_STATS,
  CONTACT_INFO,
  DEVELOPER_CREDIT,
  FAQ_ITEMS,
  HERO_IMAGE,
  PROJECT_GUIDE_CARDS,
  PROJECTS,
  SERVICES,
} from '../data/siteData';

test('normalizeDigits converts Arabic-Indic and Extended Arabic numerals to Latin digits', () => {
  assert.equal(normalizeDigits('٠٥٥١٢٣٤٥٦٧'), '0551234567');
  assert.equal(normalizeDigits('۰۵۵۹۶۸۸۹۵۴'), '0559688954');
  assert.equal(normalizeDigits('+966 55-123-4567'), '+966 55-123-4567');
});

test('isValidPhone validates formatted Arabic and Latin numbers while rejecting invalid input', () => {
  assert.equal(isValidPhone('+966559688954'), true);
  assert.equal(isValidPhone('٠٥٥٩٦٨٨٩٥٤'), true);
  assert.equal(isValidPhone('+966 50 123 4567'), true);
  assert.equal(isValidPhone('12345'), false);
  assert.equal(isValidPhone('abc559688954'), false);
  assert.equal(isValidPhone(''), false);
});

test('validateQuoteForm returns inline Arabic validation errors when fields are empty or invalid', () => {
  const emptyErrors = validateQuoteForm({ fullName: '  ', phone: '' });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);

  const validInput = validateQuoteForm({ fullName: 'أحمد العلي', phone: '+966559688954' });
  assert.equal(validInput.fullName, undefined);
  assert.equal(validInput.phone, undefined);

  const tooShortName = validateQuoteForm({ fullName: 'سع', phone: '+966559688954' });
  assert.ok(tooShortName.fullName);
  assert.equal(tooShortName.phone, undefined);
});

test('buildQuoteSummaryText includes وارف للمظلات والسواتر and omits empty details', () => {
  const withDetails = buildQuoteSummaryText({
    refCode: 'WRF-123456',
    fullName: 'صالح المنصور',
    phone: '+966559688954',
    serviceLabel: 'مظلات السيارات',
    details: 'مظلة لموقف سيارتين',
  });
  assert.match(withDetails, /وارف للمظلات والسواتر/);
  assert.match(withDetails, /WRF-123456/);
  assert.match(withDetails, /مظلة لموقف سيارتين/);

  const withoutDetails = buildQuoteSummaryText({
    refCode: 'WRF-654321',
    fullName: 'فهد القحطاني',
    phone: '+966559688954',
    serviceLabel: 'السواتر',
    details: '',
  });
  assert.doesNotMatch(withoutDetails, /التفاصيل:/);
});

test('buildWhatsAppUrl encodes Arabic messages safely and strips punctuation from phone', () => {
  assert.equal(buildWhatsAppUrl('+966559688954'), 'https://wa.me/966559688954');
  const url = buildWhatsAppUrl('+٩٦٦-٥٥-٩٦٨-٨٩٥٤', 'طلب عرض سعر');
  assert.ok(url.startsWith('https://wa.me/966559688954?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), 'طلب عرض سعر');
});

test('filterProjectsByCategory returns all 24 curated projects and covers all 5 services without duplicate photos across services', () => {
  assert.equal(SERVICES.length, 5);
  assert.equal(filterProjectsByCategory(PROJECTS, 'all').length, 24);
  const seenUrls = new Set<string>();
  for (const service of SERVICES) {
    const items = filterProjectsByCategory(PROJECTS, service.id);
    assert.ok(items.length >= 4, `Expected at least 4 projects for ${service.id}`);
    assert.ok(items.every((item) => item.category === service.id));
    for (const item of items) {
      assert.equal(
        seenUrls.has(item.imageUrl),
        false,
        `Image ${item.imageUrl} must not be duplicated across services`
      );
      seenUrls.add(item.imageUrl);
    }
  }
  assert.equal(sanitizePhone(' +966 55 968 8954 '), '+966559688954');
});

test('getAdjacentIndex wraps circularly for next and prev lightbox navigation', () => {
  assert.equal(getAdjacentIndex(0, 24, 'next'), 1);
  assert.equal(getAdjacentIndex(23, 24, 'next'), 0);
  assert.equal(getAdjacentIndex(0, 24, 'prev'), 23);
  assert.equal(getAdjacentIndex(5, 24, 'prev'), 4);
  assert.equal(getAdjacentIndex(0, 0, 'next'), -1);
});

test('getConfirmedStats hides unconfirmed or empty stats and returns only verified values', () => {
  assert.equal(getConfirmedStats(COMPANY_STATS).length, 0);
  const verified = getConfirmedStats([
    { id: 'a', label: 'مشروع', value: '120+', confirmed: true },
    { id: 'b', label: 'سنوات', value: '   ', confirmed: true },
    { id: 'c', label: 'عملاء', value: '80+', confirmed: false },
  ]);
  assert.equal(verified.length, 1);
  assert.equal(verified[0].id, 'a');
});

test('toggleAccordionId opens clicked item and collapses when clicked again', () => {
  assert.ok(FAQ_ITEMS.length === 6);
  assert.equal(toggleAccordionId(null, 'faq-types'), 'faq-types');
  assert.equal(toggleAccordionId('faq-types', 'faq-types'), null);
  assert.equal(toggleAccordionId('faq-types', 'faq-pricing'), 'faq-pricing');
});

test('service page routing parses valid service hashes and ignores section anchors', () => {
  assert.equal(buildServiceRouteHash('car-shades'), '#/services/car-shades');
  assert.equal(parseServiceRoute('#/services/car-shades'), 'car-shades');
  assert.equal(parseServiceRoute('#/services/fences/'), 'fences');
  assert.equal(parseServiceRoute('#/services/pergolas'), 'pergolas');
  assert.equal(parseServiceRoute('#services'), null);
  assert.equal(parseServiceRoute('#hero'), null);
  assert.equal(parseServiceRoute('#/services/unknown-service'), null);
  assert.equal(parseServiceRoute(''), null);
});

test('buildServiceWhatsAppUrl and buildGeneralWhatsAppUrl generate pre-filled Arabic quote messages', () => {
  const serviceUrl = buildServiceWhatsAppUrl('+966559688954', 'مظلات السيارات');
  assert.ok(serviceUrl.startsWith('https://wa.me/966559688954?text='));
  const decodedService = decodeURIComponent(serviceUrl.split('?text=')[1]);
  assert.match(decodedService, /مظلات السيارات/);
  assert.match(decodedService, /وارف للمظلات والسواتر/);

  const generalUrl = buildGeneralWhatsAppUrl('+966559688954');
  assert.ok(generalUrl.startsWith('https://wa.me/966559688954?text='));
  const decodedGeneral = decodeURIComponent(generalUrl.split('?text=')[1]);
  assert.match(decodedGeneral, /عرض سعر/);
  assert.match(decodedGeneral, /وارف للمظلات والسواتر/);

  assert.equal(buildGeneralWhatsAppUrl('+966559688954', 'أعمال السواتر').includes('text='), true);
});

test('all 5 services include 4 tailored FAQs with zero fabricated prices or warranties', () => {
  const seenIds = new Set<string>();
  for (const service of SERVICES) {
    assert.ok(service.faqs.length >= 4, `Expected at least 4 FAQs for ${service.id}`);
    const serviceFaqCorpus = service.faqs.map((f) => `${f.question}\n${f.answer}`).join('\n');
    assert.match(serviceFaqCorpus, /0559688954/);
    assert.doesNotMatch(
      serviceFaqCorpus,
      /\d+\s*(?:ريال|ر\.س|SAR)|ضمان\s*\d+\s*سنوات|خصم\s*\d+%/i
    );
    for (const faq of service.faqs) {
      assert.equal(seenIds.has(faq.id), false, `Duplicate FAQ id: ${faq.id}`);
      seenIds.add(faq.id);
      assert.ok(faq.question.trim().endsWith('؟'), `Expected Arabic question mark on ${faq.id}`);
    }
  }
});

test('computeSubtleTilt clamps rotation gently and stays zero at center or degenerate rect', () => {
  const rect = { left: 100, top: 200, width: 400, height: 300 };
  assert.deepEqual(computeSubtleTilt(300, 350, rect, 2), { rotateX: 0, rotateY: 0 });
  const corner = computeSubtleTilt(999, 999, rect, 2);
  assert.equal(corner.rotateY, 2);
  assert.equal(corner.rotateX, -2);
  assert.deepEqual(computeSubtleTilt(150, 250, { left: 0, top: 0, width: 0, height: 0 }, 2), {
    rotateX: 0,
    rotateY: 0,
  });
});

test('computeParallaxOffset stays subtle and caps smoothly at maxPx', () => {
  assert.equal(computeParallaxOffset(0), 0);
  assert.equal(computeParallaxOffset(-50), 0);
  assert.equal(computeParallaxOffset(100, 0.14, 64), 14);
  assert.equal(computeParallaxOffset(1200, 0.14, 64), 64);
});

test('computePointerSpotlight maps pointer coordinates to clamped percentages safely', () => {
  const rect = { left: 100, top: 50, width: 200, height: 100 };
  assert.deepEqual(computePointerSpotlight(200, 100, rect), { xPercent: 50, yPercent: 50 });
  assert.deepEqual(computePointerSpotlight(50, 10, rect), { xPercent: 0, yPercent: 0 });
  assert.deepEqual(computePointerSpotlight(500, 300, rect), { xPercent: 100, yPercent: 100 });
  assert.deepEqual(computePointerSpotlight(10, 10, { left: 0, top: 0, width: 0, height: 0 }), {
    xPercent: 50,
    yPercent: 50,
  });
});

test('getGalleryCardSpan creates balanced full rows with featured large cards and zero orphans', () => {
  // All 24 view: every 8 cards -> 2 featured (col-span-3 each = 6) + 6 standard (col-span-2 each = 12) = exact full rows
  let totalCols = 0;
  for (let i = 0; i < 24; i++) {
    const span = getGalleryCardSpan(i, 24, true);
    totalCols += span === 'featured' ? 3 : 2;
  }
  assert.equal(totalCols % 6, 0);
  assert.equal(getGalleryCardSpan(0, 24, true), 'featured');
  assert.equal(getGalleryCardSpan(1, 24, true), 'featured');
  assert.equal(getGalleryCardSpan(2, 24, true), 'standard');
  assert.equal(getGalleryCardSpan(8, 24, true), 'featured');

  // Category filter view: all cards prominent featured 2-column size
  assert.equal(getGalleryCardSpan(0, 4, false), 'featured');
  assert.equal(getGalleryCardSpan(3, 4, false), 'featured');
});

test('computeLightboxPan smoothly shifts opposite pointer within max bounds', () => {
  const rect = { left: 0, top: 0, width: 400, height: 300 };
  assert.deepEqual(computeLightboxPan(200, 150, rect, 18), { xPercent: 0, yPercent: 0 });
  assert.deepEqual(computeLightboxPan(400, 300, rect, 18), { xPercent: -18, yPercent: -18 });
  assert.deepEqual(computeLightboxPan(0, 0, rect, 18), { xPercent: 18, yPercent: 18 });
});

test('primary owner contact uses 0559688954 display and +966559688954 E.164/tel with international WhatsApp URL and developer credit links to Instagram only', () => {
  assert.equal(CONTACT_INFO.phoneDisplay, '0559688954');
  assert.equal(CONTACT_INFO.phoneE164, '+966559688954');
  assert.equal(CONTACT_INFO.phoneHref, 'tel:+966559688954');
  assert.equal(CONTACT_INFO.whatsappHref, 'https://wa.me/966559688954');
  assert.equal(buildWhatsAppUrl(CONTACT_INFO.phoneDisplay), 'https://wa.me/966559688954');
  assert.equal(buildWhatsAppUrl(CONTACT_INFO.phoneE164), 'https://wa.me/966559688954');
  assert.ok(
    buildServiceWhatsAppUrl(CONTACT_INFO.phoneDisplay, 'المظلات الخارجية').startsWith(
      'https://wa.me/966559688954?text='
    )
  );

  assert.equal(DEVELOPER_CREDIT.label, 'تصميم وتطوير الموقع:');
  assert.equal(DEVELOPER_CREDIT.handle, '@alm_92_y');
  assert.equal(DEVELOPER_CREDIT.instagramUrl, 'https://www.instagram.com/alm_92_y/');

  const allFaqAndGuideText = [
    ...FAQ_ITEMS.map((item) => item.answer),
    ...PROJECT_GUIDE_CARDS.flatMap((card) => card.points),
  ].join('\n');
  assert.match(allFaqAndGuideText, /0559688954/);

  assert.equal(BRAND_INFO.shortName, 'وارف');
  assert.equal(BRAND_INFO.fullName, 'وارف للمظلات والسواتر');
  const allSiteCopy = [
    BRAND_INFO.shortName,
    BRAND_INFO.subName,
    BRAND_INFO.fullName,
    HERO_IMAGE.url,
    HERO_IMAGE.alt,
    COMPANY_OVERVIEW.eyebrow,
    COMPANY_OVERVIEW.summary,
    allFaqAndGuideText,
  ].join('\n');
  assert.doesNotMatch(allSiteCopy, /إتقان|مدار الظل|itqan/i);
});

test('every project in PROJECTS has a unique tailored description, title, category label, and complete details', () => {
  assert.equal(PROJECTS.length, 24);
  const seenDescriptions = new Set<string>();
  const seenTitles = new Set<string>();

  for (const project of PROJECTS) {
    const desc = project.description.trim();
    const title = project.title.trim();

    assert.ok(project.categoryLabel.trim().length > 0, `Missing categoryLabel for ${project.id}`);
    assert.ok(title.length >= 8, `Title too short for ${project.id}`);
    assert.ok(desc.length >= 30, `Description too short for ${project.id}`);
    assert.equal(seenTitles.has(title), false, `Duplicate project title: ${title}`);
    assert.equal(seenDescriptions.has(desc), false, `Duplicate project description: ${desc}`);
    assert.ok(project.details.scope.trim().length > 0, `Missing scope for ${project.id}`);
    assert.ok(project.details.material.trim().length > 0, `Missing material for ${project.id}`);
    assert.ok(project.details.finish.trim().length > 0, `Missing finish for ${project.id}`);

    seenTitles.add(title);
    seenDescriptions.add(desc);
  }
});

test('getProjectImagePositionClass maps every project crop focus to a clean static Tailwind object-position class', () => {
  assert.equal(getProjectImagePositionClass('upper'), 'object-[50%_30%]');
  assert.equal(getProjectImagePositionClass('canopy'), 'object-[50%_40%]');
  assert.equal(getProjectImagePositionClass('center'), 'object-center');
  assert.equal(getProjectImagePositionClass(undefined), 'object-center');

  for (const project of PROJECTS) {
    assert.ok(
      ['upper', 'canopy', 'center'].includes(project.imageCropFocus),
      `Unexpected imageCropFocus for ${project.id}: ${project.imageCropFocus}`
    );
  }
});

test('parseAppLocation handles home, services, articles hub, all 10 article slugs, trailing slashes, and 404 fallback', () => {
  assert.deepEqual(parseAppLocation('/', ''), { type: 'home' });
  assert.deepEqual(parseAppLocation('/index.html', ''), { type: 'home' });
  assert.deepEqual(parseAppLocation('/', '#faq'), { type: 'home' });
  assert.deepEqual(parseAppLocation('/services/car-shades/', ''), {
    type: 'service',
    serviceId: 'car-shades',
  });
  assert.equal(buildArticlesRoutePath(), '/articles/');
  assert.equal(ensureTrailingSlashPath('/services/contracting'), '/services/contracting/');
  assert.equal(ensureTrailingSlashPath('/warranty'), '/warranty/');
  assert.equal(ensureTrailingSlashPath('/'), '/');
  assert.equal(ensureTrailingSlashPath('/#services'), '/#services');
  assert.equal(ensureTrailingSlashPath('/sitemap.xml'), '/sitemap.xml');
  assert.equal(isArticlesHubRoute('/articles/'), true);
  assert.deepEqual(parseAppLocation('/articles', ''), { type: 'articles' });
  assert.deepEqual(parseAppLocation('/articles/', ''), { type: 'articles' });
  assert.deepEqual(parseAppLocation('/', '#/articles'), { type: 'articles' });

  // Case-insensitive routing prevents false 404 / noindex on capitalized URLs
  assert.deepEqual(parseAppLocation('/Services/Contracting', ''), {
    type: 'extended-service',
    extendedServiceId: 'contracting',
  });
  assert.deepEqual(parseAppLocation('/SERVICES/SANDWICH-PANEL/', ''), {
    type: 'extended-service',
    extendedServiceId: 'sandwich-panel',
  });
  assert.deepEqual(parseAppLocation('/Warranty', ''), {
    type: 'static-page',
    pageId: 'warranty',
  });
  assert.deepEqual(parseAppLocation('/Services/Car-Shades/', ''), {
    type: 'service',
    serviceId: 'car-shades',
  });

  for (const article of ARTICLES_META) {
    const path = buildArticleRoutePath(article.slug);
    assert.equal(parseArticleSlug(path), article.slug);
    assert.deepEqual(parseAppLocation(path, ''), { type: 'article', slug: article.slug });
    assert.deepEqual(parseAppLocation(`${path.replace(/\/$/, '')}`, ''), {
      type: 'article',
      slug: article.slug,
    });
  }

  assert.deepEqual(parseAppLocation('/articles/non-existent-article', ''), {
    type: 'not-found',
  });
  assert.deepEqual(parseAppLocation('/some-unknown-page', ''), { type: 'not-found' });
});

test('filterArticlesByCategory returns all 10 articles or filtered category subsets cleanly', () => {
  assert.equal(filterArticlesByCategory(ARTICLES_META, 'all').length, 10);
  const carShades = filterArticlesByCategory(ARTICLES_META, 'car-shades');
  const fences = filterArticlesByCategory(ARTICLES_META, 'fences');
  assert.ok(carShades.length >= 3);
  assert.ok(fences.length >= 2);
  assert.ok(carShades.every((item) => item.categoryId === 'car-shades'));
  assert.ok(fences.every((item) => item.categoryId === 'fences'));
});
