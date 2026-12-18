import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ARTICLES_CONTENT, getArticleContentBySlug } from '../data/articlesContent';
import { ARTICLES_META } from '../data/articlesMeta';
import {
  COMPANY_OVERVIEW,
  FAQ_ITEMS,
  HERO_HIGHLIGHTS,
  HERO_IMAGE,
  PROJECT_GUIDE_CARDS,
  PROJECTS,
  SERVICES,
} from '../data/siteData';
import { buildArticleRoutePath, buildServiceRoutePath, parseServiceLocation } from './quoteUtils';
import {
  ARTICLES_HUB_SEO_META,
  HOME_SEO_META,
  NOT_FOUND_SEO_META,
  OFFICIAL_SITE_URL,
  SERVICE_SEO_META,
  buildAbsoluteAssetUrl,
  buildArticleJsonLd,
  buildArticlesHubJsonLd,
  buildCanonicalUrl,
  buildHomeJsonLd,
  buildRobotsTxt,
  buildServiceJsonLd,
  buildSitemapXml,
  getArticleSeoMeta,
  getSiteBaseUrl,
  resolveOfficialSiteBaseUrl,
} from './seo';

test('official domain defaults to https://warifmazalat.com and rejects placeholder domains', () => {
  assert.equal(OFFICIAL_SITE_URL, 'https://warifmazalat.com');
  assert.equal(getSiteBaseUrl(), 'https://warifmazalat.com');
  assert.equal(resolveOfficialSiteBaseUrl(''), 'https://warifmazalat.com');
  assert.equal(resolveOfficialSiteBaseUrl('https://example.com/'), 'https://warifmazalat.com');
  assert.equal(resolveOfficialSiteBaseUrl('https://yourdomain.com'), 'https://warifmazalat.com');
  assert.equal(resolveOfficialSiteBaseUrl('http://localhost:3000'), 'https://warifmazalat.com');
  assert.equal(resolveOfficialSiteBaseUrl('https://warifmazalat.com/'), 'https://warifmazalat.com');
});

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

