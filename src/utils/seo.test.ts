import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ARTICLES_CONTENT,
  countArticleWords,
  countWords,
  getArticleContentBySlug,
} from '../data/articlesContent';
import { ARTICLE_CATEGORIES, ARTICLES_META } from '../data/articlesMeta';
import {
  COMPANY_OVERVIEW,
  FAQ_ITEMS,
  HERO_HIGHLIGHTS,
  HERO_IMAGE,
  HERO_PROMO_OFFER,
  isPromoOfferActive,
  PROJECT_GUIDE_CARDS,
  PROJECTS,
  SERVICES,
} from '../data/siteData';
import { buildArticleRoutePath, buildServiceRoutePath, parseServiceLocation } from './quoteUtils';
import { EXTENDED_SERVICES } from '../data/extendedServices';
import {
  ARTICLES_HUB_SEO_META,
  HOME_SEO_META,
  NOT_FOUND_SEO_META,
  OFFICIAL_SITE_URL,
  SERVICE_SEO_META,
  STATIC_PAGES_SEO_META,
  buildAbsoluteAssetUrl,
  buildArticleJsonLd,
  buildArticlesHubJsonLd,
  buildCanonicalUrl,
  buildExtendedServiceJsonLd,
  buildHomeJsonLd,
  buildRobotsTxt,
  buildServiceJsonLd,
  buildSitemapXml,
  buildStaticPageJsonLd,
  getArticleSeoMeta,
  getExtendedServiceSeoMeta,
  getSiteBaseUrl,
  resolveOfficialSiteBaseUrl,
} from './seo';
import type { StaticPageId } from './quoteUtils';

import {
  HOME_H1_TEXT,
  HOME_HERO_DESCRIPTION,
  HOME_HERO_EYEBROW,
  HOME_HERO_TAGLINE,
  renderArticlePrerenderHtml,
  renderArticlesHubPrerenderHtml,
  renderExtendedServicePrerenderHtml,
  renderHomePrerenderHtml,
  renderServicePrerenderHtml,
  renderStaticPagePrerenderHtml,
} from './prerenderHtml';

test('official domain defaults to https://warifmazalat.com and rejects placeholder domains', () => {
  assert.equal(OFFICIAL_SITE_URL, 'https://warifmazalat.com');
  assert.equal(getSiteBaseUrl(), 'https://warifmazalat.com');
  assert.equal(resolveOfficialSiteBaseUrl(''), 'https://warifmazalat.com');
  assert.equal(resolveOfficialSiteBaseUrl('https://example.com/'), 'https://warifmazalat.com');
  assert.equal(resolveOfficialSiteBaseUrl('https://yourdomain.com'), 'https://warifmazalat.com');
  assert.equal(resolveOfficialSiteBaseUrl('http://localhost:3000'), 'https://warifmazalat.com');
  assert.equal(resolveOfficialSiteBaseUrl('https://www.warifmazalat.com/'), 'https://warifmazalat.com');
  assert.equal(resolveOfficialSiteBaseUrl('http://warifmazalat.com/'), 'https://warifmazalat.com');
  assert.equal(resolveOfficialSiteBaseUrl('https://warifmazalat.com/'), 'https://warifmazalat.com');
});

test('clean URL path routing parses /services/<id> and maintains legacy #/services/<id> compatibility', () => {
  assert.equal(buildServiceRoutePath('car-shades'), '/services/car-shades/');
  assert.equal(parseServiceLocation('/services/car-shades', ''), 'car-shades');
  assert.equal(parseServiceLocation('/services/outdoor-shades/', ''), 'outdoor-shades');
  assert.equal(parseServiceLocation('/', '#/services/fences'), 'fences');
  assert.equal(parseServiceLocation('/', '#/services/pergolas/'), 'pergolas');
  assert.equal(parseServiceLocation('/', '#services'), null);
  assert.equal(parseServiceLocation('/services/non-existent', ''), null);
  assert.equal(parseServiceLocation('/', ''), null);
});

