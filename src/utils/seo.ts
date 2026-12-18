import { ARTICLES_META, type ArticleSummary } from '../data/articlesMeta.ts';
import {
  BRAND_INFO,
  CONTACT_INFO,
  FAQ_ITEMS,
  HERO_IMAGE,
  PROJECTS,
  SERVICES,
  type FaqItem,
  type ProjectItem,
  type ServiceId,
  type ServiceItem,
} from '../data/siteData.ts';

export const OFFICIAL_SITE_URL = 'https://warifmazalat.com';

const DEFAULT_ROBOTS_CONTENT =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export interface PageSeoMeta {
  path: string;
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  ogType: 'website' | 'article';
  robots?: string;
}

export const HOME_SEO_META: PageSeoMeta = {
  path: '/',
  title: 'وارف للمظلات والسواتر | مظلات وسواتر وبرجولات الرياض',
  description:
    'وارف للمظلات والسواتر الرياض – تركيب مظلات سيارات ومظلات منازل، سواتر شرائح حديد وقص ليزر، برجولات وجلسات خارجية، وغرف ساندوتش بانل بتشطيب متقن. اطلب عرض سعر الآن.',
  ogImage: HERO_IMAGE.url,
  ogImageAlt: HERO_IMAGE.alt,
  ogType: 'website',
};

export const ARTICLES_HUB_SEO_META: PageSeoMeta = {
  path: '/articles',
  title: 'المقالات والنصائح — دليل المظلات والسواتر والبرجولات | وارف',
  description:
    'أدلة عملية ومقالات متخصصة حول أنواع مظلات السيارات، السواتر، البرجولات، الخامات، ومعايير اختيار وتنفيذ الأعمال الإنشائية في الرياض.',
  ogImage: HERO_IMAGE.url,
  ogImageAlt: HERO_IMAGE.alt,
  ogType: 'website',
};

export const NOT_FOUND_SEO_META: PageSeoMeta = {
  path: '/404.html',
  title: 'الصفحة غير موجودة (404) | وارف للمظلات والسواتر',
  description:
    'تعذر العثور على الصفحة المطلوبة في موقع وارف للمظلات والسواتر. يمكنك العودة إلى الصفحة الرئيسية أو تصفح أقسام الخدمات والمقالات.',
  ogImage: HERO_IMAGE.url,
  ogImageAlt: HERO_IMAGE.alt,
  ogType: 'website',
  robots: 'noindex, nofollow',
};

export const SERVICE_SEO_META: Record<ServiceId, PageSeoMeta> = {
  'car-shades': {
    path: '/services/car-shades',
    title: 'مظلات السيارات بالرياض — أنظمة الكابولي والشد الإنشائي | وارف',
    description:
      'تنفيذ مظلات السيارات في الرياض للمنازل والمجمعات بأنظمة الكابولي والشد الإنشائي الهرمي والقوسي، بهياكل حديدية متينة وأغطية تتحمل المناخ.',
    ogImage: '/images/enhanced/riyadh-car-shade-cantilever-night.jpg',
    ogImageAlt: 'مظلة سيارات كابولي مقوسة بإضاءة ليلية وزخرفة قص ليزر',
    ogType: 'website',
  },
  'outdoor-shades': {
    path: '/services/outdoor-shades',
    title: 'المظلات الخارجية بالرياض — مظلات الواجهات والمتحركة | وارف',
    description:
      'تنفيذ المظلات الخارجية في الرياض للواجهات والمداخل والممرات والأفنية بأنظمة معدنية ثابتة ومظلات قابلة للسحب وتغطيات قص ليزر حسب المساحة.',
    ogImage: '/images/enhanced/riyadh-outdoor-gold-canopy-shade.jpg',
    ogImageAlt: 'مظلة واجهة خارجية بهيكل معدني ذهبي وإضاءة خطية مدمجة',
    ogType: 'website',
  },
  fences: {
    path: '/services/fences',
    title: 'أعمال السواتر بالرياض — شرائح الحديد وقص الليزر | وارف',
    description:
      'توريد وتركيب السواتر في الرياض للأسوار والأسطح بشرائح الحديد الأفقية والمجدولة وألواح قص الليزر، بتثبيت محكم يحقق الخصوصية وتناسق الواجهة.',
    ogImage: '/images/enhanced/riyadh-black-louver-privacy-screen.jpg',
    ogImageAlt: 'ساتر شرائح حديد أفقية بلون أسود مطفي مثبت أعلى السور',
    ogType: 'website',
  },
  pergolas: {
    path: '/services/pergolas',
    title: 'البرجولات والجلسات الخارجية والمجالس الزجاجية بالرياض | وارف',
    description:
      'تصميم وتنفيذ البرجولات والمجالس الزجاجية والجلسات الخارجية في الرياض للحدائق والأفنية والأسطح، بتفاصيل معمارية متوازنة في الهيكل والإنارة.',
    ogImage: '/images/enhanced/riyadh-glass-majlis-outdoor-seating.jpg',
    ogImageAlt: 'مجلس خارجي زجاجي بإطار ألمنيوم أسود مطفي وإضاءة مسائية دافئة',
    ogType: 'website',
  },
  misc: {
    path: '/services/misc',
    title: 'المقاولات والهناجر ومحطات الوقود والساندوتش بانل بالرياض | وارف',
    description:
      'تنفيذ أعمال المقاولات والإنشاءات المعدنية في الرياض، وتشمل بناء الهناجر والمستودعات، وإنشاء وتجهيز محطات الوقود، وغرف الساندوتش بانل المعزولة.',
    ogImage: '/images/enhanced/riyadh-sandwich-panel-room.jpg',
    ogImageAlt: 'غرفة وملحق إنشائي بألواح الساندوتش بانل المعزولة ونوافذ الألمنيوم',
    ogType: 'website',
  },
};