test('canonical and asset URL builders normalize slashes cleanly on official domain', () => {
  assert.equal(buildCanonicalUrl('/', 'https://warifmazalat.com/'), 'https://warifmazalat.com/');
  assert.equal(
    buildCanonicalUrl('/services/car-shades/', 'https://warifmazalat.com/'),
    'https://warifmazalat.com/services/car-shades'
  );
  assert.equal(
    buildCanonicalUrl('/articles/best-car-shades-riyadh/', 'https://warifmazalat.com'),
    'https://warifmazalat.com/articles/best-car-shades-riyadh'
  );
  assert.equal(buildCanonicalUrl('/services/fences', ''), '/services/fences');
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

test('home JSON-LD preserves literal title/description and includes Organization, Business, WebSite, and FAQPage with zero unverified claims', () => {
  assert.equal(
    HOME_SEO_META.title,
    'وارف للمظلات والسواتر | مظلات وسواتر وبرجولات الرياض'
  );
  assert.equal(
    HOME_SEO_META.description,
    'وارف للمظلات والسواتر الرياض – تركيب مظلات سيارات ومظلات منازل، سواتر شرائح حديد وقص ليزر، برجولات وجلسات خارجية، وغرف ساندوتش بانل بتشطيب متقن. اطلب عرض سعر الآن.'
  );

  const schema = buildHomeJsonLd('https://warifmazalat.com', SERVICES, FAQ_ITEMS);
  const serialized = JSON.stringify(schema);
  const graph = schema['@graph'] as Array<Record<string, unknown>>;

  assert.equal(schema['@context'], 'https://schema.org');
  assert.equal(graph.length, 4);

  const org = graph.find((node) => node['@type'] === 'Organization');
  assert.ok(org);
  assert.equal(org.url, 'https://warifmazalat.com/');

  const business = graph.find((node) => node['@type'] === 'HomeAndConstructionBusiness');
  assert.ok(business);
  assert.equal(business.telephone, '+966559688954');
  assert.equal((business.areaServed as Record<string, unknown>).name, 'الرياض');

  const faqNode = graph.find((node) => node['@type'] === 'FAQPage');
  assert.ok(faqNode);
  assert.equal((faqNode.mainEntity as unknown[]).length, FAQ_ITEMS.length);

  assert.doesNotMatch(serialized, /streetAddress|aggregateRating|"review"/i);
});

test('service, articles hub, and article JSON-LD generate valid schemas with clean warifmazalat.com URLs', () => {
  for (const service of SERVICES) {
    const schema = buildServiceJsonLd('https://warifmazalat.com', service, PROJECTS);
    const graph = schema['@graph'] as Array<Record<string, unknown>>;
    const serviceNode = graph.find((node) => node['@type'] === 'Service');
    const breadcrumb = graph.find((node) => node['@type'] === 'BreadcrumbList');
    const faqNode = graph.find((node) => node['@type'] === 'FAQPage');

    assert.ok(serviceNode, `Missing Service schema for ${service.id}`);
    assert.equal(serviceNode.url, `https://warifmazalat.com/services/${service.id}`);
    assert.equal(
      (serviceNode.areaServed as Record<string, unknown>).name,
      'الرياض',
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
    assert.ok(faqNode, `Missing FAQPage schema for ${service.id}`);
    assert.equal((faqNode.mainEntity as unknown[]).length, service.faqs.length);
  }

  const hubSchema = buildArticlesHubJsonLd('https://warifmazalat.com', ARTICLES_META);
  const hubGraph = hubSchema['@graph'] as Array<Record<string, unknown>>;
  const collectionNode = hubGraph.find((node) => node['@type'] === 'CollectionPage');
  assert.ok(collectionNode);
  assert.equal(collectionNode.url, 'https://warifmazalat.com/articles');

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
    for (const rel of meta.relatedSlugs) {
      assert.notEqual(rel, meta.slug);
      assert.ok(requiredSlugs.includes(rel), `Invalid relatedSlug ${rel} in ${meta.slug}`);
    }

    const bodyText = [
      meta.title,
      meta.excerpt,
      ...content.keyTakeaways,
      ...content.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]),
    ].join('\n');

    // No invented prices/warranties/fake stats
    assert.doesNotMatch(
      bodyText,
      /\d+\s*(?:ريال|ر\.س|SAR)|ضمان\s*\d+\s*سنوات|خصم\s*\d+%/i,
      `Found unverified price or warranty claim in ${meta.slug}`
    );
  }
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

  // 1 home + 5 services + 1 articles hub + 10 articles = 17 unique canonical URLs
  assert.equal(locs.length, 17);
  assert.equal(new Set(locs).size, 17, 'Duplicate canonical URL found in sitemap');
  for (const loc of locs) {
    assert.ok(loc.startsWith('https://warifmazalat.com/'), `Non-official loc URL: ${loc}`);
  }

  // Real lastmod appears on Articles Hub + 10 published articles (11), never fabricated on evergreen pages
  const lastmods = [...sitemapContent.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
  assert.equal(lastmods.length, ARTICLES_META.length + 1);

  assert.ok(imageLocs.length >= 17);
  const publicDir = path.resolve(process.cwd(), 'public');
  for (const imgLoc of imageLocs) {
    assert.ok(imgLoc.startsWith('https://warifmazalat.com/images/'), `Bad image:loc: ${imgLoc}`);
    const relPath = imgLoc.replace('https://warifmazalat.com/', '');
    assert.equal(fs.existsSync(path.join(publicDir, relPath)), true, `Missing sitemap image: ${relPath}`);
  }

  assert.ok(locs.includes('https://warifmazalat.com/'));
  assert.ok(locs.includes('https://warifmazalat.com/articles'));
  for (const service of SERVICES) {
    assert.ok(locs.includes(`https://warifmazalat.com/services/${service.id}`));
  }
  for (const article of ARTICLES_META) {
    assert.ok(locs.includes(`https://warifmazalat.com${buildArticleRoutePath(article.slug)}`));
  }

  const llmsContent = fs.readFileSync(path.resolve(process.cwd(), 'public', 'llms.txt'), 'utf-8');
  assert.match(llmsContent, /^#\s+وارف للمظلات والسواتر/m);
  assert.doesNotMatch(llmsContent, /example\.com|yourdomain\.com/i);
  assert.ok(llmsContent.includes('+966559688954'));
  assert.ok(llmsContent.includes('https://warifmazalat.com/articles'));
  for (const service of SERVICES) {
    assert.ok(llmsContent.includes(`https://warifmazalat.com/services/${service.id}`));
  }
  for (const article of ARTICLES_META) {
    assert.ok(llmsContent.includes(`https://warifmazalat.com/articles/${article.slug}`));
  }
});


