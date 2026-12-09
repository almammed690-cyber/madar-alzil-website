import { ArrowLeft, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECT_GUIDE_CARDS, SERVICES, type ServiceId } from '../data/siteData';
import { buildServiceRoutePath } from '../utils/quoteUtils';

interface ProjectGuideSectionProps {
  onQuoteClick: () => void;
  onOpenServicePage: (serviceId: ServiceId) => void;
}

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectGuideSection({
  onQuoteClick,
  onOpenServicePage,
}: ProjectGuideSectionProps) {
  const handleQuoteCta = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onQuoteClick();
  };

  const handleServiceLink = (e: React.MouseEvent<HTMLAnchorElement>, serviceId: ServiceId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onOpenServicePage(serviceId);
  };

  return (
    <section
      id="guide"
      className="section-gold-wash-light py-section-sm lg:py-section-lg scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-10 lg:gap-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-gold-accent/25 pb-7">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="inline-flex items-center gap-2.5 font-label text-label-md text-light-secondary">
              <span
                aria-hidden="true"
                className="w-6 h-[1.5px] bg-gradient-to-l from-gold-accent to-gold-accent/20"
              />
              <span>دليل العميل</span>
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              دليل تركيب المظلات والسواتر والبرجولات قبل البدء
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            نظرة مختصرة على الخامات المتاحة ومراحل التنفيذ لدى وارف للمظلات والسواتر
            وكيفية تجهيز طلب عرض السعر لموقعك في الرياض.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {PROJECT_GUIDE_CARDS.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.62,
                delay: index * 0.08,
                ease: REVEAL_EASE,
              }}
              className="relative overflow-hidden card-gold-frame rounded-lg p-7 lg:p-8 flex flex-col gap-4 hover:-translate-y-1.5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
              />
              <div className="flex items-center gap-2.5 font-label text-label-md text-light-secondary">
                <span className="tabular-nums">{card.order}</span>
                <span aria-hidden="true" className="w-8 h-[1.5px] bg-gradient-to-l from-gold-accent to-transparent" />
              </div>

              <h3 className="font-headline text-headline-sm text-light-on-surface">
                {card.title}
              </h3>

              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                {card.summary}
              </p>

              <ul className="flex flex-col gap-3 pt-3 border-t border-gold-accent/50 mt-auto">
                {card.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 font-body text-body-sm text-light-on-surface"
                  >
                    <Check
                      className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.56, ease: REVEAL_EASE }}
          className="relative overflow-hidden flex flex-col gap-4 p-6 lg:px-9 lg:py-7 rounded-lg card-gold-frame"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
          />
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              جاهز لبدء مشروعك أو ترغب في استشارة حول الخيار الأنسب لموقعك في الرياض؟
            </p>
            <a
              href="/#quote-form"
              onClick={handleQuoteCta}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-obsidian text-on-obsidian rounded-md font-label text-label-md whitespace-nowrap shrink-0 transition-all duration-state-change hover:bg-gold-bright hover:text-on-gold-bright active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
            >
              <span>اطلب عرض سعر الآن</span>
              <ArrowLeft
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
          <nav
            aria-label="روابط سريعة لأقسام الخدمات"
            className="pt-3.5 border-t border-gold-accent/35 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-body text-body-sm text-light-on-surface-variant"
          >
            <span className="font-label text-light-on-surface">تصفح أقسامنا:</span>
            {SERVICES.map((service, idx) => (
              <span key={service.id} className="inline-flex items-center gap-3">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-gold-accent/65">
                    ·
                  </span>
                )}
                <a
                  href={buildServiceRoutePath(service.id)}
                  onClick={(e) => handleServiceLink(e, service.id)}
                  className="text-light-secondary hover:text-light-on-surface underline decoration-gold-accent/45 underline-offset-4 hover:decoration-light-secondary transition-colors"
                >
                  {service.title}
                </a>
              </span>
            ))}
          </nav>
        </motion.div>
      </div>
    </section>
  );
}
