import { ARTICLES_META, type ArticleSummary } from '../data/articlesMeta.ts';
import { getArticleContentBySlug } from '../data/articlesContent.ts';
import type { ArticleFullContent } from '../data/articleTypes.ts';
import {
  EXTENDED_SERVICES,
  type ExtendedServiceItem,
} from '../data/extendedServices.ts';
import {
  BRAND_INFO,
  CONTACT_INFO,
  FAQ_ITEMS,
  HERO_IMAGE,
  PROJECTS,
  SERVICES,
  WORKING_HOURS_SCHEDULE,
  type FaqItem,
  type ProjectItem,
  type ServiceId,
  type ServiceItem,
} from '../data/siteData.ts';
import { SITE_CONFIG } from '../config/siteConfig.ts';
import type { StaticPageId } from './quoteUtils.ts';

export const OFFICIAL_SITE_URL = SITE_CONFIG.domain;

export const SITE_LAST_UPDATED = '2026-12-26';

export function resolveOgImageMeta(imageUrl: string): {
  type: string;
  width: string;
  height: string;
} {
  const isPng = /\.png(\?|$)/i.test(imageUrl);
  const isWebp = /\.webp(\?|$)/i.test(imageUrl);
  const type = isPng ? 'image/png' : isWebp ? 'image/webp' : 'image/jpeg';
  const isHeroWide = /waref-riyadh-shades-pergolas-hero\.jpe?g(\?|$)/i.test(imageUrl);
  return {
    type,
    width: '1600',
    height: isHeroWide ? '900' : '1200',
  };
}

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

export const STATIC_PAGES_SEO_META: Record<StaticPageId, PageSeoMeta> = {
  about: {
    path: '/about',
    title: 'من نحن — خبرة وارف للمظلات والسواتر والمقاولات بالرياض',
    description:
      'تعرف على مؤسسة وارف للمظلات والسواتر بالرياض وهويتنا السعودية ومعاييرنا في اللحام والدهان الحراري وتنفيذ المظلات والسواتر والبرجولات والساندوتش بانل.',
    ogImage: HERO_IMAGE.url,
    ogImageAlt: HERO_IMAGE.alt,
    ogType: 'website',
  },
  contact: {
    path: '/contact',
    title: 'تواصل معنا وطلب معاينة وعرض سعر بالرياض | وارف',
    description:
      'تواصل مع وارف للمظلات والسواتر في الرياض لحجز معاينة ميدانية وطلب عرض سعر عبر الهاتف أو واتساب أو نموذج التواصل المباشر.',
    ogImage: '/images/enhanced/riyadh-car-shade-cantilever-night.jpg',
    ogImageAlt: 'تواصل مع وارف للمظلات والسواتر لطلب عرض سعر بالرياض',
    ogType: 'website',
  },
  projects: {
    path: '/projects',
    title: 'معرض الأعمال — مظلات سيارات وسواتر وبرجولات وساندوتش بانل | وارف',
    description:
      'تصفح معرض أعمال وارف للمظلات والسواتر بالرياض مصنفاً حسب مظلات السيارات، السواتر، البرجولات والجلسات الخارجية، وأعمال الساندوتش بانل.',
    ogImage: '/images/enhanced/riyadh-glass-majlis-outdoor-seating.jpg',
    ogImageAlt: 'معرض أعمال وارف للمظلات والسواتر والبرجولات بالرياض',
    ogType: 'website',
  },
  warranty: {
    path: '/warranty',
    title: 'الضمان ومعايير الجودة وآلية استلام العمل | وارف',
    description:
      'اطلع على سياسة الضمان المكتوب ومعايير الجودة والفحص الفني وآلية استلام مشاريع المظلات والسواتر والبرجولات لدى وارف بالرياض.',
    ogImage: '/images/enhanced/riyadh-outdoor-gold-canopy-shade.jpg',
    ogImageAlt: 'معايير الجودة والضمان في وارف للمظلات والسواتر',
    ogType: 'website',
  },
  'privacy-policy': {
    path: '/privacy-policy',
    title: 'سياسة الخصوصية وحماية البيانات | وارف للمظلات والسواتر',
    description:
      'توضح سياسة الخصوصية كيفية التعامل مع البيانات التي تزودنا بها عبر نموذج طلب عرض السعر أو واتساب في موقع وارف للمظلات والسواتر.',
    ogImage: HERO_IMAGE.url,
    ogImageAlt: HERO_IMAGE.alt,
    ogType: 'website',
  },
  prices: {
    path: '/prices',
    title: 'أسعار المظلات والسواتر بالرياض (جدول استرشادي) | وارف',
    description:
      'جدول منظم للأسعار الاسترشادية بالريال للمتر المربع لمظلات PVC وبولي إيثيلين ولكسان وسواتر الحديد وقص الليزر والبرجولات والساندوتش بانل بالرياض.',
    ogImage: '/images/enhanced/riyadh-car-shade-pyramid-tensile.jpg',
    ogImageAlt: 'جدول أسعار المظلات والسواتر الاسترشادية بالرياض',
    ogType: 'website',
  },
  'balady-car-shade-rules': {
    path: '/balady-car-shade-rules',
    title: 'دليل اشتراطات تصاريح مظلات السيارات عبر منصة بلدي | وارف',
    description:
      'شرح منظم لخطوات استخراج تصريح مظلة سيارة عبر منصة بلدي، المستندات المطلوبة، ضوابط عدم التعدي على الأرصفة، وروابط وزارة البلديات والإسكان.',
    ogImage: '/images/enhanced/riyadh-garage-car-shade-entry.jpg',
    ogImageAlt: 'دليل اشتراطات تصاريح مظلات السيارات عبر منصة بلدي',
    ogType: 'article',
  },
};

