import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowLeft, Phone } from 'lucide-react';
import {
  BRAND_INFO,
  CONTACT_INFO,
  HERO_HIGHLIGHTS,
  HERO_IMAGE,
  type ServiceId,
} from '../data/siteData';
import {
  buildGeneralWhatsAppUrl,
  buildServiceRoutePath,
  getAdjacentIndex,
} from '../utils/quoteUtils';
import { HOME_H1_TEXT } from '../utils/prerenderHtml';
import { WhatsAppIcon } from './Icons';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onQuoteClick: () => void;
  onOpenServicePage: (serviceId: ServiceId) => void;
}

interface HeroSlide {
  id: string;
  label: string;
  url: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-car-shade',
    label: 'مظلات السيارات',
    url: '/images/enhanced/riyadh-car-shade-cantilever-night.jpg',
    alt: 'مظلة سيارات كابولي مقوسة بإضاءة ليلية وزخرفة قص ليزر',
  },
  {
    id: 'hero-majlis',
    label: 'برجولات وجلسات',
    url: HERO_IMAGE.url,
    alt: HERO_IMAGE.alt,
  },
  {
    id: 'hero-outdoor',
    label: 'المظلات الخارجية',
    url: '/images/enhanced/riyadh-outdoor-gold-canopy-shade.jpg',
    alt: 'مظلة واجهة خارجية بهيكل معدني ذهبي وإضاءة خطية مدمجة',
  },
  {
    id: 'hero-screens',
    label: 'أعمال السواتر',
    url: '/images/enhanced/riyadh-black-louver-privacy-screen.jpg',
    alt: 'ساتر شرائح حديد أفقية بلون أسود مطفي مثبت أعلى السور',
  },
];

