import type { ArticleFullContent } from '../data/articlesContent.ts';
import type { ArticleSummary } from '../data/articlesMeta.ts';
import {
  EXTENDED_SERVICES,
  MISC_SPLIT_LINKS,
  type ExtendedServiceItem,
} from '../data/extendedServices.ts';
import {
  BRAND_INFO,
  COMPANY_FEATURES,
  COMPANY_OVERVIEW,
  CONTACT_INFO,
  FAQ_ITEMS,
  HERO_HIGHLIGHTS,
  HERO_IMAGE,
  HERO_PROMO_OFFER,
  isPromoOfferActive,
  NAV_ITEMS,
  PROJECT_GUIDE_CARDS,
  PROJECTS,
  SERVICES,
  SOCIAL_LINKS,
  WORKING_HOURS_SCHEDULE,
  type ProjectItem,
  type ServiceItem,
} from '../data/siteData.ts';
import {
  ABOUT_PILLARS,
  BALADY_GUIDE_DATA,
  PRICE_TABLE_DISCLAIMER,
  PRICE_TABLE_ROWS,
  PRIVACY_SECTIONS,
  WARRANTY_SECTIONS,
} from '../data/staticPagesData.ts';
import {
  buildGeneralWhatsAppUrl,
  buildServiceWhatsAppUrl,
  ensureTrailingSlashPath,
  type StaticPageId,
} from './quoteUtils.ts';
import { buildOptimizedWebpSrcSet, getDefaultImageSizes } from './imageUtils.ts';

export const HOME_HERO_EYEBROW = 'تركيب مظلات سيارات، سواتر، برجولات ومقاولات';

export const HOME_H1_TEXT = 'مظلات وسواتر الرياض';

export const HOME_HERO_DESCRIPTION =
  'ننفذ المظلات والسواتر والبرجولات والمشاريع الإنشائية بالرياض بجودة عالية وضمان واضح، مع تسعير سريع عبر الواتساب.';

export const HOME_HERO_TAGLINE =
  'خصم يصل إلى 30% على تركيب المظلات والسواتر بالرياض — معاينة ورفع مقاسات مجاني';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderResponsiveImg(
  url: string,
  alt: string,
  width: number,
  height: number,
  eager = false
): string {
  const webpSrcSet = buildOptimizedWebpSrcSet(url, 'card');
  const sizes = getDefaultImageSizes('card');
  const imgAttrs = eager
    ? `loading="eager" fetchpriority="high" decoding="sync"`
    : `loading="lazy" decoding="async" fetchpriority="low"`;
  const imgTag = `<img src="${escapeHtml(url)}" alt="${escapeHtml(alt)}" width="${width}" height="${height}" ${imgAttrs} />`;
  if (!webpSrcSet) return imgTag;
  return `<picture><source type="image/webp" srcset="${escapeHtml(webpSrcSet)}" sizes="${escapeHtml(sizes)}" />${imgTag}</picture>`;
}

function renderHeaderHtml(): string {
  const navLinks = [
    ...NAV_ITEMS.filter((item) => item.id !== 'faq'),
    { id: 'prices', href: '/prices/', label: 'الأسعار' },
    { id: 'warranty', href: '/warranty/', label: 'الضمان' },
  ]
    .map((item) => `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`)
    .join('\n        ');
  const waUrl = buildGeneralWhatsAppUrl(CONTACT_INFO.phoneE164);

  return `  <header>
    <a href="/" aria-label="${escapeHtml(BRAND_INFO.fullName)}">${escapeHtml(BRAND_INFO.fullName)}</a>
    <nav aria-label="التنقل الرئيسي">
      ${navLinks}
    </nav>
    <div>
      <a id="btn-call-header" data-event="click_call" data-location="header" href="${escapeHtml(CONTACT_INFO.phoneHref)}"><span dir="ltr">${escapeHtml(CONTACT_INFO.phoneDisplay)}</span></a>
      <a id="btn-whatsapp-header" data-event="click_whatsapp" data-location="header" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">واتساب</a>
      <a href="/#quote-form">اطلب عرض سعر</a>
    </div>
  </header>`;
}