const PLACEHOLDER_HOST_PATTERN = /(^|\.)(example\.(com|org|net)|yourdomain\.com|localhost|127\.0\.0\.1)$/i;

export function normalizeBaseUrl(rawUrl?: string): string {
  if (!rawUrl || !rawUrl.trim()) return '';
  return rawUrl.trim().replace(/\/+$/, '');
}

export function resolveOfficialSiteBaseUrl(rawUrl?: string): string {
  const normalized = normalizeBaseUrl(rawUrl);
  if (!normalized) return OFFICIAL_SITE_URL;
  try {
    const parsed = new URL(normalized);
    if (!['https:', 'http:'].includes(parsed.protocol)) {
      return OFFICIAL_SITE_URL;
    }
    if (PLACEHOLDER_HOST_PATTERN.test(parsed.hostname)) {
      return OFFICIAL_SITE_URL;
    }
    return normalized;
  } catch {
    return OFFICIAL_SITE_URL;
  }
}

export function getSiteBaseUrl(): string {
  const configured =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL
      ? String(import.meta.env.VITE_SITE_URL)
      : '';
  return resolveOfficialSiteBaseUrl(configured);
}

export function buildCanonicalUrl(pathname: string, baseUrl: string): string {
  const normalizedPath = pathname === '/' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}`;
  const cleanBase = normalizeBaseUrl(baseUrl);
  if (!cleanBase) return normalizedPath;
  return normalizedPath === '/' ? `${cleanBase}/` : `${cleanBase}${normalizedPath}`;
}

export function buildAbsoluteAssetUrl(assetPath: string, baseUrl: string): string {
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  const cleanPath = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  const cleanBase = normalizeBaseUrl(baseUrl);
  return cleanBase ? `${cleanBase}${cleanPath}` : cleanPath;
}

export function getArticleSeoMeta(article: ArticleSummary): PageSeoMeta {
  return {
    path: `/articles/${article.slug}`,
    title: article.seoTitle,
    description: article.metaDescription,
    ogImage: article.coverImage.url,
    ogImageAlt: article.coverImage.alt,
    ogType: 'article',
  };
}

export function getPageSeoMeta(serviceId: ServiceId | null): PageSeoMeta {
  return serviceId ? SERVICE_SEO_META[serviceId] : HOME_SEO_META;
}

export function buildOrganizationSchemaNode(baseUrl: string) {
  const siteUrl = buildCanonicalUrl('/', baseUrl);
  return {
    '@type': 'Organization',
    '@id': `${siteUrl}#organization`,
    name: BRAND_INFO.fullName,
    alternateName: [BRAND_INFO.shortName, BRAND_INFO.contractingTitle],
    url: siteUrl,
    logo: buildAbsoluteAssetUrl('/images/brand/logo-waref.svg', baseUrl),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: CONTACT_INFO.phoneDisplay,
        contactType: 'customer service',
        areaServed: 'SA',
        availableLanguage: ['ar'],
      },
    ],
  };
}

