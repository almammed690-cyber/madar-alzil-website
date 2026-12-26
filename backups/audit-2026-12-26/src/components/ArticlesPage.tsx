import { useState } from 'react';
import { ArrowLeft, ArrowRight, Phone } from 'lucide-react';
import {
  ARTICLE_CATEGORIES,
  ARTICLES_META,
  filterArticlesByCategory,
  type ArticleCategoryId,
} from '../data/articlesMeta';
import { CONTACT_INFO, SERVICES, type ServiceId } from '../data/siteData';
import {
  buildArticleRoutePath,
  buildGeneralWhatsAppUrl,
  buildServiceRoutePath,
} from '../utils/quoteUtils';
import { WhatsAppIcon } from './Icons';
import { ResilientImage } from './ResilientImage';
import { ShowcaseImageFrame } from './ShowcaseImageFrame';

interface ArticlesPageProps {
  onBackHome: () => void;
  onSelectArticle: (slug: string) => void;
  onSelectService: (serviceId: ServiceId) => void;
  onRequestQuote: () => void;
}

export function ArticlesPage({
  onBackHome,
  onSelectArticle,
  onSelectService,
  onRequestQuote,
}: ArticlesPageProps) {
  const [activeCategory, setActiveCategory] = useState<ArticleCategoryId>('all');
  const filteredArticles = filterArticlesByCategory(ARTICLES_META, activeCategory);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const delta = e.key === 'ArrowLeft' ? 1 : -1;
    const nextIndex = (currentIndex + delta + ARTICLE_CATEGORIES.length) % ARTICLE_CATEGORIES.length;
    const nextId = ARTICLE_CATEGORIES[nextIndex].id;
    setActiveCategory(nextId);
    document.getElementById(`article-tab-${nextId}`)?.focus();
  };

  const handleArticleClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onSelectArticle(slug);
  };

  const handleServiceClick = (e: React.MouseEvent<HTMLAnchorElement>, serviceId: ServiceId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onSelectService(serviceId);
  };

  return (
    <div className="flex flex-col">
      {/* واجهة قسم المقالات والنصائح */}
      <section className="relative bg-obsidian text-on-obsidian border-b border-gold-accent/25 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[300px] rounded-full bg-gold-accent/[0.06] blur-3xl"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-8 lg:py-14 flex flex-col gap-7">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-on-obsidian/12 pb-5">
            <nav aria-label="مسار الصفحة" className="flex items-center gap-2 font-body text-body-sm text-obsidian-muted">
              <a
                href="/"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onBackHome();
                }}
                className="hover:text-gold-bright transition-colors cursor-pointer"
              >
                الرئيسية
              </a>
              <span aria-hidden="true" className="text-on-obsidian/35">
                /
              </span>
              <span className="text-on-obsidian">المقالات والنصائح</span>
            </nav>

            <button
              type="button"
              onClick={onBackHome}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-gold-accent/40 bg-obsidian-elevated text-on-obsidian font-label text-label-sm whitespace-nowrap hover:border-gold-bright hover:text-gold-bright active:scale-[0.98] transition-all cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright"
            >
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
              <span>العودة إلى الرئيسية</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <div className="inline-flex items-center gap-2.5 font-label text-label-md text-gold-bright">
                <span
                  aria-hidden="true"
                  className="w-6 h-[1.5px] bg-gradient-to-l from-gold-bright to-gold-accent/20"
                />
                <span>مركز المعرفة والإرشادات الفنية</span>
              </div>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-obsidian text-balance">
                المقالات والنصائح
              </h1>
              <p className="font-body text-body-md lg:text-body-lg text-on-obsidian-elevated leading-relaxed text-pretty max-w-3xl">
                شروحات واضحة ومقارنات عملية حول أنواع مظلات السيارات، السواتر، البرجولات،
                والخامات الإنشائية ومراحل التنفيذ لمساعدتك على اتخاذ القرار الأنسب لمشروعك في الرياض.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={onRequestQuote}
                className="group inline-flex items-center justify-center gap-2 px-5 py-3 bg-gold-bright text-on-gold-bright rounded-sm font-label text-label-md whitespace-nowrap transition-all duration-state-change hover:bg-gold-accent active:scale-[0.98] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright"
              >
                <span>اطلب عرض سعر</span>
                <ArrowLeft
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <a
                id="btn-whatsapp-articles-hero"
                data-event="click_whatsapp"
                data-location="articles_hero"
                href={buildGeneralWhatsAppUrl(CONTACT_INFO.phoneDisplay)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-whatsapp text-on-whatsapp rounded-sm font-label text-label-md whitespace-nowrap transition-all duration-state-change hover:bg-whatsapp-hover active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-whatsapp"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>استشارة عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* التصنيفات وقائمة المقالات */}
      <section className="section-gold-wash-light py-section-sm lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-9">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="تصنيفات المقالات"
              className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 p-1.5 bg-[#FFFDF8] rounded-lg border-2 border-[#B48936] self-start max-w-full overflow-x-auto no-scrollbar shadow-[inset_0_1px_0_rgba(255,255,252,0.98),0_10px_24px_-8px_rgba(14,16,18,0.20)]"
            >
              {ARTICLE_CATEGORIES.map((category, index) => {
                const isSelected = activeCategory === category.id;
                const count = filterArticlesByCategory(ARTICLES_META, category.id).length;
                return (
                  <button
                    key={category.id}
                    id={`article-tab-${category.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="articles-grid-panel"
                    onClick={() => setActiveCategory(category.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-md font-label text-label-md whitespace-nowrap shrink-0 transition-all duration-state-change active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary cursor-pointer ${
                      isSelected
                        ? 'bg-obsidian text-on-obsidian shadow-xs'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    <span>{category.label}</span>
                    <span
                      className={`font-mono text-[12px] tabular-nums ${
                        isSelected ? 'text-gold-bright' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant">
              عرض {filteredArticles.length} مقالًا في هذا التصنيف
            </p>
          </div>

          <div
            id="articles-grid-panel"
            role="tabpanel"
            aria-labelledby={`article-tab-${activeCategory}`}
            className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8 items-stretch"
          >
            {filteredArticles.map((article, index) => {
              const linkedService = SERVICES.find((s) => s.id === article.serviceId);
              return (
                <ShowcaseImageFrame
                  key={article.slug}
                  delayMs={(index % 2) * 75}
                  immediate={index < 2}
                  className="h-full"
                >
                  <div className="group relative card-gold-frame rounded-lg overflow-hidden flex flex-col flex-1">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
                    />
                    <a
                      href={buildArticleRoutePath(article.slug)}
                      onClick={(e) => handleArticleClick(e, article.slug)}
                      className="gold-image-rim relative block aspect-[16/10] w-full overflow-hidden bg-obsidian border-b-2 border-[#B48936]"
                    >
                      <ResilientImage
                        src={article.coverImage.url}
                        alt={article.coverImage.alt}
                        variant="card"
                        sizes="(max-width: 767px) 94vw, (max-width: 1279px) 48vw, 680px"
                        width={1600}
                        height={1200}
                        loading={index < 2 ? 'eager' : 'lazy'}
                        fetchPriority={index === 0 ? 'high' : undefined}
                        fallbackTitle={article.title}
                        className="w-full h-full object-cover image-smooth-zoom"
                      />
                    </a>

                    <div className="p-6 sm:p-7 flex flex-col gap-3 flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-label text-label-sm">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-sm bg-obsidian text-gold-bright">
                          {article.categoryLabel}
                        </span>
                        <time
                          dateTime={article.publishedAt}
                          className="text-light-on-surface-variant"
                        >
                          النشر: {article.publishedLabel}
                        </time>
                        <span aria-hidden="true" className="text-gold-accent/65">
                          ·
                        </span>
                        <time
                          dateTime={article.updatedAt}
                          className="text-light-secondary"
                        >
                          آخر تحديث: {article.updatedLabel}
                        </time>
                      </div>

                      <h2 className="font-headline text-headline-sm text-light-on-surface text-pretty leading-snug">
                        <a
                          href={buildArticleRoutePath(article.slug)}
                          onClick={(e) => handleArticleClick(e, article.slug)}
                          className="hover:text-light-secondary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary rounded-sm"
                        >
                          {article.title}
                        </a>
                      </h2>

                      <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                        {article.excerpt}
                      </p>

                      {linkedService && (
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          الخدمة المرتبطة:{' '}
                          <a
                            href={buildServiceRoutePath(linkedService.id)}
                            onClick={(e) => handleServiceClick(e, linkedService.id)}
                            className="font-label text-light-secondary underline decoration-gold-accent/55 underline-offset-4 hover:text-light-on-surface transition-colors"
                          >
                            {linkedService.title}
                          </a>
                          {article.secondaryServiceId && (() => {
                            const secondaryService = SERVICES.find(
                              (s) => s.id === article.secondaryServiceId
                            );
                            if (!secondaryService) return null;
                            return (
                              <>
                                {' '}
                                و{' '}
                                <a
                                  href={buildServiceRoutePath(secondaryService.id)}
                                  onClick={(e) => handleServiceClick(e, secondaryService.id)}
                                  className="font-label text-light-secondary underline decoration-gold-accent/55 underline-offset-4 hover:text-light-on-surface transition-colors"
                                >
                                  {secondaryService.title}
                                </a>
                              </>
                            );
                          })()}
                        </p>
                      )}

                      <div className="mt-auto pt-4 border-t border-gold-accent/50 flex items-center justify-between gap-3">
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          {article.readingMinutes} دقائق للقراءة
                        </span>

                        <a
                          href={buildArticleRoutePath(article.slug)}
                          onClick={(e) => handleArticleClick(e, article.slug)}
                          className="group/btn inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-obsidian text-on-obsidian rounded-md font-label text-label-md whitespace-nowrap transition-all duration-state-change hover:bg-gold-bright hover:text-on-gold-bright active:scale-[0.98]"
                        >
                          <span>قراءة المقال</span>
                          <ArrowLeft
                            className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:-translate-x-1"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                </ShowcaseImageFrame>
              );
            })}
          </div>
        </div>
      </section>

      {/* شريط تواصل ختامي */}
      <section className="section-gold-wash-warm py-section-sm border-t border-gold-accent/25">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10">
          <div className="relative overflow-hidden card-gold-frame-dark text-on-obsidian rounded-lg p-7 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent/60 via-gold-bright to-gold-accent/60"
            />
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-headline-md text-on-obsidian text-balance">
                هل لديك استفسار حول خامة معينة أو ترغب في معاينة موقعك؟
              </h2>
              <p className="font-body text-body-sm text-obsidian-muted leading-relaxed">
                تواصل معنا مباشرة لمناقشة المقاسات والمتطلبات الفنية أو لإعداد عرض سعر واضح لمشروعك.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                id="btn-call-articles"
                data-event="click_call"
                data-location="articles_cta"
                href={CONTACT_INFO.phoneHref}
                aria-label={`اتصال مباشر على الرقم ${CONTACT_INFO.phoneDisplay}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-obsidian border border-gold-accent/45 text-on-obsidian rounded-sm font-mono text-label-md whitespace-nowrap hover:border-gold-bright hover:text-gold-bright transition-all"
              >
                <Phone className="w-4 h-4 text-gold-bright shrink-0" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">
                  {CONTACT_INFO.phoneDisplay}
                </span>
              </a>
              <a
                id="btn-whatsapp-articles-cta"
                data-event="click_whatsapp"
                data-location="articles_cta"
                href={buildGeneralWhatsAppUrl(CONTACT_INFO.phoneDisplay)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-whatsapp text-on-whatsapp rounded-sm font-label text-label-md whitespace-nowrap hover:bg-whatsapp-hover transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>تواصل معنا</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