export function getExtendedServiceSeoMeta(service: ExtendedServiceItem): PageSeoMeta {
  return {
    path: `/services/${service.id}`,
    title: service.seoTitle,
    description: service.metaDescription,
    ogImage: service.primaryImage.url,
    ogImageAlt: service.primaryImage.alt,
    ogType: 'website',
  };
}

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
    if (/^(www\.)?warifmazalat\.com$/i.test(parsed.hostname)) {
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
  const cleaned = (pathname || '/').trim();
  const isRoot = !cleaned || cleaned === '/';
  const isFile = /\.[a-z0-9]+$/i.test(cleaned);
  const normalizedPath = isRoot
    ? '/'
    : isFile
      ? `/${cleaned.replace(/^\/+/, '')}`
      : `/${cleaned.replace(/^\/+|\/+$/g, '')}/`;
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

export function buildFaqSchemaNode(pageUrl: string, faqs: readonly FaqItem[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildOrganizationSchemaNode(baseUrl: string) {
  const siteUrl = buildCanonicalUrl('/', baseUrl);
  return {
    '@type': 'Organization',
    '@id': `${siteUrl}#organization`,
    name: BRAND_INFO.fullName,
    alternateName: [BRAND_INFO.shortName, BRAND_INFO.contractingTitle],
    url: siteUrl,
    email: CONTACT_INFO.email,
    logo: buildAbsoluteAssetUrl('/images/brand/logo-waref.svg', baseUrl),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: CONTACT_INFO.phoneE164,
        email: CONTACT_INFO.email,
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
    name: 'وارف للمظلات والسواتر — الرياض',
    alternateName: [BRAND_INFO.shortName, BRAND_INFO.fullName, BRAND_INFO.contractingTitle],
    description: HOME_SEO_META.description,
    url: siteUrl,
    telephone: CONTACT_INFO.phoneE164,
    email: CONTACT_INFO.email,
    logo: buildAbsoluteAssetUrl('/images/brand/logo-waref.svg', baseUrl),
    image: buildAbsoluteAssetUrl(HERO_IMAGE.url, baseUrl),
    openingHoursSpecification: WORKING_HOURS_SCHEDULE.filter(
      (item): item is typeof item & { opens: string; closes: string } =>
        Boolean(item.opens && item.closes)
    ).map((item) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [...item.dayOfWeek],
      opens: item.opens,
      closes: item.closes,
    })),
    parentOrganization: {
      '@id': `${siteUrl}#organization`,
    },
    areaServed: {
      '@type': 'City',
      name: 'الرياض وأحياؤها',
      containedInPlace: {
        '@type': 'Country',
        name: 'المملكة العربية السعودية',
      },
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: CONTACT_INFO.phoneE164,
        email: CONTACT_INFO.email,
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
  services: readonly ServiceItem[] = SERVICES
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
      ...(FAQ_ITEMS.length > 0 ? [buildFaqSchemaNode(siteUrl, FAQ_ITEMS)] : []),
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
          name: 'الرياض وأحياؤها',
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
      ...(service.faqs.length > 0 ? [buildFaqSchemaNode(serviceUrl, service.faqs)] : []),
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
  relatedService?: ServiceItem | null,
  content?: ArticleFullContent | null
): Record<string, unknown> {
  const siteUrl = buildCanonicalUrl('/', baseUrl);
  const hubUrl = buildCanonicalUrl('/articles', baseUrl);
  const articleUrl = buildCanonicalUrl(`/articles/${article.slug}`, baseUrl);
  const serviceUrl = buildCanonicalUrl(`/services/${article.serviceId}`, baseUrl);

  const imageUrls = Array.from(
    new Set([
      buildAbsoluteAssetUrl(article.coverImage.url, baseUrl),
      ...(content ? content.images.map((img) => buildAbsoluteAssetUrl(img.url, baseUrl)) : []),
    ])
  );

  const wordCount = content
    ? [
        content.directAnswer,
        ...content.keyTakeaways,
        ...content.sections.flatMap((sec) => [
          sec.heading,
          ...sec.paragraphs,
          ...(sec.bullets ?? []),
          ...(sec.subsections ?? []).flatMap((sub) => [
            sub.heading,
            ...sub.paragraphs,
            ...(sub.bullets ?? []),
          ]),
        ]),
        content.comparisonTable.caption,
        ...content.comparisonTable.headers,
        ...content.comparisonTable.rows.flat(),
        content.stepsTitle,
        ...content.steps.flatMap((step) => [step.title, step.detail]),
        ...content.images.map((img) => img.caption),
      ]
        .join(' ')
        .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length
    : undefined;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchemaNode(baseUrl),
      {
        '@type': 'Article',
        '@id': `${articleUrl}#article`,
        headline: article.title,
        description: article.metaDescription,
        image: imageUrls,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt || article.publishedAt,
        inLanguage: 'ar',
        articleSection: article.categoryLabel,
        ...(wordCount ? { wordCount } : {}),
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

export function buildExtendedServiceJsonLd(
  baseUrl: string,
  service: ExtendedServiceItem
): Record<string, unknown> {
  const siteUrl = buildCanonicalUrl('/', baseUrl);
  const serviceUrl = buildCanonicalUrl(`/services/${service.id}`, baseUrl);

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
        image: Array.from(
          new Set([
            buildAbsoluteAssetUrl(service.primaryImage.url, baseUrl),
            ...service.galleryImages.map((img) => buildAbsoluteAssetUrl(img.url, baseUrl)),
          ])
        ),
        areaServed: {
          '@type': 'City',
          name: 'الرياض وأحياؤها',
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
            name: 'الخدمات',
            item: `${siteUrl}#services`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: service.title,
            item: serviceUrl,
          },
        ],
      },
      ...(service.faqs.length > 0 ? [buildFaqSchemaNode(serviceUrl, service.faqs)] : []),
    ],
  };
}

export function buildStaticPageJsonLd(
  baseUrl: string,
  pageId: StaticPageId
): Record<string, unknown> {
  const siteUrl = buildCanonicalUrl('/', baseUrl);
  const meta = STATIC_PAGES_SEO_META[pageId];
  const pageUrl = buildCanonicalUrl(meta.path, baseUrl);

  const schemaType =
    pageId === 'about'
      ? 'AboutPage'
      : pageId === 'contact'
        ? 'ContactPage'
        : pageId === 'projects'
          ? 'CollectionPage'
          : pageId === 'balady-car-shade-rules'
            ? 'Article'
            : 'WebPage';

  const breadcrumbName: Record<StaticPageId, string> = {
    about: 'من نحن',
    contact: 'تواصل معنا',
    projects: 'معرض الأعمال',
    warranty: 'الضمان ومعايير الجودة',
    'privacy-policy': 'سياسة الخصوصية',
    prices: 'أسعار المظلات والسواتر',
    'balady-car-shade-rules': 'دليل تصاريح مظلات السيارات عبر منصة بلدي',
  };

  const mainNode =
    schemaType === 'Article'
      ? {
          '@type': 'Article',
          '@id': `${pageUrl}#article`,
          headline: meta.title,
          description: meta.description,
          url: pageUrl,
          image: [buildAbsoluteAssetUrl(meta.ogImage, baseUrl)],
          inLanguage: 'ar',
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': pageUrl,
          },
          author: {
            '@type': 'Organization',
            '@id': `${siteUrl}#organization`,
            name: BRAND_INFO.fullName,
          },
          publisher: {
            '@id': `${siteUrl}#organization`,
          },
        }
      : {
          '@type': schemaType,
          '@id': `${pageUrl}#webpage`,
          name: meta.title,
          description: meta.description,
          url: pageUrl,
          inLanguage: 'ar',
          isPartOf: {
            '@id': `${siteUrl}#website`,
          },
          about: {
            '@id': `${siteUrl}#business`,
          },
        };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchemaNode(baseUrl),
      buildBusinessSchemaNode(baseUrl, SERVICES),
      mainNode,
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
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
            name: breadcrumbName[pageId],
            item: pageUrl,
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

function removeCanonicalLink(): void {
  if (typeof document === 'undefined') return;
  const link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (link) {
    link.remove();
  }
}

function removeMetaTag(attr: 'name' | 'property', key: string): void {
  if (typeof document === 'undefined') return;
  const tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (tag) {
    tag.remove();
  }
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
  | { view: 'extended-service'; service: ExtendedServiceItem }
  | { view: 'static-page'; pageId: StaticPageId }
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
    schemaData = buildHomeJsonLd(baseUrl, SERVICES);
  } else if ('view' in target) {
    switch (target.view) {
      case 'service':
        meta = getPageSeoMeta(target.service.id);
        schemaData = buildServiceJsonLd(baseUrl, target.service, PROJECTS);
        break;
      case 'extended-service':
        meta = getExtendedServiceSeoMeta(target.service);
        schemaData = buildExtendedServiceJsonLd(baseUrl, target.service);
        break;
      case 'static-page':
        meta = STATIC_PAGES_SEO_META[target.pageId];
        schemaData = buildStaticPageJsonLd(baseUrl, target.pageId);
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
        schemaData = buildHomeJsonLd(baseUrl, SERVICES);
        break;
    }
  } else {
    meta = getPageSeoMeta(target.id);
    schemaData = buildServiceJsonLd(baseUrl, target, PROJECTS);
  }

  const isNotFound = 'view' in (target ?? {}) && (target as PageSeoContext).view === 'not-found';
  const canonicalUrl = isNotFound ? '' : buildCanonicalUrl(meta.path, baseUrl);
  const ogImageUrl = buildAbsoluteAssetUrl(meta.ogImage, baseUrl);

  document.title = meta.title;
  if (isNotFound) {
    removeCanonicalLink();
    removeMetaTag('property', 'og:url');
  } else {
    upsertCanonicalLink(canonicalUrl);
  }
  upsertMetaTag('name', 'robots', meta.robots ?? DEFAULT_ROBOTS_CONTENT);

  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag('property', 'og:type', meta.ogType);
  upsertMetaTag('property', 'og:site_name', BRAND_INFO.fullName);
  upsertMetaTag('property', 'og:locale', 'ar_SA');
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  if (!isNotFound) {
    upsertMetaTag('property', 'og:url', canonicalUrl);
  }
  const ogImageMeta = resolveOgImageMeta(ogImageUrl);
  upsertMetaTag('property', 'og:image', ogImageUrl);
  upsertMetaTag('property', 'og:image:alt', meta.ogImageAlt);
  upsertMetaTag('property', 'og:image:type', ogImageMeta.type);
  upsertMetaTag('property', 'og:image:width', ogImageMeta.width);
  upsertMetaTag('property', 'og:image:height', ogImageMeta.height);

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
      lastmod: SITE_LAST_UPDATED,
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
        lastmod: SITE_LAST_UPDATED,
        images: deduplicateImages([
          {
            loc: buildAbsoluteAssetUrl(service.primaryImage.url, baseUrl),
            title: service.primaryImage.alt,
          },
          ...serviceProjects.map((project) => ({
            loc: buildAbsoluteAssetUrl(project.imageUrl, baseUrl),
            title: project.imageAlt,
          })),
        ]),
      };
    }),
    ...EXTENDED_SERVICES.map((service): SitemapUrlEntry => ({
      loc: buildCanonicalUrl(`/services/${service.id}`, baseUrl),
      lastmod: SITE_LAST_UPDATED,
      images: deduplicateImages(
        service.galleryImages.map((img) => ({
          loc: buildAbsoluteAssetUrl(img.url, baseUrl),
          title: img.alt,
        }))
      ),
    })),
    ...(Object.values(STATIC_PAGES_SEO_META) as PageSeoMeta[]).map((pageMeta): SitemapUrlEntry => {
      if (pageMeta.path === '/projects') {
        return {
          loc: buildCanonicalUrl(pageMeta.path, baseUrl),
          lastmod: SITE_LAST_UPDATED,
          images: deduplicateImages([
            {
              loc: buildAbsoluteAssetUrl(pageMeta.ogImage, baseUrl),
              title: pageMeta.ogImageAlt,
            },
            ...projects.map((project) => ({
              loc: buildAbsoluteAssetUrl(project.imageUrl, baseUrl),
              title: project.imageAlt,
            })),
          ]),
        };
      }
      return {
        loc: buildCanonicalUrl(pageMeta.path, baseUrl),
        lastmod: SITE_LAST_UPDATED,
        images: [
          {
            loc: buildAbsoluteAssetUrl(pageMeta.ogImage, baseUrl),
            title: pageMeta.ogImageAlt,
          },
        ],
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
      (article): SitemapUrlEntry => {
        const content = getArticleContentBySlug(article.slug);
        return {
          loc: buildCanonicalUrl(`/articles/${article.slug}`, baseUrl),
          lastmod: article.updatedAt || article.publishedAt,
          images: deduplicateImages([
            {
              loc: buildAbsoluteAssetUrl(article.coverImage.url, baseUrl),
              title: article.coverImage.alt,
            },
            ...(content
              ? content.images.map((img) => ({
                  loc: buildAbsoluteAssetUrl(img.url, baseUrl),
                  title: img.alt,
                }))
              : []),
          ]),
        };
      }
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

