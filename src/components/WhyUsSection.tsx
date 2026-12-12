import { Clock, FileCheck2, Headphones, Ruler, ShieldCheck } from 'lucide-react';
import { m } from 'motion/react';
import {
  COMPANY_FEATURES,
  COMPANY_OVERVIEW,
  COMPANY_STATS,
  type FeatureIconId,
} from '../data/siteData';
import { getConfirmedStats } from '../utils/quoteUtils';

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

function FeatureIcon({ icon }: { icon: FeatureIconId }) {
  const cls = 'w-5 h-5 text-gold-bright shrink-0';
  switch (icon) {
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'ruler':
      return <Ruler className={cls} aria-hidden="true" />;
    case 'clock':
      return <Clock className={cls} aria-hidden="true" />;
    case 'file-check':
      return <FileCheck2 className={cls} aria-hidden="true" />;
    case 'headphones':
      return <Headphones className={cls} aria-hidden="true" />;
  }
}

export function WhyUsSection() {
  const confirmedStats = getConfirmedStats(COMPANY_STATS);

  return (
    <section
      id="why-us"
      className="relative bg-[#090B0D] text-on-obsidian py-section-sm lg:py-section-lg scroll-mt-20 overflow-hidden"
    >
      {/* لمسة إضاءة ذهبية هادئة في عمق القسم الأسود */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-gold-bright/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[340px] rounded-full bg-gold-accent/[0.06] blur-3xl"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-gold-accent/20 pb-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="inline-flex items-center gap-2.5 font-label text-label-md text-gold-bright">
              <span
                aria-hidden="true"
                className="w-6 h-[1.5px] bg-gradient-to-l from-gold-bright to-gold-accent/20"
              />
              <span>{COMPANY_OVERVIEW.eyebrow}</span>
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-obsidian text-balance">
              {COMPANY_OVERVIEW.heading}
            </h2>
          </div>
          <p className="font-body text-body-md text-on-obsidian-elevated/90 max-w-md text-pretty">
            {COMPANY_OVERVIEW.summary}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {COMPANY_FEATURES.map((feature, index) => {
            const isFullWidth =
              index === COMPANY_FEATURES.length - 1 && COMPANY_FEATURES.length % 2 === 1;
            return (
              <m.div
                key={feature.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.62,
                  delay: (index % 2) * 0.08,
                  ease: REVEAL_EASE,
                }}
                className={`group relative card-gold-frame-dark rounded-lg p-7 lg:p-8 flex flex-col gap-4 hover:-translate-y-1.5 overflow-hidden ${
                  isFullWidth
                    ? 'md:col-span-2 md:flex-row md:items-center md:justify-between md:gap-8'
                    : ''
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent/60 via-gold-bright to-gold-accent/60 opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div
                  className={`flex items-center justify-between gap-4 ${
                    isFullWidth ? 'md:shrink-0 md:gap-5' : ''
                  }`}
                >
                  <span className="w-12 h-12 rounded-md bg-obsidian border-2 border-gold-accent/70 group-hover:border-gold-bright flex items-center justify-center shadow-[0_6px_14px_-4px_rgba(0,0,0,0.7)] transition-colors duration-300">
                    <FeatureIcon icon={feature.icon} />
                  </span>
                  <span className="font-headline text-label-md text-gold-accent/80 tabular-nums">
                    {feature.number}
                  </span>
                </div>

                <div className={`flex flex-col gap-2 ${isFullWidth ? 'md:flex-1' : ''}`}>
                  <h3 className="font-headline text-headline-sm text-on-obsidian group-hover:text-gold-bright transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="font-body text-body-md text-on-obsidian-elevated/85 text-pretty">
                    {feature.description}
                  </p>
                </div>
              </m.div>
            );
          })}
        </div>

        {confirmedStats.length > 0 && (
          <div
            role="region"
            aria-label="إحصائيات وإنجازات الشركة"
            className="grid grid-cols-1 sm:grid-cols-3 gap-7 pt-8 border-t border-gold-accent/25"
          >
            {confirmedStats.map((stat) => (
              <div
                key={stat.id}
                className="card-gold-frame-dark rounded-lg px-7 py-7 text-center flex flex-col gap-1.5"
              >
                <span
                  dir="ltr"
                  className="font-display text-display-md text-gold-bright tabular-nums"
                >
                  {stat.value}
                </span>
                <span className="font-label text-label-md text-on-obsidian-elevated">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
