import { ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react';
import { getArticleContentBySlug } from '../data/articlesContent';
import { getArticleSummaryBySlug, type ArticleSummary } from '../data/articlesMeta';
import { CONTACT_INFO, SERVICES, type ServiceId } from '../data/siteData';
import {
  buildArticleRoutePath,
  buildArticlesRoutePath,
  buildServiceRoutePath,
  buildServiceWhatsAppUrl,
  ensureTrailingSlashPath,
} from '../utils/quoteUtils';
import { WhatsAppIcon } from './Icons';
import { ResilientImage } from './ResilientImage';
import { ShowcaseImageFrame } from './ShowcaseImageFrame';

interface ArticleDetailPageProps {
  article: ArticleSummary;
  onBackToArticles: () => void;
  onBackHome: () => void;
  onSelectArticle: (slug: string) => void;
  onSelectService: (serviceId: ServiceId) => void;
  onNavigatePath?: (path: string) => void;
  onRequestQuote: (serviceId: ServiceId, note: string) => void;
}

export function ArticleDetailPage({
  article,
  onBackToArticles,
  onBackHome,
  onSelectArticle,
  onSelectService,
  onNavigatePath,
  onRequestQuote,
}: ArticleDetailPageProps) {
  const fullContent = getArticleContentBySlug(article.slug);
  const relatedService =
    SERVICES.find((item) => item.id === article.serviceId) ?? SERVICES[0];
  const secondaryService = article.secondaryServiceId
    ? SERVICES.find((item) => item.id === article.secondaryServiceId) ?? null
    : null;
  const relatedArticles = article.relatedSlugs
    .map((slug) => getArticleSummaryBySlug(slug))
    .filter((item): item is ArticleSummary => item !== null);

  const handleLinkArticlesHub = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onBackToArticles();
  };

  const handleLinkHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onBackHome();
  };

  const handleLinkService = (e: React.MouseEvent<HTMLAnchorElement>, serviceId: ServiceId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onSelectService(serviceId);
  };

  const handleLinkArticle = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onSelectArticle(slug);
  };

  const handleInternalLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigatePath || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigatePath(path);
  };

  const whatsappUrl = buildServiceWhatsAppUrl(CONTACT_INFO.phoneDisplay, relatedService.title);

  return (
    <article className="flex flex-col">
      {/* رأس المقال وبيانات النشر */}
      <header className="relative bg-obsidian text-on-obsidian border-b border-gold-accent/25 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[300px] rounded-full bg-gold-accent/[0.06] blur-3xl"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-8 lg:py-14 flex flex-col gap-7">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-on-obsidian/12 pb-5">
            <nav aria-label="مسار المقال" className="flex flex-wrap items-center gap-2 font-body text-body-sm text-obsidian-muted">
              <a
                href="/"
                onClick={handleLinkHome}
                className="hover:text-gold-bright transition-colors"
              >
                الرئيسية
              </a>
              <span aria-hidden="true" className="text-on-obsidian/35">
                /
              </span>
              <a
                href={buildArticlesRoutePath()}
                onClick={handleLinkArticlesHub}
                className="hover:text-gold-bright transition-colors"
              >
                المقالات والنصائح
              </a>
              <span aria-hidden="true" className="text-on-obsidian/35">
                /
              </span>
              <span className="text-on-obsidian truncate max-w-[260px] sm:max-w-md">
                {article.title}
              </span>
            </nav>

            <button
              type="button"
              onClick={onBackToArticles}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-gold-accent/40 bg-obsidian-elevated text-on-obsidian font-label text-label-sm whitespace-nowrap hover:border-gold-bright hover:text-gold-bright active:scale-[0.98] transition-all cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright"
            >
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
              <span>العودة إلى المقالات</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-label text-label-sm text-gold-bright">
                <span className="px-2.5 py-0.5 rounded-sm bg-gold-bright/15 border border-gold-bright/40">
                  {article.categoryLabel}
                </span>
                <time dateTime={article.publishedAt} className="text-on-obsidian-elevated/90">
                  تاريخ النشر: {article.publishedLabel}
                </time>
                <span aria-hidden="true" className="text-gold-accent/45">
                  ·
                </span>
                <time dateTime={article.updatedAt} className="text-gold-bright">
                  آخر تحديث: {article.updatedLabel}
                </time>
                <span aria-hidden="true" className="text-gold-accent/45">
                  ·
                </span>
                <span className="text-obsidian-muted">{article.readingMinutes} دقائق للقراءة</span>
              </div>

              <h1 className="font-display text-display-lg-mobile lg:text-[40px] lg:leading-[1.3] font-extrabold text-on-obsidian text-balance">
                {article.title}
              </h1>

              <p className="font-body text-body-md lg:text-body-lg text-on-obsidian-elevated leading-relaxed text-pretty">
                {article.excerpt}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="gold-image-rim relative aspect-[16/10] w-full rounded-lg overflow-hidden card-gold-frame-dark">
                <ResilientImage
                  src={article.coverImage.url}
                  alt={article.coverImage.alt}
                  variant="hero"
                  sizes="(max-width: 1023px) 94vw, 48vw"
                  width={1600}
                  height={1200}
                  loading="eager"
                  fetchPriority="high"
                  fallbackTitle={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* محتوى المقال والربط مع الخدمة المرتبطة */}
      <section className="section-gold-wash-light py-section-sm lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-start">
            <div className="lg:col-span-8 flex flex-col gap-9">
              {/* الإجابة المباشرة (في أول 60 كلمة) */}
              {fullContent?.directAnswer && (
                <div className="relative overflow-hidden card-gold-frame-dark text-on-obsidian rounded-lg p-6 sm:p-7 flex flex-col gap-2.5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
                  />
                  <span className="font-label text-label-sm text-gold-bright">
                    الإجابة المباشرة
                  </span>
                  <p className="font-body text-body-md lg:text-body-lg text-on-obsidian leading-[1.85] text-pretty">
                    {fullContent.directAnswer}
                  </p>
                </div>
              )}

              {fullContent && fullContent.keyTakeaways.length > 0 && (
                <div className="relative overflow-hidden card-gold-frame rounded-lg p-6 sm:p-7 flex flex-col gap-3.5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
                  />
                  <h2 className="font-headline text-title-lg text-light-on-surface">
                    خلاصة سريعة قبل التنفيذ
                  </h2>
                  <ul className="flex flex-col gap-2.5">
                    {fullContent.keyTakeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 font-body text-body-md text-light-on-surface leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-light-secondary shrink-0 mt-1.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {fullContent?.sections.map((sec, sIdx) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-24 flex flex-col gap-5 pb-7 border-b border-gold-accent/25"
                >
                  <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={`${sec.id}-p-${pIdx}`}
                      className="font-body text-body-md lg:text-body-lg text-light-on-surface/90 leading-[1.85] text-pretty"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="flex flex-col gap-3 pt-1">
                      {sec.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 font-body text-body-md text-light-on-surface leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-light-secondary shrink-0 mt-1.5"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.subsections && sec.subsections.length > 0 && (
                    <div className="flex flex-col gap-5 pt-2">
                      {sec.subsections.map((sub) => (
                        <div key={sub.heading} className="flex flex-col gap-2.5 pr-4 border-r-2 border-gold-accent/55">
                          <h3 className="font-headline text-title-lg text-light-on-surface">
                            {sub.heading}
                          </h3>
                          {sub.paragraphs.map((p, idx) => (
                            <p
                              key={`${sub.heading}-p-${idx}`}
                              className="font-body text-body-md text-light-on-surface/90 leading-[1.85] text-pretty"
                            >
                              {p}
                            </p>
                          ))}
                          {sub.bullets && sub.bullets.length > 0 && (
                            <ul className="flex flex-col gap-2 pt-1">
                              {sub.bullets.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="flex items-start gap-2.5 font-body text-body-sm text-light-on-surface leading-relaxed"
                                >
                                  <Check
                                    className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                                    aria-hidden="true"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* توزيع الصور التحريرية الحقيقية داخل المقال */}
                  {sIdx === 0 && fullContent.images[0] && (
                    <figure className="mt-2 overflow-hidden rounded-lg border-2 border-[#B48936] bg-[#FFFDF8]">
                      <div className="aspect-[16/10] w-full overflow-hidden bg-obsidian">
                        <ResilientImage
                          src={fullContent.images[0].url}
                          alt={fullContent.images[0].alt}
                          variant="card"
                          sizes="(max-width: 1023px) 94vw, 820px"
                          width={1600}
                          height={1200}
                          loading="lazy"
                          fallbackTitle={fullContent.images[0].caption}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <figcaption className="px-4 py-3 font-body text-body-sm text-light-on-surface-variant border-t border-gold-accent/35">
                        {fullContent.images[0].caption}
                      </figcaption>
                    </figure>
                  )}

                  {sIdx === 1 && fullContent.images[1] && (
                    <figure className="mt-2 overflow-hidden rounded-lg border-2 border-[#B48936] bg-[#FFFDF8]">
                      <div className="aspect-[16/10] w-full overflow-hidden bg-obsidian">
                        <ResilientImage
                          src={fullContent.images[1].url}
                          alt={fullContent.images[1].alt}
                          variant="card"
                          sizes="(max-width: 1023px) 94vw, 820px"
                          width={1600}
                          height={1200}
                          loading="lazy"
                          fallbackTitle={fullContent.images[1].caption}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <figcaption className="px-4 py-3 font-body text-body-sm text-light-on-surface-variant border-t border-gold-accent/35">
                        {fullContent.images[1].caption}
                      </figcaption>
                    </figure>
                  )}
                </section>
              ))}

              {/* جدول المقارنة الفني (HTML table) */}
              {fullContent?.comparisonTable && (
                <section id="comparison-table" className="scroll-mt-24 flex flex-col gap-4">
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    جدول مقارنة فنية سريع
                  </h2>
                  <div className="overflow-x-auto rounded-lg card-gold-frame bg-[#FFFDF8]">
                    <table className="w-full text-right border-collapse min-w-[640px]">
                      <caption className="px-5 py-3 text-right font-body text-body-sm text-light-on-surface-variant border-b border-gold-accent/35 bg-light-surface-container-low/60">
                        {fullContent.comparisonTable.caption}
                      </caption>
                      <thead className="bg-obsidian text-on-obsidian">
                        <tr>
                          {fullContent.comparisonTable.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="px-4 py-3.5 font-headline text-label-md border-b border-gold-accent/40 whitespace-nowrap"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {fullContent.comparisonTable.rows.map((row, rIdx) => (
                          <tr
                            key={`row-${rIdx}`}
                            className="border-b border-gold-accent/25 last:border-b-0 even:bg-light-surface-container-low/45"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={`cell-${rIdx}-${cIdx}`}
                                className={`px-4 py-3.5 text-body-sm leading-relaxed ${
                                  cIdx === 0
                                    ? 'font-headline text-light-on-surface whitespace-nowrap'
                                    : 'font-body text-light-on-surface/90'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* الصورة التحريرية الثالثة */}
              {fullContent?.images[2] && (
                <figure className="overflow-hidden rounded-lg border-2 border-[#B48936] bg-[#FFFDF8]">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-obsidian">
                    <ResilientImage
                      src={fullContent.images[2].url}
                      alt={fullContent.images[2].alt}
                      variant="card"
                      sizes="(max-width: 1023px) 94vw, 820px"
                      width={1600}
                      height={1200}
                      loading="lazy"
                      fallbackTitle={fullContent.images[2].caption}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-3 font-body text-body-sm text-light-on-surface-variant border-t border-gold-accent/35">
                    {fullContent.images[2].caption}
                  </figcaption>
                </figure>
              )}

              {/* خطوات التنفيذ المرقّمة */}
              {fullContent && fullContent.steps.length > 0 && (
                <section id="execution-steps" className="scroll-mt-24 flex flex-col gap-5">
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    {fullContent.stepsTitle}
                  </h2>
                  <ol className="flex flex-col gap-3.5">
                    {fullContent.steps.map((step, idx) => (
                      <li
                        key={step.title}
                        className="card-gold-frame rounded-lg p-5 flex items-start gap-4"
                      >
                        <span
                          aria-hidden="true"
                          className="w-9 h-9 shrink-0 rounded-md bg-obsidian text-gold-bright font-headline text-title-md flex items-center justify-center tabular-nums"
                        >
                          {idx + 1}
                        </span>
                        <div className="flex flex-col gap-1">
                          <h3 className="font-headline text-title-md text-light-on-surface">
                            {step.title}
                          </h3>
                          <p className="font-body text-body-sm lg:text-body-md text-light-on-surface-variant leading-relaxed">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {/* روابط داخلية طبيعية للخدمات والأدلة */}
              {fullContent && fullContent.internalLinks.length > 0 && (
                <section
                  id="related-links"
                  className="card-gold-frame rounded-lg p-6 sm:p-7 flex flex-col gap-4"
                >
                  <h2 className="font-headline text-title-lg text-light-on-surface">
                    خدمات وأدلة مرتبطة بهذا الموضوع
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {fullContent.internalLinks.map((item) => (
                      <a
                        key={item.path}
                        href={ensureTrailingSlashPath(item.path)}
                        onClick={(e) => handleInternalLink(e, ensureTrailingSlashPath(item.path))}
                        className="group p-4 rounded-md border border-gold-accent/45 bg-[#FFFDF8] hover:border-light-secondary transition-colors flex flex-col gap-1"
                      >
                        <span className="inline-flex items-center justify-between gap-2 font-headline text-body-md text-light-on-surface group-hover:text-light-secondary">
                          <span>{item.label}</span>
                          <ArrowLeft
                            className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                          {item.note}
                        </span>
                      </a>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <aside className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-24">
              {fullContent && fullContent.sections.length > 0 && (
                <nav
                  aria-label="فهرس محتويات المقال"
                  className="card-gold-frame rounded-lg p-6 flex flex-col gap-3"
                >
                  <h2 className="font-headline text-title-lg text-light-on-surface border-b border-gold-accent/35 pb-2.5">
                    محتويات المقال
                  </h2>
                  <ul className="flex flex-col gap-2">
                    {fullContent.sections.map((sec, idx) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="inline-flex items-baseline gap-2 font-body text-body-sm text-light-on-surface-variant hover:text-light-secondary transition-colors"
                        >
                          <span className="font-headline text-label-sm text-light-secondary tabular-nums">
                            {idx + 1}.
                          </span>
                          <span>{sec.heading}</span>
                        </a>
                      </li>
                    ))}
                    <li>
                      <a
                        href="#comparison-table"
                        className="inline-flex items-baseline gap-2 font-body text-body-sm text-light-on-surface-variant hover:text-light-secondary transition-colors"
                      >
                        <span className="font-headline text-label-sm text-light-secondary tabular-nums">
                          {fullContent.sections.length + 1}.
                        </span>
                        <span>جدول مقارنة فنية سريع</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="#execution-steps"
                        className="inline-flex items-baseline gap-2 font-body text-body-sm text-light-on-surface-variant hover:text-light-secondary transition-colors"
                      >
                        <span className="font-headline text-label-sm text-light-secondary tabular-nums">
                          {fullContent.sections.length + 2}.
                        </span>
                        <span>{fullContent.stepsTitle}</span>
                      </a>
                    </li>
                  </ul>
                </nav>
              )}

              {/* بطاقة الخدمة المرتبطة بالمقال */}
              <div className="relative overflow-hidden card-gold-frame rounded-lg p-6 flex flex-col gap-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
                />
                <span className="font-label text-label-sm text-light-secondary">
                  {secondaryService ? 'الخدمات المرتبطة بهذا المقال' : 'الخدمة المرتبطة بهذا المقال'}
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  {secondaryService
                    ? `${relatedService.title} و${secondaryService.title}`
                    : relatedService.title}
                </h2>
                <div className="aspect-[16/10] rounded-md overflow-hidden border border-gold-accent/55 bg-obsidian">
                  <ResilientImage
                    src={relatedService.primaryImage.url}
                    alt={relatedService.primaryImage.alt}
                    variant="card"
                    sizes="(max-width: 1023px) 92vw, 380px"
                    width={1600}
                    height={1200}
                    loading="lazy"
                    fallbackTitle={relatedService.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  {relatedService.description}
                </p>
                <div className="flex flex-col gap-2.5 pt-1">
                  <a
                    href={buildServiceRoutePath(relatedService.id)}
                    onClick={(e) => handleLinkService(e, relatedService.id)}
                    className="group inline-flex items-center justify-center gap-2 px-5 py-3 bg-obsidian text-on-obsidian rounded-sm font-label text-label-md hover:bg-gold-bright hover:text-on-gold-bright transition-all"
                  >
                    <span>استعراض قسم {relatedService.title}</span>
                    <ArrowLeft
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                  {secondaryService && (
                    <a
                      href={buildServiceRoutePath(secondaryService.id)}
                      onClick={(e) => handleLinkService(e, secondaryService.id)}
                      className="group inline-flex items-center justify-center gap-2 px-5 py-3 bg-obsidian/90 text-gold-bright border border-gold-accent/60 rounded-sm font-label text-label-md hover:bg-gold-bright hover:text-on-gold-bright transition-all"
                    >
                      <span>استعراض قسم {secondaryService.title}</span>
                      <ArrowLeft
                        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onRequestQuote(
                        relatedService.id,
                        `بخصوص مقال "${article.title}" — أرغب في طلب عرض سعر لقسم: ${relatedService.title}`
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border border-gold-accent/70 bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:border-light-secondary transition-all cursor-pointer"
                  >
                    <span>اطلب عرض سعر للمشروع</span>
                  </button>
                </div>
              </div>

              {/* تواصل مباشر */}
              <div className="card-gold-frame-dark text-on-obsidian rounded-lg p-6 flex flex-col gap-3.5">
                <h2 className="font-headline text-title-lg text-on-obsidian">
                  تواصل مباشر للاستفسار والمعاينة
                </h2>
                <p className="font-body text-body-sm text-obsidian-muted leading-relaxed">
                  لمناقشة مقاسات موقعك أو طلب تقييم فني للخامات المناسبة:
                </p>
                <a
                  id="btn-call-article"
                  data-event="click_call"
                  data-location="article_sidebar"
                  href={CONTACT_INFO.phoneHref}
                  aria-label={`اتصال مباشر على الرقم ${CONTACT_INFO.phoneDisplay}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-obsidian border border-gold-accent/45 text-gold-bright font-mono text-label-md hover:border-gold-bright transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                </a>
                <a
                  id="btn-whatsapp-article"
                  data-event="click_whatsapp"
                  data-location="article_sidebar"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-whatsapp text-on-whatsapp font-label text-label-md hover:bg-whatsapp-hover transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>مراسلة واتساب</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* مقالات ذات صلة */}
      {relatedArticles.length > 0 && (
        <section
          aria-labelledby="related-articles-heading"
          className="section-gold-wash-warm py-section-sm lg:py-section-lg border-t border-gold-accent/25"
        >
          <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gold-accent/25 pb-5">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-secondary">
                  متابعة القراءة
                </span>
                <h2
                  id="related-articles-heading"
                  className="font-headline text-headline-md lg:text-headline-lg text-light-on-surface"
                >
                  مقالات ذات صلة
                </h2>
              </div>

              <a
                href={buildArticlesRoutePath()}
                onClick={handleLinkArticlesHub}
                className="font-label text-label-md text-light-secondary hover:text-light-on-surface underline decoration-gold-accent/55 underline-offset-4 transition-colors"
              >
                عرض جميع المقالات
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 items-stretch">
              {relatedArticles.map((related, idx) => (
                <ShowcaseImageFrame key={related.slug} delayMs={idx * 75} className="h-full">
                  <a
                    href={buildArticleRoutePath(related.slug)}
                    onClick={(e) => handleLinkArticle(e, related.slug)}
                    className="group relative card-gold-frame rounded-lg overflow-hidden flex flex-col flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
                  >
                    <div className="gold-image-rim relative aspect-[16/10] w-full overflow-hidden bg-obsidian border-b-2 border-[#B48936]">
                      <ResilientImage
                        src={related.coverImage.url}
                        alt={related.coverImage.alt}
                        variant="card"
                        sizes="(max-width: 767px) 94vw, 31vw"
                        width={1600}
                        height={1200}
                        loading="lazy"
                        fallbackTitle={related.title}
                        className="w-full h-full object-cover image-smooth-zoom"
                      />
                    </div>
                    <div className="p-5 flex flex-col gap-2.5 flex-1">
                      <span className="font-label text-label-sm text-light-secondary">
                        {related.categoryLabel} · {related.publishedLabel}
                      </span>
                      <h3 className="font-headline text-title-lg text-light-on-surface group-hover:text-light-secondary transition-colors text-pretty">
                        {related.title}
                      </h3>
                      <span className="mt-auto pt-3 border-t border-gold-accent/40 inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface">
                        <span>قراءة المقال</span>
                        <ArrowLeft
                          className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </a>
                </ShowcaseImageFrame>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
