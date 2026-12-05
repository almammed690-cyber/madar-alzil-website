import { HERO_IMAGE, TRUST_STATS } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onQuoteClick: () => void;
}

export function HeroSection({ onQuoteClick }: HeroSectionProps) {
  const handleQuoteCta = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onQuoteClick();
  };

  return (
    <section id="hero" className="relative bg-obsidian text-on-obsidian overflow-hidden scroll-mt-20">
      <div className="absolute inset-0">
        <ResilientImage
          src={HERO_IMAGE.url}
          alt={HERO_IMAGE.alt}
          fallbackTitle="مدار الظل — مظلات سيارات معمارية"
          className="w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/65 to-obsidian/35" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-section-sm lg:py-section-lg min-h-[640px] lg:min-h-[760px] flex flex-col justify-between gap-gutter-xl">
        <div className="max-w-3xl pt-8 lg:pt-16 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm self-start text-gold-bright">
            <span className="material-symbols-outlined text-title-lg text-gold-bright" aria-hidden="true">
              architecture
            </span>
            <span className="font-label text-label-lg text-gold-bright">
              نصنع الظل.. ونرتقي بالجمال
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-obsidian text-balance">
            حلول عصرية للمظلات والسواتر
          </h1>

          <p className="font-body text-body-md lg:text-body-lg text-on-obsidian max-w-prose text-pretty">
            نصمم وننفذ مظلات السيارات، السواتر المعمارية، البرجولات الفاخرة، والجلسات الخارجية
            بأعلى معايير الجودة الهندسية وخامات مقاومة لمختلف الظروف المناخية.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-2">
            <a
              href="#quote-form"
              onClick={handleQuoteCta}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-gold-bright text-on-gold-bright border border-gold-bright rounded font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-gold-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
            >
              <span>اطلب عرض سعر</span>
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-obsidian/85 text-gold-bright border border-gold-bright rounded font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-obsidian-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                call
              </span>
              <span>تواصل معنا</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-lg border-t border-gold-accent/35">
          {TRUST_STATS.map((stat) => (
            <div key={stat.label} className="flex items-center gap-gutter-md">
              <span
                className={`font-headline text-headline-md text-gold-bright shrink-0 ${
                  stat.tabular ? 'tabular-nums' : ''
                }`}
              >
                {stat.value}
              </span>
              <span className="font-body text-body-md text-on-obsidian">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