export function buildBusinessSchemaNode(baseUrl: string, services: readonly ServiceItem[] = SERVICES) {
  const siteUrl = buildCanonicalUrl('/', baseUrl);
  const businessId = `${siteUrl}#business`;

  return {
    '@type': 'HomeAndConstructionBusiness',
    '@id': businessId,
    name: BRAND_INFO.fullName,
    alternateName: [BRAND_INFO.shortName, BRAND_INFO.contractingTitle],
    description: HOME_SEO_META.description,
    url: siteUrl,
    telephone: CONTACT_INFO.phoneDisplay,
    logo: buildAbsoluteAssetUrl('/images/brand/logo-waref.svg', baseUrl),
    image: buildAbsoluteAssetUrl(HERO_IMAGE.url, baseUrl),
    parentOrganization: {
      '@id': `${siteUrl}#organization`,
    },
    areaServed: {
      '@type': 'City',
      name: 'الرياض',
      containedInPlace: {
        '@type': 'Country',
        name: 'المملكة العربية السعودية',
      },
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: CONTACT_INFO.phoneDisplay,
        contactType: 'customer service',
        areaServed: 'SA',
        availableLanguage: ['ar'],
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'خدمات وارف للمظلات والسواتر والمقاولات',
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.description,
          url: buildCanonicalUrl(`/services/${service.id}`, baseUrl),
        },
      })),
    },
  };
}

export function buildHomeJsonLd(
  baseUrl: string,
  services: readonly ServiceItem[] = SERVICES,
  faqs: readonly FaqItem[] = FAQ_ITEMS
): Record<string, unknown> {
  const siteUrl = buildCanonicalUrl('/', baseUrl);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchemaNode(baseUrl),
      buildBusinessSchemaNode(baseUrl, services),
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}#website`,
        name: BRAND_INFO.fullName,
        url: siteUrl,
        inLanguage: 'ar',
        publisher: {
          '@id': `${siteUrl}#organization`,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}#faq`,
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function buildServiceJsonLd(
  baseUrl: string,
  service: ServiceItem,
  projects: readonly ProjectItem[] = PROJECTS
): Record<string, unknown> {
  const siteUrl = buildCanonicalUrl('/', baseUrl);
  const serviceUrl = buildCanonicalUrl(`/services/${service.id}`, baseUrl);
  const serviceProjects = projects.filter((item) => item.category === service.id);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchemaNode(baseUrl),
      buildBusinessSchemaNode(baseUrl, SERVICES),
      {
        '@type': 'Service',
        '@id': `${serviceUrl}#service`,
        name: service.title,
        serviceType: service.subtitle,
        description: service.description,
        url: serviceUrl,
        image: [
          buildAbsoluteAssetUrl(service.primaryImage.url, baseUrl),
          ...serviceProjects
            .filter((item) => item.imageUrl !== service.primaryImage.url)
            .slice(0, 4)
            .map((item) => buildAbsoluteAssetUrl(item.imageUrl, baseUrl)),
        ],
        areaServed: {
          '@type': 'City',
          name: 'الرياض',
          containedInPlace: {
            '@type': 'Country',
            name: 'المملكة العربية السعودية',
          },
        },
        provider: {
          '@id': `${siteUrl}#business`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${serviceUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'الرئيسية',
            item: siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: service.title,
            item: serviceUrl,
          },
        ],
      },
      ...(service.faqs && service.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${serviceUrl}#faq`,
              mainEntity: service.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };
}

export function buildArticlesHubJsonLd(
  baseUrl: string,
  articles: readonly ArticleSummary[] = ARTICLES_META
): Record<string, unknown> {
  const siteUrl = buildCanonicalUrl('/', baseUrl);
  const hubUrl = buildCanonicalUrl('/articles', baseUrl);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchemaNode(baseUrl),
      buildBusinessSchemaNode(baseUrl, SERVICES),
      {
        '@type': 'CollectionPage',
        '@id': `${hubUrl}#collection`,
        name: 'المقالات والنصائح — وارف للمظلات والسواتر',
        description: ARTICLES_HUB_SEO_META.description,
        url: hubUrl,
        inLanguage: 'ar',
        isPartOf: {
          '@id': `${siteUrl}#website`,
        },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: articles.map((article, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: article.title,
            url: buildCanonicalUrl(`/articles/${article.slug}`, baseUrl),
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${hubUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'الرئيسية',
            item: siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'المقالات والنصائح',
            item: hubUrl,
          },
        ],
      },
    ],
  };
}

