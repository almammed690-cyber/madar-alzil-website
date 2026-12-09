import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  COMPANY_OVERVIEW,
  FAQ_ITEMS,
  HERO_HIGHLIGHTS,
  HERO_IMAGE,
  PROJECT_GUIDE_CARDS,
  PROJECTS,
  SERVICES,
} from '../data/siteData';
import { buildServiceRoutePath, parseServiceLocation } from './quoteUtils';
import {
  HOME_SEO_META,
  SERVICE_SEO_META,
  buildAbsoluteAssetUrl,
  buildCanonicalUrl,
  buildHomeJsonLd,
  buildServiceJsonLd,
} from './seo';

test('clean URL path routing parses /services/<id> and maintains legacy #/services/<id> compatibility', () => {
  assert.equal(buildServiceRoutePath('car-shades'), '/services/car-shades');
  assert.equal(parseServiceLocation('/services/car-shades', ''), 'car-shades');
  assert.equal(parseServiceLocation('/services/outdoor-shades/', ''), 'outdoor-shades');
  assert.equal(parseServiceLocation('/', '#/services/fences'), 'fences');
  assert.equal(parseServiceLocation('/', '#/services/pergolas/'), 'pergolas');
  assert.equal(parseServiceLocation('/', '#services'), null);
  assert.equal(parseServiceLocation('/services/non-existent', ''), null);
  assert.equal(parseServiceLocation('/', ''), null);
});

test('canonical and asset URL builders normalize slashes cleanly with and without base domain', () => {
  assert.equal(buildCanonicalUrl('/', 'https://waref-shades.sa/'), 'https://waref-shades.sa/');
  assert.equal(
    buildCanonicalUrl('/services/car-shades/', 'https://waref-shades.sa/'),
    'https://waref-shades.sa/services/car-shades'
  );
  assert.equal(buildCanonicalUrl('/services/fences', ''), '/services/fences');
  assert.equal(
    buildAbsoluteAssetUrl('/images/enhanced/waref-riyadh-shades-pergolas-hero.jpg', 'https://waref-shades.sa'),
    'https://waref-shades.sa/images/enhanced/waref-riyadh-shades-pergolas-hero.jpg'
  );
});

test('all pages have unique branded titles and descriptive meta descriptions', () => {
  const allMetas = [HOME_SEO_META, ...SERVICES.map((service) => SERVICE_SEO_META[service.id])];
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const meta of allMetas) {
    assert.ok(meta.title.includes('وارف'), `Title must include brand name: ${meta.title}`);
    assert.ok(meta.title.length >= 30 && meta.title.length <= 75, `Title length out of range: ${meta.title}`);
    assert.ok(
      meta.description.length >= 110 && meta.description.length <= 210,
      `Description length out of range: ${meta.description}`
    );
    assert.equal(titles.has(meta.title), false, `Duplicate page title: ${meta.title}`);
    assert.equal(descriptions.has(meta.description), false, `Duplicate meta description: ${meta.description}`);
    titles.add(meta.title);
    descriptions.add(meta.description);
  }
});

test('home JSON-LD includes HomeAndConstructionBusiness, WebSite, and FAQPage with zero unverified claims', () => {
  const schema = buildHomeJsonLd('https://waref-shades.sa', SERVICES, FAQ_ITEMS);
  const serialized = JSON.stringify(schema);
  const graph = schema['@graph'] as Array<Record<string, unknown>>;

  assert.equal(schema['@context'], 'https://schema.org');
  assert.equal(graph.length, 3);

  const business = graph.find((node) => node['@type'] === 'HomeAndConstructionBusiness');
  assert.ok(business);
  assert.equal(business.telephone, '+966559688954');
  assert.equal((business.areaServed as Record<string, unknown>).name, 'الرياض');

  const faqNode = graph.find((node) => node['@type'] === 'FAQPage');
  assert.ok(faqNode);
  assert.equal((faqNode.mainEntity as unknown[]).length, FAQ_ITEMS.length);

  // Strict honesty check: no unverified street address, aggregateRating, or fake reviews
  assert.doesNotMatch(serialized, /streetAddress|aggregateRating|"review"/i);
});

test('service JSON-LD includes Service and BreadcrumbList with clean canonical URLs', () => {
  for (const service of SERVICES) {
    const schema = buildServiceJsonLd('https://waref-shades.sa', service, PROJECTS);
    const graph = schema['@graph'] as Array<Record<string, unknown>>;
    const serviceNode = graph.find((node) => node['@type'] === 'Service');
    const breadcrumb = graph.find((node) => node['@type'] === 'BreadcrumbList');

    assert.ok(serviceNode, `Missing Service schema for ${service.id}`);
    assert.equal(serviceNode.url, `https://waref-shades.sa/services/${service.id}`);
    assert.ok(breadcrumb, `Missing BreadcrumbList schema for ${service.id}`);
    assert.equal((breadcrumb.itemListElement as unknown[]).length, 2);
  }
});

test('all referenced SEO-renamed images exist on disk in public/ with zero legacy filenames', () => {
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
  ]);

  assert.equal(referencedUrls.size, 25);

  for (const url of referencedUrls) {
    assert.ok(url.startsWith('/images/enhanced/'), `Unexpected image path: ${url}`);
    assert.doesNotMatch(url, /(car-shade|outdoor-shade|screen|pergola|misc)-0\d\.jpg|itqan/i);
    const filePath = path.join(publicDir, url.replace(/^\//, ''));
    assert.equal(fs.existsSync(filePath), true, `Missing image file on disk: ${filePath}`);
  }
});

test('all 11 target Riyadh & Waref keywords appear naturally across site metadata and content', () => {
  const targetKeywords = [
    'مظلات الرياض',
    'مظلات سيارات الرياض',
    'تركيب مظلات',
    'مظلات منازل',
    'سواتر الرياض',
    'تركيب سواتر',
    'سواتر منازل',
    'برجولات الرياض',
    'جلسات خارجية',
    'وارف للمظلات والسواتر',
    'وارف',
  ];

  const corpus = [
    HOME_SEO_META.title,
    HOME_SEO_META.description,
    ...Object.values(SERVICE_SEO_META).flatMap((m) => [m.title, m.description]),
    HERO_IMAGE.alt,
    ...HERO_HIGHLIGHTS.flatMap((h) => [h.label, h.sublabel]),
    ...SERVICES.flatMap((s) => [s.title, s.subtitle, s.description, s.primaryImage.alt]),
    ...PROJECTS.flatMap((p) => [p.title, p.description, p.imageAlt]),
    COMPANY_OVERVIEW.heading,
    COMPANY_OVERVIEW.summary,
    ...PROJECT_GUIDE_CARDS.flatMap((c) => [c.title, c.summary, ...c.points]),
    ...FAQ_ITEMS.flatMap((f) => [f.question, f.answer]),
  ].join('\n');

  for (const keyword of targetKeywords) {
    assert.ok(corpus.includes(keyword), `Expected target SEO keyword to appear naturally: ${keyword}`);
  }
});