test('canonical and asset URL builders normalize slashes cleanly on official domain', () => {
  assert.equal(buildCanonicalUrl('/', 'https://warifmazalat.com/'), 'https://warifmazalat.com/');
  assert.equal(
    buildCanonicalUrl('/services/car-shades', 'https://warifmazalat.com/'),
    'https://warifmazalat.com/services/car-shades/'
  );
  assert.equal(
    buildCanonicalUrl('/services/contracting/', 'https://warifmazalat.com'),
    'https://warifmazalat.com/services/contracting/'
  );
  assert.equal(
    buildCanonicalUrl('/articles/best-car-shades-riyadh', 'https://warifmazalat.com'),
    'https://warifmazalat.com/articles/best-car-shades-riyadh/'
  );
  assert.equal(buildCanonicalUrl('/services/fences', ''), '/services/fences/');
  assert.equal(
    buildAbsoluteAssetUrl(
      '/images/enhanced/waref-riyadh-shades-pergolas-hero.jpg',
      'https://warifmazalat.com'
    ),
    'https://warifmazalat.com/images/enhanced/waref-riyadh-shades-pergolas-hero.jpg'
  );
});

test('all indexable pages (home, 5 services, articles hub, 10 articles) have unique branded titles and descriptions', () => {
  assert.equal(ARTICLES_META.length, 10);
  const allMetas = [
    HOME_SEO_META,
    ARTICLES_HUB_SEO_META,
    ...SERVICES.map((service) => SERVICE_SEO_META[service.id]),
    ...EXTENDED_SERVICES.map((service) => getExtendedServiceSeoMeta(service)),
    ...Object.values(STATIC_PAGES_SEO_META),
    ...ARTICLES_META.map((article) => getArticleSeoMeta(article)),
  ];
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const paths = new Set<string>();

  for (const meta of allMetas) {
    assert.ok(meta.title.includes('وارف'), `Title must include brand name: ${meta.title}`);
    assert.ok(
      meta.title.length >= 25 && meta.title.length <= 75,
      `Title length out of range (${meta.title.length}): ${meta.title}`
    );
    assert.ok(
      meta.description.length >= 100 && meta.description.length <= 210,
      `Description length out of range (${meta.description.length}): ${meta.description}`
    );
    assert.equal(titles.has(meta.title), false, `Duplicate page title: ${meta.title}`);
    assert.equal(
      descriptions.has(meta.description),
      false,
      `Duplicate meta description: ${meta.description}`
    );
    assert.equal(paths.has(meta.path), false, `Duplicate canonical path: ${meta.path}`);
    titles.add(meta.title);
    descriptions.add(meta.description);
    paths.add(meta.path);
  }

  assert.equal(NOT_FOUND_SEO_META.robots, 'noindex, nofollow');
});

