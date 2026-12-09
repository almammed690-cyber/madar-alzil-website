import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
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
import { buildServiceRoutePath, getAdjacentIndex } from '../utils/quoteUtils';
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
    alt: 'تركيب مظلة سيارات كابولي مقوسة مضاءة ليلاً بزخرفة قص ليزر بالرياض من أعمال وارف للمظلات والسواتر',
  },
  {
    id: 'hero-majlis',
    label: 'البرجولات والجلسات',
    url: HERO_IMAGE.url,
    alt: HERO_IMAGE.alt,
  },
  {
    id: 'hero-outdoor',
    label: 'المظلات الخارجية',
    url: '/images/enhanced/riyadh-outdoor-gold-canopy-shade.jpg',
    alt: 'مظلة خارجية واسعة بهيكل معدني ذهبي وإضاءة خطية مدمجة ضمن أعمال مظلات الرياض من وارف للمظلات والسواتر',
  },
  {
    id: 'hero-screens',
    label: 'السواتر',
    url: '/images/enhanced/riyadh-black-louver-privacy-screen.jpg',
    alt: 'تركيب ساتر شرائح حديد أفقية أسود مطفي أعلى سور منزل ضمن أعمال سواتر الرياض من وارف للمظلات والسواتر',
  },
];

const HIGHLIGHT_SERVICE_MAP: Record<string, ServiceId> = {
  '#service-car-shades': 'car-shades',
  '#service-fences': 'fences',
  '#service-pergolas': 'pergolas',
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
        <motion.div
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
            <motion.div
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
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                fallbackTitle={BRAND_INFO.fullName}
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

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
          <motion.div
            data-testid="hero-glass-card"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: HERO_EASE }}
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
                {BRAND_INFO.fullName}
              </p>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-obsidian text-balance drop-shadow-xs">
              مظلات وسواتر وبرجولات الرياض بجودة تدوم
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-on-obsidian/92 text-pretty">
              نصمم وننفذ في وارف للمظلات والسواتر مظلات سيارات الرياض، ومظلات المنازل
              الخارجية، وسواتر الأسوار، والبرجولات والجلسات الخارجية، وغرف الساندوتش بانل
              بمقاسات مخصصة وتشطيب متناسق مع واجهة كل موقع.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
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
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-whatsapp text-on-whatsapp rounded-sm font-label text-label-lg whitespace-nowrap shrink-0 transition-all duration-state-change hover:bg-whatsapp-hover active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>واتساب</span>
              </a>

              <a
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
          </motion.div>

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
                      loading="eager"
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
                      <motion.span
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