export function buildArticleJsonLd(
  baseUrl: string,
  article: ArticleSummary,
  relatedService?: ServiceItem | null
): Record<string, unknown> {
  const siteUrl = buildCanonicalUrl('/', baseUrl);
  const hubUrl = buildCanonicalUrl('/articles', baseUrl);
  const articleUrl = buildCanonicalUrl(`/articles/${article.slug}`, baseUrl);
  const serviceUrl = buildCanonicalUrl(`/services/${article.serviceId}`, baseUrl);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchemaNode(baseUrl),
      {
        '@type': 'Article',
        '@id': `${articleUrl}#article`,
        headline: article.title,
        description: article.metaDescription,
        image: [buildAbsoluteAssetUrl(article.coverImage.url, baseUrl)],
        datePublished: article.publishedAt,
        dateModified: article.updatedAt || article.publishedAt,
        inLanguage: 'ar',
        articleSection: article.categoryLabel,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': articleUrl,
        },
        author: {
          '@type': 'Organization',
          '@id': `${siteUrl}#organization`,
          name: BRAND_INFO.fullName,
        },
        publisher: {
          '@id': `${siteUrl}#organization`,
        },
        ...(relatedService
          ? {
              about: {
                '@type': 'Service',
                name: relatedService.title,
                url: serviceUrl,
              },
            }
          : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${articleUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'الرئيسية',
            item: siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'المقالات والنصائح',
            item: hubUrl,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: articleUrl,
          },
        ],
      },
    ],
  };
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  if (typeof document === 'undefined') return;
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLdScript(data: Record<string, unknown>): void {
  if (typeof document === 'undefined') return;
  let script = document.getElementById('waref-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'waref-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export type PageSeoContext =
  | { view: 'home' }
  | { view: 'service'; service: ServiceItem }
  | { view: 'articles' }
  | { view: 'article'; article: ArticleSummary }
  | { view: 'not-found' };

export function applyPageSeo(
  target: PageSeoContext | ServiceItem | null,
  explicitBaseUrl?: string
): void {
  if (typeof document === 'undefined') return;

  const baseUrl = normalizeBaseUrl(explicitBaseUrl) || getSiteBaseUrl();

  let meta: PageSeoMeta;
  let schemaData: Record<string, unknown>;

  if (target === null) {
    meta = HOME_SEO_META;
    schemaData = buildHomeJsonLd(baseUrl, SERVICES, FAQ_ITEMS);
  } else if ('view' in target) {
    switch (target.view) {
      case 'service':
        meta = getPageSeoMeta(target.service.id);
        schemaData = buildServiceJsonLd(baseUrl, target.service, PROJECTS);
        break;
      case 'articles':
        meta = ARTICLES_HUB_SEO_META;
        schemaData = buildArticlesHubJsonLd(baseUrl, ARTICLES_META);
        break;
      case 'article': {
        const relatedService = SERVICES.find((s) => s.id === target.article.serviceId) ?? null;
        meta = getArticleSeoMeta(target.article);
        schemaData = buildArticleJsonLd(baseUrl, target.article, relatedService);
        break;
      }
      case 'not-found':
        meta = NOT_FOUND_SEO_META;
        schemaData = {
          '@context': 'https://schema.org',
          '@graph': [buildOrganizationSchemaNode(baseUrl)],
        };
        break;
      case 'home':
      default:
        meta = HOME_SEO_META;
        schemaData = buildHomeJsonLd(baseUrl, SERVICES, FAQ_ITEMS);
        break;
    }
  } else {
    meta = getPageSeoMeta(target.id);
    schemaData = buildServiceJsonLd(baseUrl, target, PROJECTS);
  }

  const canonicalUrl = buildCanonicalUrl(meta.path, baseUrl);
  const ogImageUrl = buildAbsoluteAssetUrl(meta.ogImage, baseUrl);

  document.title = meta.title;
  upsertCanonicalLink(canonicalUrl);
  upsertMetaTag('name', 'robots', meta.robots ?? DEFAULT_ROBOTS_CONTENT);

  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag('property', 'og:type', meta.ogType);
  upsertMetaTag('property', 'og:site_name', BRAND_INFO.fullName);
  upsertMetaTag('property', 'og:locale', 'ar_SA');
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:image', ogImageUrl);
  upsertMetaTag('property', 'og:image:alt', meta.ogImageAlt);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);
  upsertMetaTag('name', 'twitter:image', ogImageUrl);
  upsertMetaTag('name', 'twitter:image:alt', meta.ogImageAlt);

  upsertJsonLdScript(schemaData);
}

function escapeXmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

interface SitemapUrlEntry {
  loc: string;
  lastmod?: string;
  images: Array<{ loc: string; title: string }>;
}

function deduplicateImages(
  images: Array<{ loc: string; title: string }>
): Array<{ loc: string; title: string }> {
  const seen = new Set<string>();
  return images.filter((img) => {
    if (seen.has(img.loc)) return false;
    seen.add(img.loc);
    return true;
  });
}

export function buildSitemapXml(
  rawBaseUrl?: string,
  services: readonly ServiceItem[] = SERVICES,
  articles: readonly ArticleSummary[] = ARTICLES_META,
  projects: readonly ProjectItem[] = PROJECTS
): string {
  const baseUrl = resolveOfficialSiteBaseUrl(rawBaseUrl);
  const latestArticleDate =
    articles
      .map((item) => item.updatedAt || item.publishedAt)
      .filter(Boolean)
      .sort()
      .at(-1);

  const entries: SitemapUrlEntry[] = [
    {
      loc: buildCanonicalUrl('/', baseUrl),
      images: deduplicateImages([
        {
          loc: buildAbsoluteAssetUrl(HERO_IMAGE.url, baseUrl),
          title: HERO_IMAGE.alt,
        },
        ...services.map((service) => ({
          loc: buildAbsoluteAssetUrl(service.primaryImage.url, baseUrl),
          title: service.primaryImage.alt,
        })),
      ]),
    },
    ...services.map((service): SitemapUrlEntry => {
      const serviceProjects = projects.filter((item) => item.category === service.id);
      return {
        loc: buildCanonicalUrl(`/services/${service.id}`, baseUrl),
        images: deduplicateImages([
          {
            loc: buildAbsoluteAssetUrl(service.primaryImage.url, baseUrl),
            title: service.primaryImage.alt,
          },
          ...serviceProjects.slice(0, 4).map((project) => ({
            loc: buildAbsoluteAssetUrl(project.imageUrl, baseUrl),
            title: project.imageAlt,
          })),
        ]),
      };
    }),
    {
      loc: buildCanonicalUrl('/articles', baseUrl),
      ...(latestArticleDate ? { lastmod: latestArticleDate } : {}),
      images: [
        {
          loc: buildAbsoluteAssetUrl(ARTICLES_HUB_SEO_META.ogImage, baseUrl),
          title: 'المقالات والنصائح — دليل المظلات والسواتر والبرجولات',
        },
      ],
    },
    ...articles.map(
      (article): SitemapUrlEntry => ({
        loc: buildCanonicalUrl(`/articles/${article.slug}`, baseUrl),
        lastmod: article.updatedAt || article.publishedAt,
        images: [
          {
            loc: buildAbsoluteAssetUrl(article.coverImage.url, baseUrl),
            title: article.coverImage.alt,
          },
        ],
      })
    ),
  ];

  const urlNodes = entries
    .map((entry) => {
      const lastmodXml = entry.lastmod
        ? `\n    <lastmod>${escapeXmlText(entry.lastmod)}</lastmod>`
        : '';
      const imageXml = entry.images
        .map(
          (img) => `    <image:image>
      <image:loc>${escapeXmlText(img.loc)}</image:loc>
      <image:title>${escapeXmlText(img.title)}</image:title>
    </image:image>`
        )
        .join('\n');

      return `  <url>
    <loc>${escapeXmlText(entry.loc)}</loc>${lastmodXml}
${imageXml}
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
${urlNodes}
</urlset>
`;
}

export function buildRobotsTxt(rawBaseUrl?: string): string {
  const baseUrl = resolveOfficialSiteBaseUrl(rawBaseUrl);
  return `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;
}