test('home JSON-LD preserves literal title/description and includes Organization, Business, WebSite, and FAQPage', () => {
  assert.equal(
    HOME_SEO_META.title,
    'وارف للمظلات والسواتر | مظلات وسواتر وبرجولات الرياض'
  );
  assert.equal(
    HOME_SEO_META.description,
    'وارف للمظلات والسواتر الرياض – تركيب مظلات سيارات ومظلات منازل، سواتر شرائح حديد وقص ليزر، برجولات وجلسات خارجية، وغرف ساندوتش بانل بتشطيب متقن. اطلب عرض سعر الآن.'
  );

  const schema = buildHomeJsonLd('https://warifmazalat.com', SERVICES);
  const serialized = JSON.stringify(schema);
  const graph = schema['@graph'] as Array<Record<string, unknown>>;

  assert.equal(schema['@context'], 'https://schema.org');
  assert.equal(graph.length, 4);

  const org = graph.find((node) => node['@type'] === 'Organization');
  assert.ok(org);
  assert.equal(org.url, 'https://warifmazalat.com/');
  assert.equal(org.email, 'info@warifmazalat.com');

  const business = graph.find((node) => node['@type'] === 'HomeAndConstructionBusiness');
  assert.ok(business);
  assert.equal(business.name, 'وارف للمظلات والسواتر — الرياض');
  assert.equal(business.telephone, '+966559688954');
  assert.equal(business.email, 'info@warifmazalat.com');
  assert.equal((business.areaServed as Record<string, unknown>).name, 'الرياض وأحياؤها');
  assert.deepEqual(business.openingHoursSpecification, [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens: '08:00',
      closes: '22:00',
    },
  ]);

  const faqNode = graph.find((node) => node['@type'] === 'FAQPage');
  assert.ok(faqNode, 'Expected FAQPage schema on home page');
  assert.equal((faqNode.mainEntity as unknown[]).length, FAQ_ITEMS.length);

  assert.doesNotMatch(serialized, /streetAddress|aggregateRating|"review"|\[اكتب|\[أضف/i);
});

test('service, articles hub, and article JSON-LD generate valid schemas with Service, BreadcrumbList, and FAQPage on warifmazalat.com', () => {
  for (const service of SERVICES) {
    const schema = buildServiceJsonLd('https://warifmazalat.com', service, PROJECTS);
    const graph = schema['@graph'] as Array<Record<string, unknown>>;
    const serviceNode = graph.find((node) => node['@type'] === 'Service');
    const breadcrumb = graph.find((node) => node['@type'] === 'BreadcrumbList');
    const faqNode = graph.find((node) => node['@type'] === 'FAQPage');

    assert.ok(serviceNode, `Missing Service schema for ${service.id}`);
    assert.equal(serviceNode.url, `https://warifmazalat.com/services/${service.id}/`);
    assert.equal(
      (serviceNode.areaServed as Record<string, unknown>).name,
      'الرياض وأحياؤها',
      `Expected Riyadh areaServed for ${service.id}`
    );
    assert.ok(
      SERVICE_SEO_META[service.id].title.includes('الرياض'),
      `Expected Riyadh in SEO title for ${service.id}`
    );
    assert.ok(
      SERVICE_SEO_META[service.id].description.includes('الرياض'),
      `Expected Riyadh in SEO description for ${service.id}`
    );
    assert.ok(breadcrumb, `Missing BreadcrumbList schema for ${service.id}`);
    assert.equal((breadcrumb.itemListElement as unknown[]).length, 2);
    if (service.faqs.length > 0) {
      assert.ok(faqNode, `Expected FAQPage schema for ${service.id}`);
    }
  }

  const hubSchema = buildArticlesHubJsonLd('https://warifmazalat.com', ARTICLES_META);
  const hubGraph = hubSchema['@graph'] as Array<Record<string, unknown>>;
  const collectionNode = hubGraph.find((node) => node['@type'] === 'CollectionPage');
  assert.ok(collectionNode);
  assert.equal(collectionNode.url, 'https://warifmazalat.com/articles/');

  for (const article of ARTICLES_META) {
    const relatedService = SERVICES.find((s) => s.id === article.serviceId) ?? null;
    const schema = buildArticleJsonLd('https://warifmazalat.com', article, relatedService);
    const graph = schema['@graph'] as Array<Record<string, unknown>>;
    const articleNode = graph.find((node) => node['@type'] === 'Article');
    const breadcrumb = graph.find((node) => node['@type'] === 'BreadcrumbList');
    assert.ok(articleNode, `Missing Article schema for ${article.slug}`);
    assert.equal(articleNode.headline, article.title);
    assert.equal(articleNode.datePublished, article.publishedAt);
    assert.ok(breadcrumb);
    assert.equal((breadcrumb.itemListElement as unknown[]).length, 3);
  }
});

test('prerenderHtml produces complete semantic HTML with single H1, real images with dimensions, tracking attributes, and zero placeholders', () => {
  const pages = [
    renderHomePrerenderHtml(SERVICES, PROJECTS, ARTICLES_META),
    ...SERVICES.map((service) =>
      renderServicePrerenderHtml(service, PROJECTS, ARTICLES_META, SERVICES)
    ),
    ...EXTENDED_SERVICES.map((service) => renderExtendedServicePrerenderHtml(service)),
    ...(Object.keys(STATIC_PAGES_SEO_META) as StaticPageId[]).map((pageId) =>
      renderStaticPagePrerenderHtml(pageId)
    ),
    renderArticlesHubPrerenderHtml(ARTICLES_META, ARTICLES_HUB_SEO_META.description),
    ...ARTICLES_META.map((article) =>
      renderArticlePrerenderHtml(
        article,
        getArticleContentBySlug(article.slug),
        SERVICES.find((s) => s.id === article.serviceId) ?? null,
        []
      )
    ),
  ];

  // Validate JSON-LD for extended services includes Service, BreadcrumbList, and FAQPage when FAQs exist
  for (const ext of EXTENDED_SERVICES) {
    const extGraph = (buildExtendedServiceJsonLd('https://warifmazalat.com', ext)['@graph'] ??
      []) as Array<Record<string, unknown>>;
    assert.ok(extGraph.some((n) => n['@type'] === 'Service'));
    assert.ok(extGraph.some((n) => n['@type'] === 'BreadcrumbList'));
    if (ext.faqs.length > 0) {
      assert.ok(extGraph.some((n) => n['@type'] === 'FAQPage'));
    }
  }
  for (const pageId of Object.keys(STATIC_PAGES_SEO_META) as StaticPageId[]) {
    const pageGraph = (buildStaticPageJsonLd('https://warifmazalat.com', pageId)['@graph'] ??
      []) as Array<Record<string, unknown>>;
    assert.ok(pageGraph.some((n) => n['@type'] === 'BreadcrumbList'));
  }

  assert.equal(HOME_HERO_EYEBROW, 'تركيب مظلات سيارات، سواتر، برجولات ومقاولات');
  assert.equal(HOME_H1_TEXT, 'مظلات وسواتر الرياض');
  assert.equal(
    HOME_HERO_DESCRIPTION,
    'ننفذ المظلات والسواتر والبرجولات والمشاريع الإنشائية بالرياض بجودة عالية وضمان واضح، مع تسعير سريع عبر الواتساب.'
  );
  assert.equal(
    HOME_HERO_TAGLINE,
    'خصم يصل إلى 30% على تركيب المظلات والسواتر بالرياض — معاينة ورفع مقاسات مجاني'
  );
  assert.ok(pages[0].includes(`<p>${HOME_HERO_EYEBROW}</p>`));
  assert.ok(pages[0].includes(`<h1>${HOME_H1_TEXT}</h1>`));
  assert.ok(pages[0].includes(`<p>${HOME_HERO_DESCRIPTION}</p>`));
  assert.ok(pages[0].includes(`<p>${HOME_HERO_TAGLINE}</p>`));
  assert.ok(pages[0].includes('<p>خصم 30%</p>'));
  assert.ok(!pages[0].includes('على خدمات المظلات والسواتر'));
  assert.ok(
    pages[0].indexOf(`<h1>${HOME_H1_TEXT}</h1>`) > pages[0].indexOf(`<p>${HOME_HERO_EYEBROW}</p>`)
  );
  assert.ok(
    pages[0].indexOf(`<p>${HOME_HERO_DESCRIPTION}</p>`) >
      pages[0].indexOf(`<h1>${HOME_H1_TEXT}</h1>`)
  );
  assert.ok(
    pages[0].indexOf(`<p>${HOME_HERO_TAGLINE}</p>`) >
      pages[0].indexOf(`<p>${HOME_HERO_DESCRIPTION}</p>`)
  );
  assert.ok(
    pages[0].indexOf('<p>خصم 30%</p>') > pages[0].indexOf(`<p>${HOME_HERO_TAGLINE}</p>`)
  );
  assert.ok(
    !pages[0].includes('وارف للمظلات والسواتر بالرياض — تركيب مظلات سيارات وسواتر وبرجولات بضمان معتمد')
  );
  assert.equal(isPromoOfferActive({ ...HERO_PROMO_OFFER, isActive: false }), false);
  assert.equal(
    isPromoOfferActive(
      { ...HERO_PROMO_OFFER, isActive: true, expiresAt: '2026-01-01T00:00:00Z' },
      new Date('2026-06-01T00:00:00Z')
    ),
    false
  );
  assert.equal(
    isPromoOfferActive(
      { ...HERO_PROMO_OFFER, isActive: true, expiresAt: '2027-01-01T00:00:00Z' },
      new Date('2026-06-01T00:00:00Z')
    ),
    true
  );
  assert.equal(
    isPromoOfferActive({ ...HERO_PROMO_OFFER, isActive: true, expiresAt: 'invalid-date' }),
    false
  );
  assert.ok(pages[0].includes('info@warifmazalat.com'));
  assert.ok(pages[0].includes('<span dir="ltr">0559688954</span>'));
  assert.ok(pages[0].includes('href="tel:+966559688954"'));
  assert.doesNotMatch(pages[0], /\[اكتب رقم السجل هنا\]|\[اكتب ساعات العمل هنا\]|\[أضف رابط الحساب\]|وصلت إلى الرياض/);

  for (const html of pages) {
    const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
    assert.equal(h1Count, 1, `Expected exactly one H1, got ${h1Count}`);
    assert.doesNotMatch(html, /<noscript/i);
    assert.match(html, /data-event="click_call"/);
    assert.match(html, /data-event="click_whatsapp"/);

    const imgTags = html.match(/<img\s[^>]+>/g) ?? [];
    const firstImg = imgTags[0];
    assert.ok(firstImg, 'Expected at least one pre-rendered <img> tag');
    assert.match(firstImg, /fetchpriority="high"/);
    assert.match(firstImg, /loading="eager"/);
    for (const img of imgTags) {
      assert.match(img, /width="\d+"/);
      assert.match(img, /height="\d+"/);
      assert.match(img, /alt="[^"]+"/);
    }
  }
});

test('all 10 required articles have complete Arabic body sections, valid related slugs, and zero fabricated prices or warranties', () => {
  const requiredSlugs = [
    'best-car-shades-riyadh',
    'pvc-vs-polycarbonate-shades',
    'car-shade-cost-factors',
    'types-of-privacy-fences',
    'iron-and-laser-cut-fences',
    'choosing-outdoor-pergolas',
    'protect-car-from-sun-heat',
    'car-shade-installation-steps',
    'fixed-vs-retractable-shades',
    'choosing-shades-and-fences-contractor',
  ];
  assert.deepEqual(
    ARTICLES_META.map((a) => a.slug),
    requiredSlugs
  );
  assert.equal(Object.keys(ARTICLES_CONTENT).length, 10);

  for (const meta of ARTICLES_META) {
    const content = getArticleContentBySlug(meta.slug);
    assert.ok(content, `Missing article content for ${meta.slug}`);
    assert.ok(content.keyTakeaways.length >= 3, `Too few takeaways in ${meta.slug}`);
    assert.ok(content.sections.length >= 2, `Too few sections in ${meta.slug}`);
    assert.equal(meta.relatedSlugs.length, 3, `Expected 3 related articles for ${meta.slug}`);
    assert.ok(meta.publishedAt && meta.publishedLabel, `Missing publish date for ${meta.slug}`);
    assert.ok(meta.updatedAt && meta.updatedLabel, `Missing updatedAt for ${meta.slug}`);
    assert.ok(content.directAnswer.length > 0, `Missing directAnswer for ${meta.slug}`);
    assert.ok(
      countWords(content.directAnswer) <= 60,
      `directAnswer exceeds 60 words in ${meta.slug}: ${countWords(content.directAnswer)}`
    );
    const totalWords = countArticleWords(content);
    assert.ok(
      totalWords >= 900 && totalWords <= 1200,
      `Article word count out of 900-1200 range in ${meta.slug}: ${totalWords}`
    );
    assert.ok(content.comparisonTable.headers.length >= 3, `Missing comparison table headers in ${meta.slug}`);
    assert.ok(content.comparisonTable.rows.length >= 3, `Missing comparison table rows in ${meta.slug}`);
    assert.ok(content.steps.length >= 4, `Too few numbered steps in ${meta.slug}`);
    assert.equal(content.images.length, 3, `Expected exactly 3 inline images in ${meta.slug}`);
    const publicDir = path.resolve(process.cwd(), 'public');
    for (const img of content.images) {
      assert.ok(img.alt.trim().length >= 10, `Weak alt text in ${meta.slug}`);
      assert.equal(
        fs.existsSync(path.join(publicDir, img.url.replace(/^\//, ''))),
        true,
        `Missing article inline image on disk: ${img.url}`
      );
    }
    assert.ok(
      content.sections.some((sec) => sec.subsections && sec.subsections.length > 0),
      `Expected H3 subsections in ${meta.slug}`
    );
    for (const rel of meta.relatedSlugs) {
      assert.notEqual(rel, meta.slug);
      assert.ok(requiredSlugs.includes(rel), `Invalid relatedSlug ${rel} in ${meta.slug}`);
    }

    const bodyText = [
      meta.title,
      meta.excerpt,
      content.directAnswer,
      ...content.keyTakeaways,
      ...content.sections.flatMap((s) => [
        s.heading,
        ...s.paragraphs,
        ...(s.bullets ?? []),
        ...(s.subsections ?? []).flatMap((sub) => [
          sub.heading,
          ...sub.paragraphs,
          ...(sub.bullets ?? []),
        ]),
      ]),
      ...content.comparisonTable.rows.flat(),
      ...content.steps.flatMap((st) => [st.title, st.detail]),
    ].join('\n');

    // No invented prices/warranties/fake stats
    assert.doesNotMatch(
      bodyText,
      /\d+\s*(?:ريال|ر\.س|SAR)|ضمان\s*\d+\s*سنوات|خصم\s*\d+%/i,
      `Found unverified price or warranty claim in ${meta.slug}`
    );
  }

  // Categories match requested labels
  assert.deepEqual(
    ARTICLE_CATEGORIES.map((c) => c.label),
    ['الكل', 'مظلات سيارات', 'سواتر', 'برجولات', 'نصائح وأسعار']
  );

  // Article 10 links directly to car-shades and fences instead of misc
  const contractorMeta = ARTICLES_META.find((a) => a.slug === 'choosing-shades-and-fences-contractor');
  const contractorContent = getArticleContentBySlug('choosing-shades-and-fences-contractor');
  assert.ok(contractorMeta && contractorContent);
  assert.equal(contractorMeta.serviceId, 'car-shades');
  assert.equal(contractorMeta.secondaryServiceId, 'fences');
  assert.ok(contractorContent.internalLinks.some((l) => l.path === '/services/car-shades'));
  assert.ok(contractorContent.internalLinks.some((l) => l.path === '/services/fences'));
  assert.equal(
    contractorContent.internalLinks.some((l) => l.path === '/services/misc'),
    false
  );
  const contractorHtml = renderArticlePrerenderHtml(
    contractorMeta,
    contractorContent,
    SERVICES.find((s) => s.id === contractorMeta.serviceId) ?? null,
    []
  );
  const contractorArticleBody =
    contractorHtml.match(/<article>[\s\S]*?<\/article>/)?.[0] ?? contractorHtml;
  assert.ok(contractorArticleBody.includes('href="/services/car-shades/"'));
  assert.ok(contractorArticleBody.includes('href="/services/fences/"'));
  assert.equal(contractorArticleBody.includes('href="/services/misc/"'), false);
  assert.ok(contractorArticleBody.includes('<table'));
  assert.ok(contractorArticleBody.includes('<ol>'));
  assert.ok(contractorArticleBody.includes('<h3>'));
});

test('all referenced SEO-renamed images (services, projects, and articles) exist on disk in public/', () => {
  const publicDir = path.resolve(process.cwd(), 'public');
  const referencedUrls = new Set<string>([
    HERO_IMAGE.url,
    HOME_SEO_META.ogImage,
    ...SERVICES.flatMap((service) => [
      service.primaryImage.url,
      ...service.secondaryImages.map((img) => img.url),
      SERVICE_SEO_META[service.id].ogImage,
    ]),
    ...PROJECTS.map((project) => project.imageUrl),
    ...ARTICLES_META.map((article) => article.coverImage.url),
  ]);

  for (const url of referencedUrls) {
    assert.ok(url.startsWith('/images/enhanced/'), `Unexpected image path: ${url}`);
    assert.doesNotMatch(url, /(car-shade|outdoor-shade|screen|pergola|misc)-0\d\.jpg|itqan/i);
    const filePath = path.join(publicDir, url.replace(/^\//, ''));
    assert.equal(fs.existsSync(filePath), true, `Missing image file on disk: ${filePath}`);
  }
});

test('site content covers all core scopes without clichés or repetitive keyword stuffing', () => {
  const requiredScopes = [
    'المظلات',
    'السواتر',
    'البرجولات',
    'الجلسات الخارجية',
    'الهناجر',
    'محطات الوقود',
    'الساندوتش بانل',
    'المقاولات والإنشاءات',
  ];

  const corpus = [
    ...HERO_HIGHLIGHTS.flatMap((h) => [h.label, h.sublabel]),
    ...SERVICES.flatMap((s) => [
      s.title,
      s.subtitle,
      s.description,
      ...s.specs,
      ...s.materialOptions.flatMap((m) => [m.title, m.description]),
    ]),
    ...PROJECTS.flatMap((p) => [p.title, p.description, p.imageAlt]),
    COMPANY_OVERVIEW.heading,
    COMPANY_OVERVIEW.summary,
    ...PROJECT_GUIDE_CARDS.flatMap((c) => [c.title, c.summary, ...c.points]),
    ...FAQ_ITEMS.flatMap((f) => [f.question, f.answer]),
  ].join('\n');

  for (const scope of requiredScopes) {
    assert.ok(corpus.includes(scope), `Expected core business scope to appear cleanly: ${scope}`);
  }

  assert.doesNotMatch(
    corpus,
    /أصحاب الذوق الرفيع|الخيار الأفضل|الجودة بلا حدود|مظلات الرياض|سواتر الرياض|من تنفيذ وارف/
  );
});

test('programmatic buildSitemapXml & public/sitemap.xml, robots.txt, and llms.txt use warifmazalat.com with zero placeholders and valid assets', () => {
  const generatedRobots = buildRobotsTxt(OFFICIAL_SITE_URL);
  const robotsContent = fs.readFileSync(path.resolve(process.cwd(), 'public', 'robots.txt'), 'utf-8');
  assert.equal(robotsContent.trim(), generatedRobots.trim());
  assert.match(robotsContent, /^User-agent:\s*\*/m);
  assert.match(robotsContent, /^Allow:\s*\//m);
  assert.match(robotsContent, /^Sitemap:\s*https:\/\/warifmazalat\.com\/sitemap\.xml$/m);
  assert.doesNotMatch(robotsContent, /^Disallow:\s*\/$/m);

  // Also ensure passing a placeholder URL falls back cleanly to official domain
  const fallbackSitemap = buildSitemapXml('https://example.com/', SERVICES, ARTICLES_META);
  assert.doesNotMatch(fallbackSitemap, /example\.com|yourdomain\.com/i);

  const generatedSitemap = buildSitemapXml(OFFICIAL_SITE_URL, SERVICES, ARTICLES_META);
  const sitemapContent = fs.readFileSync(
    path.resolve(process.cwd(), 'public', 'sitemap.xml'),
    'utf-8'
  );
  assert.equal(sitemapContent.trim(), generatedSitemap.trim());

  assert.ok(sitemapContent.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(sitemapContent.includes('</urlset>'));
  assert.doesNotMatch(sitemapContent, /example\.com|yourdomain\.com/i);
  assert.doesNotMatch(sitemapContent, /<changefreq>|<priority>/i);
  assert.doesNotMatch(sitemapContent, /\/404/i);

  const locs = [...sitemapContent.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const imageLocs = [...sitemapContent.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(
    (m) => m[1]
  );

  // 1 home + 5 core services + 8 extended services + 7 static pages + 1 articles hub + 10 articles = 32 unique canonical URLs
  assert.equal(locs.length, 32);
  assert.equal(new Set(locs).size, 32, 'Duplicate canonical URL found in sitemap');
  for (const loc of locs) {
    assert.ok(loc.startsWith('https://warifmazalat.com/'), `Non-official loc URL: ${loc}`);
  }

  // Valid ISO lastmod appears on all 32 canonical URLs
  const lastmods = [...sitemapContent.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
  assert.equal(lastmods.length, locs.length);
  for (const dateStr of lastmods) {
    assert.match(dateStr, /^\d{4}-\d{2}-\d{2}$/, `Invalid lastmod date: ${dateStr}`);
  }

  assert.ok(imageLocs.length >= 32);
  const publicDir = path.resolve(process.cwd(), 'public');
  const uniqueSitemapImages = new Set(imageLocs);
  const enhancedFiles = fs
    .readdirSync(path.join(publicDir, 'images', 'enhanced'))
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  for (const filename of enhancedFiles) {
    assert.equal(
      uniqueSitemapImages.has(`https://warifmazalat.com/images/enhanced/${filename}`),
      true,
      `Enhanced image missing from sitemap.xml: ${filename}`
    );
  }
  for (const imgLoc of imageLocs) {
    assert.ok(imgLoc.startsWith('https://warifmazalat.com/images/'), `Bad image:loc: ${imgLoc}`);
    const relPath = imgLoc.replace('https://warifmazalat.com/', '');
    assert.equal(fs.existsSync(path.join(publicDir, relPath)), true, `Missing sitemap image: ${relPath}`);
  }

  assert.ok(locs.includes('https://warifmazalat.com/'));
  assert.ok(locs.includes('https://warifmazalat.com/articles/'));
  for (const loc of locs) {
    assert.ok(loc.endsWith('/'), `Expected trailing slash in sitemap loc: ${loc}`);
  }
  for (const service of SERVICES) {
    assert.ok(locs.includes(`https://warifmazalat.com/services/${service.id}/`));
  }
  for (const service of EXTENDED_SERVICES) {
    assert.ok(locs.includes(`https://warifmazalat.com/services/${service.id}/`));
  }
  for (const pageMeta of Object.values(STATIC_PAGES_SEO_META)) {
    assert.ok(locs.includes(`https://warifmazalat.com${pageMeta.path}/`));
  }
  for (const article of ARTICLES_META) {
    assert.ok(locs.includes(`https://warifmazalat.com${buildArticleRoutePath(article.slug)}`));
  }

  const llmsContent = fs.readFileSync(path.resolve(process.cwd(), 'public', 'llms.txt'), 'utf-8');
  assert.match(llmsContent, /^#\s+وارف للمظلات والسواتر/m);
  assert.doesNotMatch(llmsContent, /example\.com|yourdomain\.com/i);
  assert.ok(llmsContent.includes('+966559688954'));
  assert.ok(llmsContent.includes('https://warifmazalat.com/articles/'));
  for (const service of SERVICES) {
    assert.ok(llmsContent.includes(`https://warifmazalat.com/services/${service.id}/`));
  }
  for (const service of EXTENDED_SERVICES) {
    assert.ok(llmsContent.includes(`https://warifmazalat.com/services/${service.id}/`));
  }
  for (const pageMeta of Object.values(STATIC_PAGES_SEO_META)) {
    assert.ok(llmsContent.includes(`https://warifmazalat.com${pageMeta.path}/`));
  }
  for (const article of ARTICLES_META) {
    assert.ok(llmsContent.includes(`https://warifmazalat.com/articles/${article.slug}/`));
  }
});