const HIGHLIGHT_SERVICE_MAP: Record<string, ServiceId> = {
  '#service-car-shades': 'car-shades',
  '#service-fences': 'fences',
  '#service-pergolas': 'pergolas',
  '#service-misc': 'misc',
};

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ onQuoteClick, onOpenServicePage }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });

  const parallaxY = useTransform(smoothProgress, [0, 1], [0, 72]);
  const parallaxScale = useTransform(smoothProgress, [0, 1], [1.03, 1.1]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => getAdjacentIndex(prev, HERO_SLIDES.length, 'next'));
    }, 6500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const activeSlide = HERO_SLIDES[activeSlideIndex] ?? HERO_SLIDES[0];

  const handleQuoteCta = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onQuoteClick();
  };

  const handleHighlightClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    serviceId?: ServiceId
  ) => {
    if (!serviceId) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onOpenServicePage(serviceId);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative bg-obsidian text-on-obsidian overflow-hidden scroll-mt-20"
    >
      {/* خلفية صور أعمال الشركة بعمق بصري وحركة ناعمة */}
      <div className="absolute inset-0 overflow-hidden">
        <m.div
          data-testid="hero-parallax-layer"
          className="w-full h-full will-change-transform"
          style={
            prefersReducedMotion
              ? undefined
              : {
                  y: parallaxY,
                  scale: parallaxScale,
                }
          }
        >
          <AnimatePresence mode="sync" initial={false}>
            <m.div
              key={activeSlide.id}
              initial={{ opacity: 0, scale: 1.045 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: HERO_EASE }}
              className="absolute inset-0 w-full h-full"
            >
              <ResilientImage
                src={activeSlide.url}
                alt={activeSlide.alt}
                variant="hero"
                width={1600}
                height={1200}
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                fallbackTitle={BRAND_INFO.fullName}
                className="w-full h-full object-cover object-center"
              />
            </m.div>
          </AnimatePresence>
        </m.div>

        {/* تظليل خفيف ومتوازن يبرز تفاصيل الصور ويتيح ظهور تأثير الزجاج الشفاف بوضوح */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-obsidian/45 via-obsidian/22 to-obsidian/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-obsidian/82 via-obsidian/15 to-obsidian/35"
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 pt-10 pb-8 lg:pt-16 lg:pb-10 min-h-[calc(100svh-64px)] lg:min-h-[calc(100svh-80px)] flex flex-col justify-between gap-8 lg:gap-10">
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          {/* الطبقة الزجاجية الشفافة الراقية خلف النص الرئيسي */}
          <div
            data-testid="hero-glass-card"
            className="lg:col-span-8 xl:col-span-7 glass-panel rounded-lg p-6 sm:p-8 lg:p-10 xl:p-12 flex flex-col gap-5 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-l from-gold-accent/40 via-gold-bright to-gold-accent/40"
            />

            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="w-7 h-[1.5px] bg-gradient-to-l from-gold-bright to-gold-accent/20"
              />
              <p className="font-label text-label-md text-gold-bright tracking-wide">
                {BRAND_INFO.contractingTitle}
              </p>
            </div>

            <h1 className="font-display text-[26px] leading-[1.35] sm:text-[32px] lg:text-[40px] lg:leading-[1.28] font-extrabold text-on-obsidian text-balance drop-shadow-xs">
              {HOME_H1_TEXT}
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-on-obsidian/92 text-pretty">
              نقدم حلولًا متكاملة في تنفيذ المظلات والسواتر والمشاريع الإنشائية، إلى جانب
              أعمال المقاولات والهناجر وتجهيز محطات الوقود، مع الاهتمام بالتفاصيل ودقة
              التنفيذ بما يتناسب مع طبيعة كل مشروع.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                id="btn-quote-hero"
                data-event="click_quote_cta"
                data-location="hero"
                href="#quote-form"
                onClick={handleQuoteCta}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-gold-bright text-on-gold-bright rounded-sm font-label text-label-lg whitespace-nowrap shrink-0 transition-all duration-state-change hover:bg-gold-accent hover:shadow-[0_12px_26px_-10px_rgba(221,187,116,0.55)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
              >
                <span>اطلب عرض سعر</span>
                <ArrowLeft
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                id="btn-whatsapp-hero"
                data-event="click_whatsapp"
                data-location="hero"
                href={buildGeneralWhatsAppUrl(CONTACT_INFO.phoneDisplay)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-whatsapp text-on-whatsapp rounded-sm font-label text-label-lg whitespace-nowrap shrink-0 transition-all duration-state-change hover:bg-whatsapp-hover active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>تواصل معنا</span>
              </a>

              <a
                id="btn-call-hero"
                data-event="click_call"
                data-location="hero"
                href={CONTACT_INFO.phoneHref}
                aria-label={`اتصال مباشر على الرقم ${CONTACT_INFO.phoneDisplay}`}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-obsidian/55 backdrop-blur-sm text-on-obsidian border border-gold-accent/45 rounded-sm font-mono text-label-md whitespace-nowrap shrink-0 transition-all duration-state-change hover:border-gold-bright hover:text-gold-bright active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright"
              >
                <Phone className="w-4 h-4 text-gold-bright shrink-0" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">
                  {CONTACT_INFO.phoneDisplay}
                </span>
              </a>
            </div>
          </div>

          {/* شريط مصغّر زجاجي للتنقل الهادئ بين صور أعمال الشركة في خلفية الواجهة */}
          <div className="lg:col-span-4 xl:col-span-5 flex lg:justify-end">
            <div
              role="group"
              aria-label="استعراض صور من أعمالنا في الواجهة الرئيسية"
              className="glass-dock rounded-lg p-2.5 flex items-center gap-2.5 max-w-full overflow-x-auto no-scrollbar"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIndex(idx)}
                    aria-label={`عرض خلفية ${slide.label}`}
                    aria-pressed={isActive}
                    className={`group relative shrink-0 w-20 h-14 sm:w-24 sm:h-16 rounded-md overflow-hidden border-2 transition-all duration-300 cursor-pointer active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright ${
                      isActive
                        ? 'border-gold-bright ring-1 ring-gold-bright/65 shadow-[0_6px_16px_-4px_rgba(0,0,0,0.75)] opacity-100'
                        : 'border-gold-accent/45 opacity-80 hover:opacity-100 hover:border-gold-bright'
                    }`}
                  >
                    <ResilientImage
                      src={slide.url}
                      alt={slide.label}
                      variant="thumb"
                      width={96}
                      height={64}
                      loading="lazy"
                      fetchPriority="low"
                      fallbackTitle={slide.label}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/90 via-obsidian/45 to-transparent px-1.5 py-1 text-[10px] font-label text-on-obsidian truncate text-center"
                    >
                      {slide.label}
                    </span>
                    {isActive && !prefersReducedMotion && (
                      <m.span
                        key={`progress-${slide.id}-${activeSlideIndex}`}
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 6.5, ease: 'linear' }}
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-right bg-gold-bright"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="glass-dock rounded-lg px-5 py-4 lg:px-8 lg:py-5 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0">
          {HERO_HIGHLIGHTS.map((item, index) => {
            const targetServiceId = HIGHLIGHT_SERVICE_MAP[item.targetHref];
            return (
              <a
                key={item.label}
                href={targetServiceId ? buildServiceRoutePath(targetServiceId) : item.targetHref}
                onClick={(e) => handleHighlightClick(e, targetServiceId)}
                className={`group flex flex-col gap-1 py-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright rounded-sm ${
                  index > 0
                    ? 'border-t border-gold-accent/35 pt-3.5 md:border-t-0 md:pt-1 md:border-r md:border-gold-accent/35 md:pr-8'
                    : ''
                } ${index < HERO_HIGHLIGHTS.length - 1 ? 'md:pl-8' : ''}`}
              >
                <span className="inline-flex items-center justify-between gap-2 font-headline text-title-lg text-on-obsidian group-hover:text-gold-bright transition-colors">
                  <span>{item.label}</span>
                  <ArrowLeft
                    className="w-3.5 h-3.5 text-gold-bright/70 opacity-70 group-hover:opacity-100 group-hover:-translate-x-1 transition-all duration-200 shrink-0"
                    aria-hidden="true"
                  />
                </span>
                <span className="font-body text-body-sm text-on-obsidian-elevated/85 group-hover:text-on-obsidian transition-colors">
                  {item.sublabel}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
