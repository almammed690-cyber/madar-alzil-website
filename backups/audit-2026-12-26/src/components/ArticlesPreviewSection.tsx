import { ArrowLeft, BookOpen } from 'lucide-react';
import { ARTICLES_META } from '../data/articlesMeta';
import { buildArticleRoutePath, buildArticlesRoutePath } from '../utils/quoteUtils';
import { ResilientImage } from './ResilientImage';
import { ShowcaseImageFrame } from './ShowcaseImageFrame';

interface ArticlesPreviewSectionProps {
  onOpenArticlesHub: () => void;
  onOpenArticle: (slug: string) => void;
}

export function ArticlesPreviewSection({
  onOpenArticlesHub,
  onOpenArticle,
}: ArticlesPreviewSectionProps) {
  const featuredArticles = ARTICLES_META.filter((item) => item.featuredOnHome).slice(0, 3);

  const handleHubClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onOpenArticlesHub();
  };

  const handleArticleClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onOpenArticle(slug);
  };

  return (
    <section
      id="articles"
      aria-labelledby="home-articles-heading"
      className="relative bg-[#0D0F12] text-on-obsidian py-section-sm lg:py-section-lg border-t border-gold-accent/25 scroll-mt-20 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-gold-bright/50 to-transparent"
      />
      <div className="relative z-10 max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-10 lg:gap-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-gold-accent/20 pb-7">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="inline-flex items-center gap-2.5 font-label text-label-md text-gold-bright">
              <span
                aria-hidden="true"
                className="w-6 h-[1.5px] bg-gradient-to-l from-gold-bright to-gold-accent/20"
              />
              <span>المقالات والنصائح</span>
            </span>
            <h2
              id="home-articles-heading"
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-obsidian text-balance"
            >
              أدلة اختيار وتنفيذ المظلات والسواتر والبرجولات
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="font-body text-body-md text-on-obsidian-elevated/85 max-w-md text-pretty">
              مقالات معرفية تساعدك على مقارنة الخامات وفهم مراحل التنفيذ ومعايير التسعير قبل بدء المشروع.
            </p>
            <a
              href={buildArticlesRoutePath()}
              onClick={handleHubClick}
              className="group inline-flex items-center justify-center gap-2 px-5 py-3 bg-gold-bright text-on-gold-bright rounded-sm font-label text-label-md whitespace-nowrap shrink-0 transition-all duration-state-change hover:bg-gold-accent active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>جميع المقالات ({ARTICLES_META.length})</span>
              <ArrowLeft
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {featuredArticles.map((article, index) => (
            <ShowcaseImageFrame
              key={article.slug}
              delayMs={index * 75}
              className="h-full"
            >
              <a
                href={buildArticleRoutePath(article.slug)}
                onClick={(e) => handleArticleClick(e, article.slug)}
                aria-label={`قراءة مقال: ${article.title}`}
                className="group relative card-gold-frame-dark rounded-lg overflow-hidden flex flex-col flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold-bright"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-gradient-to-l from-gold-accent/60 via-gold-bright to-gold-accent/60"
                />
                <div className="gold-image-rim relative aspect-[16/10] w-full overflow-hidden bg-obsidian border-b border-gold-accent/30">
                  <ResilientImage
                    src={article.coverImage.url}
                    alt={article.coverImage.alt}
                    variant="card"
                    sizes="(max-width: 767px) 94vw, 31vw"
                    width={1600}
                    height={1200}
                    loading="lazy"
                    fallbackTitle={article.title}
                    className="w-full h-full object-cover image-smooth-zoom"
                  />
                </div>

                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex flex-wrap items-center gap-2 font-label text-label-sm text-gold-bright">
                    <span>{article.categoryLabel}</span>
                    <span aria-hidden="true" className="text-gold-accent/55">
                      ·
                    </span>
                    <span className="text-obsidian-muted">{article.publishedLabel}</span>
                  </div>

                  <h3 className="font-headline text-title-lg text-on-obsidian group-hover:text-gold-bright transition-colors text-pretty leading-snug">
                    {article.title}
                  </h3>

                  <p className="font-body text-body-sm text-on-obsidian-elevated/85 leading-relaxed line-clamp-3 text-pretty">
                    {article.excerpt}
                  </p>

                  <div className="mt-auto pt-4 border-t border-gold-accent/20 flex items-center justify-between gap-3">
                    <span className="font-label text-label-sm text-obsidian-muted">
                      {article.readingMinutes} دقائق للقراءة
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-label text-label-md text-gold-bright whitespace-nowrap">
                      <span>قراءة المقال</span>
                      <ArrowLeft
                        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </a>
            </ShowcaseImageFrame>
          ))}
        </div>
      </div>
    </section>
  );
}
