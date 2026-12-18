import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND_INFO, CONTACT_INFO, NAV_ITEMS } from '../data/siteData';
import { buildGeneralWhatsAppUrl } from '../utils/quoteUtils';
import { BrandLogo, WhatsAppIcon } from './Icons';

interface HeaderProps {
  activeSection: string;
  onQuoteClick: () => void;
  onNavigateSection: (sectionId: string) => void;
  onNavigateArticles: () => void;
}

const MENU_EASE = [0.22, 1, 0.36, 1] as const;

export function Header({
  activeSection,
  onQuoteClick,
  onNavigateSection,
  onNavigateArticles,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 24;
    if (next !== isScrolled) {
      setIsScrolled(next);
    }
  });

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setMobileMenuOpen(false);
    if (sectionId === 'articles') {
      onNavigateArticles();
      return;
    }
    onNavigateSection(sectionId);
  };

  const handleQuoteCta = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onQuoteClick();
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-obsidian/95 backdrop-blur-md text-on-obsidian border-b transition-[border-color,box-shadow] duration-300 ${
        isScrolled
          ? 'border-gold-accent/35 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.65)]'
          : 'border-gold-accent/20 shadow-none'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-6 xl:px-10 h-16 lg:h-20 flex items-center justify-between gap-2 sm:gap-4 lg:gap-3 xl:gap-6">
        <a
          href="/"
          onClick={(e) => handleNavClick(e, 'hero')}
          aria-label={BRAND_INFO.fullName}
          className="inline-flex items-center shrink-0 transition-opacity duration-200 hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-bright rounded-sm"
        >
          <BrandLogo />
        </a>

        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-2.5 xl:gap-5 2xl:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-2 font-label text-[13px] xl:text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-bright rounded-sm ${
                  isActive
                    ? 'text-gold-bright'
                    : 'text-on-obsidian-elevated/90 hover:text-gold-bright/90'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent transition-opacity duration-200"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href={CONTACT_INFO.phoneHref}
            aria-label={`اتصال مباشر على الرقم ${CONTACT_INFO.phoneDisplay}`}
            className="inline-flex items-center gap-1.5 px-2 sm:px-3.5 h-9 lg:h-10 rounded-sm bg-obsidian-elevated border border-gold-accent/30 text-on-obsidian hover:border-gold-bright hover:text-gold-bright active:scale-[0.98] transition-all duration-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright"
          >
            <Phone className="w-3.5 h-3.5 text-gold-bright shrink-0" aria-hidden="true" />
            <span dir="ltr" className="font-mono text-[11.5px] sm:text-[13px] lg:text-[13.5px] tabular-nums">
              {CONTACT_INFO.phoneDisplay}
            </span>
          </a>

          <a
            href={buildGeneralWhatsAppUrl(CONTACT_INFO.phoneDisplay)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`مراسلة عبر واتساب على الرقم ${CONTACT_INFO.phoneDisplay}`}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 h-9 lg:h-10 rounded-sm bg-whatsapp text-on-whatsapp hover:bg-whatsapp-hover active:scale-[0.98] transition-all duration-state-change font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-whatsapp"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">واتساب</span>
          </a>

          <a
            href="/#quote-form"
            onClick={handleQuoteCta}
            className="hidden xl:inline-flex items-center justify-center px-5 h-10 bg-gold-bright text-on-gold-bright rounded-sm font-label text-label-md whitespace-nowrap shrink-0 transition-all duration-state-change hover:bg-gold-accent hover:shadow-[0_10px_22px_-10px_rgba(221,187,116,0.55)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
          >
            اطلب عرض سعر
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm bg-obsidian-elevated text-on-obsidian border border-gold-accent/35 transition-all duration-state-change hover:border-gold-bright active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* شريط تقدم التمرير الذهبي الرقيق أسفل الهيدر */}
      <m.div
        aria-hidden="true"
        data-testid="scroll-progress-bar"
        style={{ scaleX: smoothScaleX }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-right bg-gradient-to-l from-gold-bright via-gold-accent to-gold-bright/70"
      />

      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <>
            <m.div
              key="mobile-menu-backdrop"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-obsidian/60 backdrop-blur-[2px] z-40"
            />
            <m.div
              key="mobile-menu-panel"
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.26, ease: MENU_EASE }}
              className="lg:hidden relative z-50 overflow-hidden bg-obsidian-elevated border-t border-gold-accent/25 shadow-2xl"
            >
              <div className="px-gutter-md py-5">
                <nav aria-label="قائمة الجوال" className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => handleNavClick(e, item.id)}
                        className={`relative flex items-center min-h-[44px] font-label text-label-lg py-2.5 px-3.5 rounded-sm transition-colors ${
                          isActive
                            ? 'text-gold-bright bg-obsidian/80'
                            : 'text-on-obsidian-elevated hover:text-gold-bright hover:bg-obsidian/40'
                        }`}
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute right-0 top-2 bottom-2 w-[2px] bg-gold-bright rounded-full"
                          />
                        )}
                        <span>{item.label}</span>
                      </a>
                    );
                  })}

                  <div className="mt-4 pt-4 border-t border-gold-accent/15 flex flex-col gap-2.5">
                    <a
                      href="/#quote-form"
                      onClick={handleQuoteCta}
                      className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 bg-gold-bright text-on-gold-bright rounded-sm font-label text-label-lg whitespace-nowrap active:scale-[0.98] transition-all hover:bg-gold-accent"
                    >
                      اطلب عرض سعر
                    </a>
                    <div className="grid grid-cols-2 gap-2.5">
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 px-2.5 rounded-sm bg-obsidian border border-gold-accent/35 text-on-obsidian font-mono text-[12px] sm:text-body-sm tabular-nums whitespace-nowrap active:scale-[0.98] transition-all hover:border-gold-bright"
                      >
                        <Phone className="w-3.5 h-3.5 text-gold-bright shrink-0" aria-hidden="true" />
                        <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
                      </a>
                      <a
                        href={buildGeneralWhatsAppUrl(CONTACT_INFO.phoneDisplay)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-3 rounded-sm bg-whatsapp text-on-whatsapp font-label text-label-md active:scale-[0.98] transition-all hover:bg-whatsapp-hover"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>واتساب</span>
                      </a>
                    </div>
                  </div>
                </nav>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
