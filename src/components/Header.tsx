import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { MARKET_SERVICES, MISC_SPLIT_LINKS } from '../data/extendedServices';
import { BRAND_INFO, CONTACT_INFO, NAV_ITEMS, SERVICES } from '../data/siteData';
import { buildGeneralWhatsAppUrl, buildServiceRoutePath } from '../utils/quoteUtils';
import { BrandLogo, WhatsAppIcon } from './Icons';

interface HeaderProps {
  activeSection: string;
  onQuoteClick: () => void;
  onNavigateSection: (sectionId: string) => void;
  onNavigateArticles: () => void;
  onNavigatePath?: (path: string) => void;
}

const MENU_EASE = [0.22, 1, 0.36, 1] as const;

export function Header({
  activeSection,
  onQuoteClick,
  onNavigateSection,
  onNavigateArticles,
  onNavigatePath,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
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
    setServicesMenuOpen(false);
    if (sectionId === 'articles') {
      onNavigateArticles();
      return;
    }
    if (onNavigatePath && (sectionId === 'projects' || sectionId === 'why-us' || sectionId === 'contact' || sectionId === 'prices' || sectionId === 'warranty')) {
      const target = sectionId === 'why-us' ? '/about/' : `/${sectionId}/`;
      onNavigatePath(target);
      return;
    }
    onNavigateSection(sectionId);
  };

  const handleDirectPath = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setMobileMenuOpen(false);
    setServicesMenuOpen(false);
    setMobileServicesOpen(false);
    if (onNavigatePath) {
      onNavigatePath(path);
    }
  };

  const getHeaderHref = (item: { id: string; href: string }) => {
    if (item.id === 'projects') return '/projects/';
    if (item.id === 'why-us') return '/about/';
    if (item.id === 'contact') return '/contact/';
    return item.href;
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

        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-2 xl:gap-3.5 2xl:gap-5">
          {NAV_ITEMS.filter((item) => item.id !== 'faq').map((item) => {
            const isActive = activeSection === item.id;
            if (item.id === 'services') {
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setServicesMenuOpen(true)}
                  onMouseLeave={() => setServicesMenuOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesMenuOpen}
                    onClick={() => setServicesMenuOpen((prev) => !prev)}
                    className={`relative inline-flex items-center gap-1 py-2 font-label text-[13px] xl:text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-gold-bright'
                        : 'text-on-obsidian-elevated/90 hover:text-gold-bright/90'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        servicesMenuOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {servicesMenuOpen && (
                    <div className="absolute right-0 top-full pt-2 z-50 w-[560px]">
                      <div className="bg-obsidian-elevated border border-gold-accent/40 rounded-lg shadow-2xl p-5 grid grid-cols-2 gap-5 text-right">
                        <div className="flex flex-col gap-1.5">
                          <span className="font-label text-label-sm text-gold-bright pb-1 border-b border-on-obsidian/10">
                            الخدمات الرئيسية
                          </span>
                          {SERVICES.map((srv) => (
                            <a
                              key={srv.id}
                              href={buildServiceRoutePath(srv.id)}
                              onClick={(e) => handleDirectPath(e, buildServiceRoutePath(srv.id))}
                              className="py-1.5 px-2 rounded-sm font-body text-body-sm text-on-obsidian-elevated hover:text-gold-bright hover:bg-obsidian/60 transition-colors"
                            >
                              {srv.title}
                            </a>
                          ))}
                          <span className="font-label text-label-sm text-gold-bright pt-2 pb-1 border-b border-on-obsidian/10">
                            أدلة الأسعار والتصاريح
                          </span>
                          <a
                            href="/prices/"
                            onClick={(e) => handleDirectPath(e, '/prices/')}
                            className="py-1.5 px-2 rounded-sm font-body text-body-sm text-on-obsidian-elevated hover:text-gold-bright hover:bg-obsidian/60 transition-colors"
                          >
                            أسعار المظلات والسواتر
                          </a>
                          <a
                            href="/balady-car-shade-rules/"
                            onClick={(e) => handleDirectPath(e, '/balady-car-shade-rules/')}
                            className="py-1.5 px-2 rounded-sm font-body text-body-sm text-on-obsidian-elevated hover:text-gold-bright hover:bg-obsidian/60 transition-colors"
                          >
                            دليل تصاريح بلدي
                          </a>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <span className="font-label text-label-sm text-gold-bright pb-1 border-b border-on-obsidian/10">
                            الإنشاءات والمقاولات
                          </span>
                          {MISC_SPLIT_LINKS.map((srv) => (
                            <a
                              key={srv.id}
                              href={buildServiceRoutePath(srv.id)}
                              onClick={(e) => handleDirectPath(e, buildServiceRoutePath(srv.id))}
                              className="py-1.5 px-2 rounded-sm font-body text-body-sm text-on-obsidian-elevated hover:text-gold-bright hover:bg-obsidian/60 transition-colors"
                            >
                              {srv.title}
                            </a>
                          ))}
                          <span className="font-label text-label-sm text-gold-bright pt-2 pb-1 border-b border-on-obsidian/10">
                            خدمات متخصصة
                          </span>
                          {MARKET_SERVICES.map((srv) => (
                            <a
                              key={srv.id}
                              href={buildServiceRoutePath(srv.id)}
                              onClick={(e) => handleDirectPath(e, buildServiceRoutePath(srv.id))}
                              className="py-1.5 px-2 rounded-sm font-body text-body-sm text-on-obsidian-elevated hover:text-gold-bright hover:bg-obsidian/60 transition-colors"
                            >
                              {srv.title}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }
            return (
              <a
                key={item.id}
                href={getHeaderHref(item)}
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
          <a
            href="/prices/"
            aria-current={activeSection === 'prices' ? 'page' : undefined}
            onClick={(e) => handleDirectPath(e, '/prices/')}
            className={`relative py-2 font-label text-[13px] xl:text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-bright rounded-sm ${
              activeSection === 'prices'
                ? 'text-gold-bright'
                : 'text-on-obsidian-elevated/90 hover:text-gold-bright/90'
            }`}
          >
            الأسعار
            {activeSection === 'prices' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent transition-opacity duration-200"
              />
            )}
          </a>
          <a
            href="/warranty/"
            aria-current={activeSection === 'warranty' ? 'page' : undefined}
            onClick={(e) => handleDirectPath(e, '/warranty/')}
            className={`relative py-2 font-label text-[13px] xl:text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-bright rounded-sm ${
              activeSection === 'warranty'
                ? 'text-gold-bright'
                : 'text-on-obsidian-elevated/90 hover:text-gold-bright/90'
            }`}
          >
            الضمان
            {activeSection === 'warranty' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent transition-opacity duration-200"
              />
            )}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            id="btn-call-header"
            data-event="click_call"
            data-location="header"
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
            id="btn-whatsapp-header"
            data-event="click_whatsapp"
            data-location="header"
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
                <nav aria-label="قائمة الجوال" className="flex flex-col gap-1 max-h-[75vh] overflow-y-auto">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    if (item.id === 'services') {
                      return (
                        <div key={item.id} className="flex flex-col">
                          <button
                            type="button"
                            aria-expanded={mobileServicesOpen}
                            onClick={() => setMobileServicesOpen((prev) => !prev)}
                            className="flex items-center justify-between min-h-[44px] font-label text-label-lg py-2.5 px-3.5 rounded-sm text-on-obsidian-elevated hover:text-gold-bright"
                          >
                            <span>{item.label}</span>
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${
                                mobileServicesOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          {mobileServicesOpen && (
                            <div className="pr-4 flex flex-col gap-0.5 pb-2 border-r border-gold-accent/25 mr-3">
                              {[...SERVICES, ...MISC_SPLIT_LINKS, ...MARKET_SERVICES].map((srv) => (
                                <a
                                  key={srv.id}
                                  href={buildServiceRoutePath(srv.id)}
                                  onClick={(e) => handleDirectPath(e, buildServiceRoutePath(srv.id))}
                                  className="py-2 px-3 font-body text-body-sm text-on-obsidian-elevated/90 hover:text-gold-bright"
                                >
                                  {srv.title}
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    }
                    return (
                      <a
                        key={item.id}
                        href={getHeaderHref(item)}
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
                  <a
                    href="/prices/"
                    aria-current={activeSection === 'prices' ? 'page' : undefined}
                    onClick={(e) => handleDirectPath(e, '/prices/')}
                    className={`relative flex items-center min-h-[44px] font-label text-label-lg py-2.5 px-3.5 rounded-sm transition-colors ${
                      activeSection === 'prices'
                        ? 'text-gold-bright bg-obsidian/80'
                        : 'text-on-obsidian-elevated hover:text-gold-bright hover:bg-obsidian/40'
                    }`}
                  >
                    {activeSection === 'prices' && (
                      <span
                        aria-hidden="true"
                        className="absolute right-0 top-2 bottom-2 w-[2px] bg-gold-bright rounded-full"
                      />
                    )}
                    <span>الأسعار</span>
                  </a>
                  <a
                    href="/warranty/"
                    aria-current={activeSection === 'warranty' ? 'page' : undefined}
                    onClick={(e) => handleDirectPath(e, '/warranty/')}
                    className={`relative flex items-center min-h-[44px] font-label text-label-lg py-2.5 px-3.5 rounded-sm transition-colors ${
                      activeSection === 'warranty'
                        ? 'text-gold-bright bg-obsidian/80'
                        : 'text-on-obsidian-elevated hover:text-gold-bright hover:bg-obsidian/40'
                    }`}
                  >
                    {activeSection === 'warranty' && (
                      <span
                        aria-hidden="true"
                        className="absolute right-0 top-2 bottom-2 w-[2px] bg-gold-bright rounded-full"
                      />
                    )}
                    <span>الضمان</span>
                  </a>
                  <a
                    href="/balady-car-shade-rules/"
                    aria-current={activeSection === 'balady-car-shade-rules' ? 'page' : undefined}
                    onClick={(e) => handleDirectPath(e, '/balady-car-shade-rules/')}
                    className={`relative flex items-center min-h-[44px] font-label text-label-lg py-2.5 px-3.5 rounded-sm transition-colors ${
                      activeSection === 'balady-car-shade-rules'
                        ? 'text-gold-bright bg-obsidian/80'
                        : 'text-on-obsidian-elevated hover:text-gold-bright hover:bg-obsidian/40'
                    }`}
                  >
                    {activeSection === 'balady-car-shade-rules' && (
                      <span
                        aria-hidden="true"
                        className="absolute right-0 top-2 bottom-2 w-[2px] bg-gold-bright rounded-full"
                      />
                    )}
                    <span>دليل تصاريح بلدي</span>
                  </a>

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
                        id="btn-call-header-mobile"
                        data-event="click_call"
                        data-location="header_mobile"
                        href={CONTACT_INFO.phoneHref}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 px-2.5 rounded-sm bg-obsidian border border-gold-accent/35 text-on-obsidian font-mono text-[12px] sm:text-body-sm tabular-nums whitespace-nowrap active:scale-[0.98] transition-all hover:border-gold-bright"
                      >
                        <Phone className="w-3.5 h-3.5 text-gold-bright shrink-0" aria-hidden="true" />
                        <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
                      </a>
                      <a
                        id="btn-whatsapp-header-mobile"
                        data-event="click_whatsapp"
                        data-location="header_mobile"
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