function renderFooterHtml(): string {
  const navLinks = [
    { href: '/', label: 'الرئيسية' },
    { href: '/about/', label: 'من نحن' },
    { href: '/projects/', label: 'معرض الأعمال' },
    { href: '/prices/', label: 'أسعار المظلات والسواتر' },
    { href: '/warranty/', label: 'الضمان ومعايير الجودة' },
    { href: '/balady-car-shade-rules/', label: 'دليل تصاريح بلدي' },
    { href: '/articles/', label: 'المقالات والنصائح' },
    { href: '/contact/', label: 'تواصل معنا' },
    { href: '/privacy-policy/', label: 'سياسة الخصوصية' },
  ]
    .map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`)
    .join('');
  const serviceLinks = [
    ...SERVICES.map((s) => `<li><a href="/services/${escapeHtml(s.id)}/">${escapeHtml(s.title)}</a></li>`),
    ...EXTENDED_SERVICES.map(
      (s) => `<li><a href="/services/${escapeHtml(s.id)}/">${escapeHtml(s.title)}</a></li>`
    ),
  ].join('');
  const activeSocials = SOCIAL_LINKS.filter((item) => Boolean(item.href));
  const socialHtml =
    activeSocials.length > 0
      ? `<ul>${activeSocials
          .map(
            (item) =>
              `<li><a href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.label)}</a></li>`
          )
          .join('')}</ul>`
      : '';
  const waUrl = buildGeneralWhatsAppUrl(CONTACT_INFO.phoneE164);
  const crHtml = CONTACT_INFO.commercialRegistration
    ? `\n      <p>رقم السجل التجاري: ${escapeHtml(CONTACT_INFO.commercialRegistration)}</p>`
    : '';
  const hoursHtml =
    WORKING_HOURS_SCHEDULE.length > 0
      ? `\n      <p>أوقات الدوام الرسمية: ${WORKING_HOURS_SCHEDULE.map(
          (item) => `${escapeHtml(item.label)}: ${escapeHtml(item.hoursLabel)}`
        ).join(' | ')}</p>`
      : '';

  return `  <footer>
    <div>
      <p>${escapeHtml(BRAND_INFO.contractingTitle)} — شركة متخصصة في تنفيذ أعمال المظلات والسواتر والبرجولات، والهناجر ومحطات الوقود وغرف الساندوتش بانل وأعمال المقاولات والإنشاءات.</p>
      <p>نطاق الخدمة: ${escapeHtml(CONTACT_INFO.serviceArea)}</p>${crHtml}${hoursHtml}
      <p>البريد الرسمي: <a href="${escapeHtml(CONTACT_INFO.emailHref)}">${escapeHtml(CONTACT_INFO.email)}</a></p>
    </div>
    <div>
      <h2>أقسام الموقع</h2>
      <ul>${navLinks}</ul>
    </div>
    <div>
      <h2>أقسام الخدمات</h2>
      <ul>${serviceLinks}</ul>
    </div>
    <div>
      <h2>التواصل المباشر</h2>
      <a id="btn-call-footer" data-event="click_call" data-location="footer" href="${escapeHtml(CONTACT_INFO.phoneHref)}"><span dir="ltr">${escapeHtml(CONTACT_INFO.phoneDisplay)}</span></a>
      <a id="btn-whatsapp-footer" data-event="click_whatsapp" data-location="footer" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">تواصل معنا عبر واتساب</a>
      ${socialHtml}
    </div>
    <p>© 2026 ${escapeHtml(BRAND_INFO.contractingTitle)}. جميع الحقوق محفوظة.</p>
  </footer>`;
}

function wrapPageShell(mainInnerHtml: string): string {
  return `<div dir="rtl" lang="ar">
${renderHeaderHtml()}
  <main id="main-content">
${mainInnerHtml}
  </main>
${renderFooterHtml()}
</div>`;
}

export function renderHomePrerenderHtml(
  services: readonly ServiceItem[] = SERVICES,
  projects: readonly ProjectItem[] = PROJECTS,
  articles: readonly ArticleSummary[] = []
): string {
  const waUrl = buildGeneralWhatsAppUrl(CONTACT_INFO.phoneE164);
  const featuredArticles = articles.filter((a) => a.featuredOnHome).slice(0, 3);

  const heroImageUrl = '/images/optimized/warif-hero-riyadh-mobile.jpg';
  const heroMobileSrcSet =
    '/images/optimized/warif-hero-riyadh-mobile-480w.webp 480w, /images/optimized/warif-hero-riyadh-mobile-768w.webp 768w';
  const heroDesktopSrcSet =
    '/images/optimized/warif-hero-riyadh-desktop-960w.webp 960w, /images/optimized/warif-hero-riyadh-desktop-1376w.webp 1376w';
  const heroImageAlt = 'مظلات سيارات حديثة في الرياض مع برج المملكة وأبراج المدينة وقت الغروب';

  const highlightsHtml = HERO_HIGHLIGHTS.map(
    (h) => `<li><strong>${escapeHtml(h.label)}</strong>: ${escapeHtml(h.sublabel)}</li>`
  ).join('\n        ');

  const servicesHtml = services
    .map(
      (service) => `      <article id="${escapeHtml(service.sectionId)}">
        ${renderResponsiveImg(service.primaryImage.url, service.primaryImage.alt, 1600, 1200, false)}
        <h3><a href="/services/${escapeHtml(service.id)}/">${escapeHtml(service.title)}</a></h3>
        <p>${escapeHtml(service.subtitle)}</p>
      </article>`
    )
    .join('\n');

  const projectsHtml = projects
    .map(
      (project) => `      <article>
        ${renderResponsiveImg(project.imageUrl, project.imageAlt, 1600, 1200, false)}
        <h3>${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.description)}</p>
      </article>`
    )
    .join('\n');

  const featuresHtml = COMPANY_FEATURES.map(
    (f) => `      <article>
        <h3>${escapeHtml(f.title)}</h3>
        <p>${escapeHtml(f.description)}</p>
      </article>`
  ).join('\n');

  const guideHtml = PROJECT_GUIDE_CARDS.map(
    (card) => `      <article>
        <h3>${escapeHtml(card.title)}</h3>
        <p>${escapeHtml(card.summary)}</p>
        <ul>${card.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
      </article>`
  ).join('\n');

  const faqHtml = FAQ_ITEMS.map(
    (faq) => `      <div>
        <h3>${escapeHtml(faq.question)}</h3>
        <p>${escapeHtml(faq.answer)}</p>
      </div>`
  ).join('\n');

  const articlesPreviewHtml =
    featuredArticles.length > 0
      ? `    <section id="articles">
      <h2>أدلة اختيار وتنفيذ المظلات والسواتر والبرجولات</h2>
      ${featuredArticles
        .map(
          (article) => `<article>
        ${renderResponsiveImg(article.coverImage.url, article.coverImage.alt, 1600, 1200, false)}
        <h3><a href="/articles/${escapeHtml(article.slug)}/">${escapeHtml(article.title)}</a></h3>
        <p>${escapeHtml(article.excerpt)}</p>
      </article>`
        )
        .join('\n      ')}
      <p><a href="/articles/">جميع المقالات (${articles.length})</a></p>
    </section>`
      : '';

  const promoText = [HERO_PROMO_OFFER.prefix, HERO_PROMO_OFFER.highlight, HERO_PROMO_OFFER.suffix]
    .filter(Boolean)
    .join(' ');
  const promoHtml = isPromoOfferActive(HERO_PROMO_OFFER)
    ? `\n      <p>${escapeHtml(promoText)}</p>`
    : '';

  const mainHtml = `    <section id="hero">
      <picture><source media="(min-width: 768px)" type="image/webp" srcset="${escapeHtml(heroDesktopSrcSet)}" sizes="100vw" width="1376" height="768" /><source media="(min-width: 768px)" srcset="/images/optimized/warif-hero-riyadh-desktop.jpg" width="1376" height="768" /><source type="image/webp" srcset="${escapeHtml(heroMobileSrcSet)}" sizes="100vw" width="768" height="1376" /><img src="${escapeHtml(heroImageUrl)}" alt="${escapeHtml(heroImageAlt)}" width="768" height="1376" loading="eager" fetchpriority="high" decoding="sync" /></picture>
      <p>${escapeHtml(HOME_HERO_EYEBROW)}</p>
      <h1>${escapeHtml(HOME_H1_TEXT)}</h1>
      <p>${escapeHtml(HOME_HERO_DESCRIPTION)}</p>
      <p>${escapeHtml(HOME_HERO_TAGLINE)}</p>${promoHtml}
      <div>
        <a href="#quote-form">اطلب عرض سعر</a>
        <a id="btn-whatsapp-hero" data-event="click_whatsapp" data-location="hero" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">تواصل معنا عبر واتساب</a>
        <a id="btn-call-hero" data-event="click_call" data-location="hero" href="${escapeHtml(CONTACT_INFO.phoneHref)}"><span dir="ltr">${escapeHtml(CONTACT_INFO.phoneDisplay)}</span></a>
      </div>
      <ul>
        ${highlightsHtml}
      </ul>
    </section>

    <section id="services">
      <h2>المظلات والسواتر وأعمال المقاولات والإنشاءات</h2>
      <p>ننفذ مشاريع المظلات والسواتر والبرجولات والجلسات الخارجية، إلى جانب الهناجر والمنشآت، وإنشاء وتجهيز محطات الوقود، وغرف الساندوتش بانل وفق متطلبات كل موقع.</p>
${servicesHtml}
    </section>

    <section id="projects">
      <h2>نماذج من التصاميم والأعمال</h2>
      <p>اضغط على أي مشروع لاستعراض تفاصيل الخامات والتنفيذ وتكبير الصور.</p>
${projectsHtml}
    </section>

    <section id="why-us">
      <h2>${escapeHtml(COMPANY_OVERVIEW.heading)}</h2>
      <p>${escapeHtml(COMPANY_OVERVIEW.summary)}</p>
${featuresHtml}
    </section>

    <section id="guide">
      <h2>آلية التنفيذ وتجهيز المشاريع</h2>
${guideHtml}
    </section>

    <section id="faq">
      <h2>استفسارات حول الخدمات وآلية التنفيذ</h2>
${faqHtml}
    </section>

${articlesPreviewHtml}

    <section id="contact">
      <h2>تواصل مباشر وطلب عرض سعر</h2>
      <p>تواصل معنا هاتفيًا أو عبر واتساب، أو عبّئ النموذج لإعداد تفاصيل مشروعك وإرسالها مباشرة.</p>
      <a id="btn-call-contact" data-event="click_call" data-location="contact_section" href="${escapeHtml(CONTACT_INFO.phoneHref)}"><span dir="ltr">${escapeHtml(CONTACT_INFO.phoneDisplay)}</span></a>
      <a id="btn-whatsapp-contact" data-event="click_whatsapp" data-location="contact_section" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">مراسلة واتساب</a>
      <p>أوقات الدوام الرسمية: ${WORKING_HOURS_SCHEDULE.map(
        (item) => `${escapeHtml(item.label)}: ${escapeHtml(item.hoursLabel)}`
      ).join(' | ')}</p>
    </section>`;

  return wrapPageShell(mainHtml);
}

export function renderServicePrerenderHtml(
  service: ServiceItem,
  projects: readonly ProjectItem[] = PROJECTS,
  articles: readonly ArticleSummary[] = [],
  allServices: readonly ServiceItem[] = SERVICES
): string {
  const serviceProjects = projects.filter((p) => p.category === service.id);
  const galleryProjects = serviceProjects.filter((p) => p.imageUrl !== service.primaryImage.url);
  const waUrl = buildServiceWhatsAppUrl(CONTACT_INFO.phoneE164, service.title);
  const relatedArticles = articles.filter((a) => a.serviceId === service.id).slice(0, 3);
  const otherServices = allServices.filter((s) => s.id !== service.id);

  const mainHtml = `    <section>
      <nav aria-label="مسار الصفحة"><a href="/">الرئيسية</a> / <a href="/#services">خدماتنا</a> / <span>${escapeHtml(service.title)}</span></nav>
      <h1>${escapeHtml(service.title)} بالرياض — ${escapeHtml(BRAND_INFO.fullName)}</h1>
      <p>${escapeHtml(service.description)}</p>
      <p>${escapeHtml(service.executionNote)}</p>
      ${renderResponsiveImg(service.primaryImage.url, service.primaryImage.alt, 1600, 1200, true)}
      <div>
        <a id="btn-whatsapp-service-hero" data-event="click_whatsapp" data-location="service_hero" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">اطلب عرض سعر عبر واتساب</a>
        <a id="btn-call-service-hero" data-event="click_call" data-location="service_hero" href="${escapeHtml(CONTACT_INFO.phoneHref)}"><span dir="ltr">${escapeHtml(CONTACT_INFO.phoneDisplay)}</span></a>
      </div>
    </section>

    ${
      service.id === 'misc'
        ? `<section>
      <h2>فهرس الخدمات الإنشائية</h2>
      ${MISC_SPLIT_LINKS.map(
        (item) => `<article>
        <h3><a href="/services/${escapeHtml(item.id)}/">${escapeHtml(item.title)}</a></h3>
        <p>${escapeHtml(item.shortDescription)}</p>
      </article>`
      ).join('\n      ')}
    </section>`
        : ''
    }

    <section>
      <h2>معرض ${escapeHtml(service.title)}</h2>
      ${galleryProjects
        .map(
          (p) => `<article>
        ${renderResponsiveImg(p.imageUrl, p.imageAlt, 1600, 1200, false)}
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.description)}</p>
        <p>الخامة: ${escapeHtml(p.details.material)}</p>
      </article>`
        )
        .join('\n      ')}
    </section>

    <section>
      <h2>الخامات والأنظمة المتاحة في ${escapeHtml(service.title)}</h2>
      ${service.materialOptions
        .map(
          (opt) => `<article>
        <h3>${escapeHtml(opt.title)}</h3>
        <p>${escapeHtml(opt.description)}</p>
      </article>`
        )
        .join('\n      ')}
      <h3>نقاط أساسية في التنفيذ</h3>
      <ul>${service.specs.map((spec) => `<li>${escapeHtml(spec)}</li>`).join('')}</ul>
    </section>

    ${
      service.faqs.length > 0
        ? `<section>
      <h2>استفسارات شائعة حول ${escapeHtml(service.title)}</h2>
      ${service.faqs
        .map(
          (faq) => `<div>
        <h3>${escapeHtml(faq.question)}</h3>
        <p>${escapeHtml(faq.answer)}</p>
      </div>`
        )
        .join('\n      ')}
    </section>`
        : ''
    }

    ${
      relatedArticles.length > 0
        ? `<section>
      <h2>مقالات وإرشادات ذات صلة</h2>
      <ul>${relatedArticles
        .map(
          (a) =>
            `<li><a href="/articles/${escapeHtml(a.slug)}/">${escapeHtml(a.title)}</a></li>`
        )
        .join('')}</ul>
    </section>`
        : ''
    }

    <section>
      <h2>تصفح الخدمات الأخرى</h2>
      <ul>${otherServices
        .map(
          (s) => `<li><a href="/services/${escapeHtml(s.id)}/">${escapeHtml(s.title)}</a></li>`
        )
        .join('')}</ul>
    </section>`;

  return wrapPageShell(mainHtml);
}

export function renderArticlesHubPrerenderHtml(
  articles: readonly ArticleSummary[],
  description: string
): string {
  const waUrl = buildGeneralWhatsAppUrl(CONTACT_INFO.phoneE164);
  const mainHtml = `    <section>
      <nav aria-label="مسار الصفحة"><a href="/">الرئيسية</a> / <span>المقالات والنصائح</span></nav>
      <h1>المقالات والنصائح</h1>
      <p>${escapeHtml(description)}</p>
      <div>
        <a id="btn-whatsapp-articles-hero" data-event="click_whatsapp" data-location="articles_hub" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">استشارة عبر واتساب</a>
        <a id="btn-call-articles" data-event="click_call" data-location="articles_hub" href="${escapeHtml(CONTACT_INFO.phoneHref)}"><span dir="ltr">${escapeHtml(CONTACT_INFO.phoneDisplay)}</span></a>
      </div>
    </section>

    <section>
      <h2>دليل المظلات والسواتر والبرجولات</h2>
      ${articles
        .map((article, idx) => {
          const primaryService = SERVICES.find((s) => s.id === article.serviceId);
          const secondaryService = article.secondaryServiceId
            ? SERVICES.find((s) => s.id === article.secondaryServiceId)
            : undefined;
          return `<article>
        ${renderResponsiveImg(article.coverImage.url, article.coverImage.alt, 1600, 1200, idx === 0)}
        <p>${escapeHtml(article.categoryLabel)} · <time datetime="${escapeHtml(article.publishedAt)}">النشر: ${escapeHtml(article.publishedLabel)}</time> · <time datetime="${escapeHtml(article.updatedAt)}">آخر تحديث: ${escapeHtml(article.updatedLabel)}</time></p>
        <h3><a href="/articles/${escapeHtml(article.slug)}/">${escapeHtml(article.title)}</a></h3>
        <p>${escapeHtml(article.excerpt)}</p>
        ${
          primaryService
            ? `<p>الخدمة المرتبطة: <a href="/services/${escapeHtml(primaryService.id)}/">${escapeHtml(primaryService.title)}</a>${
                secondaryService
                  ? ` و <a href="/services/${escapeHtml(secondaryService.id)}/">${escapeHtml(secondaryService.title)}</a>`
                  : ''
              }</p>`
            : ''
        }
      </article>`;
        })
        .join('\n      ')}
    </section>`;

  return wrapPageShell(mainHtml);
}

export function renderArticlePrerenderHtml(
  article: ArticleSummary,
  content: ArticleFullContent | null,
  relatedService: ServiceItem | null,
  relatedArticles: readonly ArticleSummary[] = []
): string {
  const waUrl = relatedService
    ? buildServiceWhatsAppUrl(CONTACT_INFO.phoneE164, relatedService.title)
    : buildGeneralWhatsAppUrl(CONTACT_INFO.phoneE164);
  const secondaryService = article.secondaryServiceId
    ? SERVICES.find((s) => s.id === article.secondaryServiceId) ?? null
    : null;

  const directAnswerHtml = content?.directAnswer
    ? `<section>
      <h2>الإجابة المباشرة</h2>
      <p>${escapeHtml(content.directAnswer)}</p>
    </section>`
    : '';

  const takeawaysHtml =
    content && content.keyTakeaways.length > 0
      ? `<section>
      <h2>خلاصة سريعة قبل التنفيذ</h2>
      <ul>${content.keyTakeaways.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
    </section>`
      : '';

  const renderFigure = (img: { url: string; alt: string; caption: string }) => `<figure>
        ${renderResponsiveImg(img.url, img.alt, 1600, 1200, false)}
        <figcaption>${escapeHtml(img.caption)}</figcaption>
      </figure>`;

  const sectionsHtml = content
    ? content.sections
        .map((section, idx) => {
          const subsectionsHtml =
            section.subsections && section.subsections.length > 0
              ? section.subsections
                  .map(
                    (sub) => `<div>
        <h3>${escapeHtml(sub.heading)}</h3>
        ${sub.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n        ')}
        ${
          sub.bullets && sub.bullets.length > 0
            ? `<ul>${sub.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
            : ''
        }
      </div>`
                  )
                  .join('\n      ')
              : '';
          const inlineImgHtml =
            idx === 0 && content.images[0]
              ? renderFigure(content.images[0])
              : idx === 1 && content.images[1]
              ? renderFigure(content.images[1])
              : '';

          return `<section id="${escapeHtml(section.id)}">
      <h2>${escapeHtml(section.heading)}</h2>
      ${section.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n      ')}
      ${
        section.bullets && section.bullets.length > 0
          ? `<ul>${section.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
          : ''
      }
      ${subsectionsHtml}
      ${inlineImgHtml}
    </section>`;
        })
        .join('\n    ')
    : '';

  const tableHtml = content?.comparisonTable
    ? `<section id="comparison-table">
      <h2>جدول مقارنة فنية سريع</h2>
      <table>
        <caption>${escapeHtml(content.comparisonTable.caption)}</caption>
        <thead><tr>${content.comparisonTable.headers.map((h) => `<th scope="col">${escapeHtml(h)}</th>`).join('')}</tr></thead>
        <tbody>${content.comparisonTable.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
          .join('')}</tbody>
      </table>
    </section>`
    : '';

  const thirdImageHtml = content?.images[2] ? renderFigure(content.images[2]) : '';

  const stepsHtml =
    content && content.steps.length > 0
      ? `<section id="execution-steps">
      <h2>${escapeHtml(content.stepsTitle)}</h2>
      <ol>${content.steps
        .map(
          (step) =>
            `<li><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.detail)}</p></li>`
        )
        .join('')}</ol>
    </section>`
      : '';

  const internalLinksHtml =
    content && content.internalLinks.length > 0
      ? `<section id="related-links">
      <h2>خدمات وأدلة مرتبطة بهذا الموضوع</h2>
      <ul>${content.internalLinks
        .map(
          (link) =>
            `<li><a href="${escapeHtml(ensureTrailingSlashPath(link.path))}">${escapeHtml(link.label)}</a> — ${escapeHtml(link.note)}</li>`
        )
        .join('')}</ul>
    </section>`
      : '';

  const relatedHtml =
    relatedArticles.length > 0
      ? `<section>
      <h2>مقالات ذات صلة</h2>
      <ul>${relatedArticles
        .map(
          (rel) =>
            `<li><a href="/articles/${escapeHtml(rel.slug)}/">${escapeHtml(rel.title)}</a></li>`
        )
        .join('')}</ul>
    </section>`
      : '';

  const mainHtml = `    <article>
      <header>
        <nav aria-label="مسار المقال"><a href="/">الرئيسية</a> / <a href="/articles/">المقالات والنصائح</a> / <span>${escapeHtml(article.title)}</span></nav>
        <p>${escapeHtml(article.categoryLabel)} · <time datetime="${escapeHtml(article.publishedAt)}">تاريخ النشر: ${escapeHtml(article.publishedLabel)}</time> · <time datetime="${escapeHtml(article.updatedAt)}">آخر تحديث: ${escapeHtml(article.updatedLabel)}</time></p>
        <h1>${escapeHtml(article.title)}</h1>
        <p>${escapeHtml(article.excerpt)}</p>
        ${renderResponsiveImg(article.coverImage.url, article.coverImage.alt, 1600, 1200, true)}
      </header>
      ${directAnswerHtml}
      ${takeawaysHtml}
      ${sectionsHtml}
      ${tableHtml}
      ${thirdImageHtml}
      ${stepsHtml}
      ${internalLinksHtml}
      ${
        relatedService
          ? `<aside>
        <h2>${secondaryService ? `الخدمات المرتبطة: ${escapeHtml(relatedService.title)} و${escapeHtml(secondaryService.title)}` : `الخدمة المرتبطة: ${escapeHtml(relatedService.title)}`}</h2>
        <p><a href="/services/${escapeHtml(relatedService.id)}/">استعراض قسم ${escapeHtml(relatedService.title)}</a></p>
        ${
          secondaryService
            ? `<p><a href="/services/${escapeHtml(secondaryService.id)}/">استعراض قسم ${escapeHtml(secondaryService.title)}</a></p>`
            : ''
        }
        <a id="btn-whatsapp-article" data-event="click_whatsapp" data-location="article_sidebar" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">مراسلة واتساب</a>
        <a id="btn-call-article" data-event="click_call" data-location="article_sidebar" href="${escapeHtml(CONTACT_INFO.phoneHref)}"><span dir="ltr">${escapeHtml(CONTACT_INFO.phoneDisplay)}</span></a>
      </aside>`
          : ''
      }
      ${relatedHtml}
    </article>`;

  return wrapPageShell(mainHtml);
}

export function renderNotFoundPrerenderHtml(description: string): string {
  const mainHtml = `    <section>
      <h1>الصفحة المطلوبة غير موجودة (404) — ${escapeHtml(BRAND_INFO.fullName)}</h1>
      <p>${escapeHtml(description)}</p>
      <p><a href="/">العودة إلى الصفحة الرئيسية</a> | <a href="/articles/">المقالات والنصائح</a></p>
    </section>`;

  return wrapPageShell(mainHtml);
}

export function renderExtendedServicePrerenderHtml(service: ExtendedServiceItem): string {
  const waUrl = buildServiceWhatsAppUrl(CONTACT_INFO.phoneE164, service.title);
  const highlightsHtml =
    service.highlights && service.highlights.length > 0
      ? `<section>
      <h2>${escapeHtml(service.highlightsTitle ?? 'أبرز الخيارات')}</h2>
      ${service.highlights
        .map(
          (item) => `<article>
        <h3>${escapeHtml(item.label)}</h3>
        <p>${escapeHtml(item.detail)}</p>
      </article>`
        )
        .join('\n      ')}
    </section>`
      : '';

  const mainHtml = `    <section>
      <nav aria-label="مسار الصفحة"><a href="/">الرئيسية</a> / <a href="/#services">خدماتنا</a> / <span>${escapeHtml(service.title)}</span></nav>
      <h1>${escapeHtml(service.title)}</h1>
      <p>${escapeHtml(service.description)}</p>
      <p>${escapeHtml(service.executionNote)}</p>
      ${renderResponsiveImg(service.primaryImage.url, service.primaryImage.alt, 1600, 1200, true)}
      <div>
        <a id="btn-whatsapp-ext-${escapeHtml(service.id)}" data-event="click_whatsapp" data-location="service_${escapeHtml(service.id)}_hero" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">اطلب عرض سعر</a>
        <a id="btn-call-ext-${escapeHtml(service.id)}" data-event="click_call" data-location="service_${escapeHtml(service.id)}_hero" href="${escapeHtml(CONTACT_INFO.phoneHref)}"><span dir="ltr">${escapeHtml(CONTACT_INFO.phoneDisplay)}</span></a>
      </div>
    </section>

    ${highlightsHtml}

    <section>
      <h2>صور وتطبيقات ${escapeHtml(service.title)}</h2>
      ${service.galleryImages
        .map(
          (img) => `<figure>
        ${renderResponsiveImg(img.url, img.alt, 1600, 1200, false)}
        <figcaption>${escapeHtml(img.caption)}</figcaption>
      </figure>`
        )
        .join('\n      ')}
    </section>

    <section>
      <h2>الأنظمة المتاحة ومواصفات العمل</h2>
      ${service.materialOptions
        .map(
          (opt) => `<article>
        <h3>${escapeHtml(opt.title)}</h3>
        <p>${escapeHtml(opt.description)}</p>
      </article>`
        )
        .join('\n      ')}
      <ul>${service.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
    </section>

    <section>
      <h2>استفسارات حول ${escapeHtml(service.title)}</h2>
      ${service.faqs
        .map(
          (faq) => `<div>
        <h3>${escapeHtml(faq.question)}</h3>
        <p>${escapeHtml(faq.answer)}</p>
      </div>`
        )
        .join('\n      ')}
    </section>

    <section>
      <h2>صفحات وخدمات ذات صلة</h2>
      <ul>${service.relatedServicePaths
        .map((rel) => `<li><a href="${escapeHtml(ensureTrailingSlashPath(rel.path))}">${escapeHtml(rel.label)}</a></li>`)
        .join('')}</ul>
    </section>`;

  return wrapPageShell(mainHtml);
}

export function renderStaticPagePrerenderHtml(pageId: StaticPageId): string {
  const waUrl = buildGeneralWhatsAppUrl(CONTACT_INFO.phoneE164);
  let mainHtml = '';

  switch (pageId) {
    case 'about':
      mainHtml = `    <section>
      <nav aria-label="مسار الصفحة"><a href="/">الرئيسية</a> / <span>من نحن</span></nav>
      <h1>من نحن — وارف للمظلات والسواتر والمقاولات</h1>
      <p>مؤسسة سعودية متخصصة في الرياض في تنفيذ أعمال المظلات والسواتر والبرجولات والمجالس الزجاجية وغرف الساندوتش بانل والهناجر ومظلات محطات الوقود، مع التزام واضح بجودة اللحام والدهان الحراري ودقة المواعيد.</p>
      ${renderResponsiveImg(HERO_IMAGE.url, HERO_IMAGE.alt, 1600, 900, true)}
    </section>
    <section>
      <h2>ركائزنا في التنفيذ والجودة</h2>
      ${ABOUT_PILLARS.map(
        (p) => `<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.description)}</p></article>`
      ).join('\n      ')}
    </section>
    <section>
      <h2>منهجية العمل</h2>
      ${COMPANY_FEATURES.map(
        (f) => `<article><h3>${escapeHtml(f.title)}</h3><p>${escapeHtml(f.description)}</p></article>`
      ).join('\n      ')}
    </section>`;
      break;

    case 'contact':
      mainHtml = `    <section>
      <nav aria-label="مسار الصفحة"><a href="/">الرئيسية</a> / <span>تواصل معنا</span></nav>
      <h1>تواصل معنا — وارف للمظلات والسواتر</h1>
      <p>تواصل مباشرة عبر الهاتف أو واتساب، أو عبّئ نموذج طلب المعاينة وعرض السعر (الاسم، الجوال، نوع الخدمة، الحي/المدينة، تفاصيل إضافية) لتنفيذ مشروعك في الرياض.</p>
      ${renderResponsiveImg('/images/enhanced/riyadh-car-shade-cantilever-night.jpg', 'تواصل مع وارف للمظلات والسواتر بالرياض', 1600, 1200, true)}
      <p><a id="btn-call-contact-page" data-event="click_call" data-location="contact_page" href="${escapeHtml(CONTACT_INFO.phoneHref)}"><span dir="ltr">${escapeHtml(CONTACT_INFO.phoneDisplay)}</span></a></p>
      <p><a id="btn-whatsapp-contact-page" data-event="click_whatsapp" data-location="contact_page" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">محادثة واتساب مباشرة</a></p>
      <p>أوقات الدوام الرسمية: ${WORKING_HOURS_SCHEDULE.map(
        (item) => `${escapeHtml(item.label)}: ${escapeHtml(item.hoursLabel)}`
      ).join(' | ')}</p>
      <p>البريد الرسمي: <a href="${escapeHtml(CONTACT_INFO.emailHref)}">${escapeHtml(CONTACT_INFO.email)}</a></p>
    </section>`;
      break;

    case 'projects':
      mainHtml = `    <section>
      <nav aria-label="مسار الصفحة"><a href="/">الرئيسية</a> / <span>معرض الأعمال</span></nav>
      <h1>معرض الأعمال — مظلات وسواتر وبرجولات وساندوتش بانل</h1>
      <p>تصفح صور أعمالنا المنفذة بالرياض مصنفة حسب مظلات السيارات، السواتر، البرجولات، والساندوتش بانل.</p>
    </section>
    <section>
      <h2>مشاريعنا المختارة</h2>
      ${PROJECTS.map(
        (p, idx) => `<article>
        ${renderResponsiveImg(p.imageUrl, p.imageAlt, 1600, 1200, idx === 0)}
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.description)}</p>
      </article>`
      ).join('\n      ')}
    </section>`;
      break;

    case 'warranty':
      mainHtml = `    <section>
      <nav aria-label="مسار الصفحة"><a href="/">الرئيسية</a> / <span>الضمان ومعايير الجودة</span></nav>
      <h1>الضمان ومعايير الجودة وآلية استلام العمل</h1>
      <p>نلتزم بتوثيق المواصفات والسماكات وشروط الضمان المكتوب لكل مشروع قبل التنفيذ، ومراجعة جميع التفاصيل الفنية ميدانياً عند تسليم الموقع.</p>
      ${renderResponsiveImg('/images/enhanced/riyadh-outdoor-gold-canopy-shade.jpg', 'معايير الجودة والضمان في وارف', 1600, 1200, true)}
    </section>
    <section>
      ${WARRANTY_SECTIONS.map(
        (sec) => `<article>
        <h2>${escapeHtml(sec.title)}</h2>
        <p>${escapeHtml(sec.description)}</p>
        <ul>${sec.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}</ul>
      </article>`
      ).join('\n      ')}
    </section>`;
      break;

    case 'privacy-policy':
      mainHtml = `    <section>
      <nav aria-label="مسار الصفحة"><a href="/">الرئيسية</a> / <span>سياسة الخصوصية</span></nav>
      <h1>سياسة الخصوصية — وارف للمظلات والسواتر</h1>
      ${renderResponsiveImg(HERO_IMAGE.url, HERO_IMAGE.alt, 1600, 900, true)}
    </section>
    <section>
      ${PRIVACY_SECTIONS.map(
        (sec) => `<article><h2>${escapeHtml(sec.title)}</h2><p>${escapeHtml(sec.body)}</p></article>`
      ).join('\n      ')}
    </section>`;
      break;

    case 'prices':
      mainHtml = `    <section>
      <nav aria-label="مسار الصفحة"><a href="/">الرئيسية</a> / <span>أسعار المظلات والسواتر</span></nav>
      <h1>أسعار المظلات والسواتر والبرجولات والساندوتش بانل</h1>
      <p>${escapeHtml(PRICE_TABLE_DISCLAIMER)}</p>
      ${renderResponsiveImg('/images/enhanced/riyadh-car-shade-pyramid-tensile.jpg', 'جدول أسعار المظلات والسواتر بالرياض', 1600, 1200, true)}
    </section>
    <section>
      <h2>جدول الأسعار الاسترشادية للمتر المربع (بالريال السعودي)</h2>
      <table>
        <thead>
          <tr><th>القسم</th><th>النوع / الخامة</th><th>السعر الاسترشادي للمتر المربع</th><th>ملاحظات ومحددات السعر</th></tr>
        </thead>
        <tbody>
          ${PRICE_TABLE_ROWS.map(
            (row) =>
              `<tr><td>${escapeHtml(row.category)}</td><td>${escapeHtml(row.item)}</td><td>${escapeHtml(row.rangeSar)}</td><td>${escapeHtml(row.notes)}</td></tr>`
          ).join('\n          ')}
        </tbody>
      </table>
    </section>`;
      break;

    case 'balady-car-shade-rules':
      mainHtml = `    <section>
      <nav aria-label="مسار الصفحة"><a href="/">الرئيسية</a> / <span>دليل تصاريح مظلات السيارات (بلدي)</span></nav>
      <h1>اشتراطات تصاريح مظلات السيارات عبر منصة بلدي</h1>
      <p>${escapeHtml(BALADY_GUIDE_DATA.intro)}</p>
      ${renderResponsiveImg('/images/enhanced/riyadh-garage-car-shade-entry.jpg', 'دليل اشتراطات تصاريح مظلات السيارات عبر منصة بلدي', 1600, 1200, true)}
    </section>
    <section>
      <h2>خطوات استخراج تصريح مظلة السيارة</h2>
      <ol>${BALADY_GUIDE_DATA.steps
        .map((s) => `<li><strong>${escapeHtml(s.title)}:</strong> ${escapeHtml(s.description)}</li>`)
        .join('')}</ol>
    </section>
    <section>
      <h2>المستندات المطلوبة</h2>
      <ul>${BALADY_GUIDE_DATA.documents.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
    </section>
    <section>
      <h2>الضوابط والاشتراطات الفنية</h2>
      ${BALADY_GUIDE_DATA.rules
        .map((r) => `<article><h3>${escapeHtml(r.title)}</h3><p>${escapeHtml(r.description)}</p></article>`)
        .join('\n      ')}
    </section>
    <section>
      <h2>المراجع الرسمية</h2>
      <ul>${BALADY_GUIDE_DATA.references
        .map(
          (ref) =>
            `<li><a href="${escapeHtml(ref.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ref.label)}</a> — ${escapeHtml(ref.note)}</li>`
        )
        .join('')}</ul>
    </section>`;
      break;
  }

  return wrapPageShell(mainHtml);
}
