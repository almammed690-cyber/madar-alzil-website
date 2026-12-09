import { ArrowLeft } from 'lucide-react';
import { CONTACT_INFO, HERO_IMAGE, HERO_PILLARS } from '../data/siteData';
import { WhatsAppIcon } from './Icons';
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
    <section
      id="hero"
      className="relative bg-obsidian text-on-obsidian overflow-hidden scroll-mt-20"
    >
      <div className="absolute inset-0">
        <ResilientImage
          src={HERO_IMAGE.url}
          alt={HERO_IMAGE.alt}
          loading="eager"
          fallbackTitle="مدار الظل — مظلات سيارات معمارية"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-obsidian/88 via-obsidian/55 to-obsidian/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-obsidian/20"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md lg:px-page-margin pt-12 pb-16 lg:pt-28 lg:pb-16 min-h-[calc(100svh-64px)] lg:min-h-[calc(100svh-80px)] flex flex-col justify-between gap-12">
        <div className="max-w-2xl flex flex-col gap-6">
          <p className="font-label text-label-md text-gold-bright tracking-wide">
            مدار الظل · المظلات والسواتر والبرجولات
          </p>

          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-obsidian text-balance">
            نصنع الظل.. ونرتقي بجمال المساحات الخارجية
          </h1>

          <p className="font-body text-body-md lg:text-body-lg text-on-obsidian-elevated max-w-xl text-pretty">
            تصميم وتنفيذ مظلات السيارات، السواتر المعمارية، البرجولات، والجلسات الخارجية
            بتشطيبات متقنة وخامات مهيأة للاستخدام الخارجي.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#quote-form"
              onClick={handleQuoteCta}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gold-bright text-on-gold-bright rounded-sm font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change hover:bg-gold-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
            >
              <span>اطلب عرض سعر</span>
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-obsidian/70 backdrop-blur-xs text-on-obsidian border border-on-obsidian/30 rounded-sm font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change hover:border-gold-bright hover:text-gold-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
            >
              <WhatsAppIcon className="w-4 h-4 text-gold-bright shrink-0" />
              <span>تواصل عبر واتساب</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 pt-8 border-t border-on-obsidian/15">
          {HERO_PILLARS.map((pillar, index) => (
            <a
              key={pillar.label}
              href={pillar.targetHref}
              className={`group flex flex-col gap-1.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright rounded-sm ${
                index > 0 ? 'md:border-r md:border-on-obsidian/15 md:pr-8' : ''
              } ${index < HERO_PILLARS.length - 1 ? 'md:pl-8' : ''}`}
            >
              <span className="font-headline text-title-lg text-on-obsidian group-hover:text-gold-bright transition-colors">
                {pillar.label}
              </span>
              <span className="font-body text-body-sm text-obsidian-muted group-hover:text-on-obsidian-elevated transition-colors">
                {pillar.sublabel}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
