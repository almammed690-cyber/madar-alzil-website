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

export interface PageSeoMeta {
  path: string;
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  ogType: 'website' | 'article';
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

export const SERVICE_SEO_META: Record<ServiceId, PageSeoMeta> = {
  'car-shades': {
    path: '/services/car-shades',
    title: 'مظلات السيارات — أنظمة الكابولي والشد الإنشائي | وارف',
    description:
      'تنفيذ مظلات السيارات والمواقف المتعددة بأنظمة الكابولي والشد الإنشائي الهرمي والقوسي، بهياكل حديدية متينة وأغطية تتحمل الظروف المناخية وتنسجم مع الواجهة.',
    ogImage: '/images/enhanced/riyadh-car-shade-cantilever-night.jpg',
    ogImageAlt: 'مظلة سيارات كابولي مقوسة بإضاءة ليلية وزخرفة قص ليزر من تنفيذ وارف',
    ogType: 'website',
  },
  'outdoor-shades': {
    path: '/services/outdoor-shades',
    title: 'المظلات الخارجية — مظلات الواجهات والأنظمة المتحركة | وارف',
    description:
      'أعمال التظليل للواجهات والمداخل والممرات والأفنية بأنظمة معدنية ثابتة، ومظلات قابلة للسحب، وتغطيات قص ليزر مصممة وفق طبيعة المساحة واتجاه الشمس.',
    ogImage: '/images/enhanced/riyadh-outdoor-gold-canopy-shade.jpg',
    ogImageAlt: 'مظلة واجهة خارجية بهيكل معدني ذهبي وإضاءة خطية مدمجة',
    ogType: 'website',
  },
  fences: {
    path: '/services/fences',
    title: 'أعمال السواتر — شرائح الحديد وقص الليزر | وارف للمظلات والسواتر',
    description:
      'توريد وتركيب السواتر للأسوار والأسطح بشرائح الحديد الأفقية والمجدولة وألواح قص الليزر، بتثبيت محكم يحقق الخصوصية ويحافظ على استقامة السور وتناسق الواجهة.',
    ogImage: '/images/enhanced/riyadh-black-louver-privacy-screen.jpg',
    ogImageAlt: 'ساتر شرائح حديد أفقية بلون أسود مطفي مثبت أعلى السور',
    ogType: 'website',
  },
  pergolas: {
    path: '/services/pergolas',
    title: 'البرجولات والجلسات الخارجية والمجالس الزجاجية | وارف',
    description:
      'تصميم وتنفيذ البرجولات والمجالس الزجاجية والجلسات الخارجية للحدائق والأفنية والأسطح، بتفاصيل معمارية متوازنة تجمع بين متانة الهيكل والإنارة وتوزيع الظل.',
    ogImage: '/images/enhanced/riyadh-glass-majlis-outdoor-seating.jpg',
    ogImageAlt: 'مجلس خارجي زجاجي بإطار ألمنيوم أسود مطفي وإضاءة مسائية دافئة',
    ogType: 'website',
  },
  misc: {
    path: '/services/misc',
    title: 'أعمال المقاولات والإنشاءات والهناجر ومحطات الوقود | وارف',
    description:
      'تنفيذ مشاريع المقاولات والإنشاءات المعدنية، وتشمل الهناجر والمنشآت، وإنشاء وتجهيز محطات الوقود، وغرف الساندوتش بانل المعزولة وفق المواصفات الفنية.',
    ogImage: '/images/enhanced/riyadh-sandwich-panel-room.jpg',
    ogImageAlt: 'غرفة وملحق إنشائي بألواح الساندوتش بانل المعزولة ونوافذ الألمنيوم',
    ogType: 'website',
  },
};

export function normalizeBaseUrl(rawUrl?: string): string {
  if (!rawUrl || !rawUrl.trim()) return '';
  return rawUrl.trim().replace(/\/+$/, '');
}

export function getSiteBaseUrl(): string {
  const configured =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL
      ? normalizeBaseUrl(String(import.meta.env.VITE_SITE_URL))
      : '';
  if (configured) return configured;
  if (typeof window !== 'undefined' && window.location?.origin) {
    return normalizeBaseUrl(window.location.origin);
  }
  return '';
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

export function getPageSeoMeta(serviceId: ServiceId | null): PageSeoMeta {
  return serviceId ? SERVICE_SEO_META[serviceId] : HOME_SEO_META;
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
  const businessNode = buildBusinessSchemaNode(baseUrl, services);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode,
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}#website`,
        name: BRAND_INFO.fullName,
        url: siteUrl,
        inLanguage: 'ar',
        publisher: {
          '@id': `${siteUrl}#business`,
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

export function applyPageSeo(service: ServiceItem | null, explicitBaseUrl?: string): void {
  if (typeof document === 'undefined') return;

  const baseUrl = normalizeBaseUrl(explicitBaseUrl) || getSiteBaseUrl();
  const meta = getPageSeoMeta(service?.id ?? null);
  const canonicalUrl = buildCanonicalUrl(meta.path, baseUrl);
  const ogImageUrl = buildAbsoluteAssetUrl(meta.ogImage, baseUrl);

  document.title = meta.title;
  upsertCanonicalLink(canonicalUrl);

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

  const schemaData = service
    ? buildServiceJsonLd(baseUrl, service, PROJECTS)
    : buildHomeJsonLd(baseUrl, SERVICES, FAQ_ITEMS);
  upsertJsonLdScript(schemaData);
}
