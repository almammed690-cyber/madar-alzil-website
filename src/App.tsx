import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'motion/react';
import { ContactSection } from './components/ContactSection';
import type { ModalSelection } from './components/DetailModal';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectGuideSection } from './components/ProjectGuideSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';
import {
  NAV_ITEMS,
  SERVICES,
  type ProjectCategory,
  type ProjectItem,
  type ServiceId,
} from './data/siteData';
import { buildServiceRoutePath, parseServiceLocation } from './utils/quoteUtils';
import { applyPageSeo } from './utils/seo';

const DetailModal = lazy(() =>
  import('./components/DetailModal').then((module) => ({ default: module.DetailModal }))
);

const ServiceDetailPage = lazy(() =>
  import('./components/ServiceDetailPage').then((module) => ({
    default: module.ServiceDetailPage,
  }))
);

const PAGE_TRANSITION_EASE = [0.22, 1, 0.36, 1] as const;

export default function App() {
  const [activeServicePage, setActiveServicePage] = useState<ServiceId | null>(() =>
    typeof window !== 'undefined'
      ? parseServiceLocation(window.location.pathname, window.location.hash)
      : null
  );
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [activeProjectFilter, setActiveProjectFilter] = useState<ProjectCategory>('all');
  const [modalSelection, setModalSelection] = useState<ModalSelection>(null);
  const [selectedService, setSelectedService] = useState<ServiceId>('car-shades');
  const [prefillDetails, setPrefillDetails] = useState<{ text: string; key: number }>({
    text: '',
    key: 0,
  });
  const pendingScrollTargetRef = useRef<string | null>(null);
  const pendingFocusQuoteRef = useRef<boolean>(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const currentService = activeServicePage
    ? SERVICES.find((s) => s.id === activeServicePage) ?? null
    : null;

  // تحويل روابط الهاش القديمة (#/services/...) إلى مسارات نظيفة قابلة للأرشفة (/services/...)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (activeServicePage && window.location.pathname !== buildServiceRoutePath(activeServicePage)) {
      window.history.replaceState(null, '', buildServiceRoutePath(activeServicePage));
    }
  }, [activeServicePage]);

  // مزامنة مسار صفحات الخدمات مع شريط العنوان وزر الرجوع في المتصفح
  useEffect(() => {
    const syncFromLocation = () => {
      const parsed = parseServiceLocation(window.location.pathname, window.location.hash);
      setActiveServicePage(parsed);
      setModalSelection(null);
      if (parsed && window.location.pathname !== buildServiceRoutePath(parsed)) {
        window.history.replaceState(null, '', buildServiceRoutePath(parsed));
      }
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  // تحديث بيانات SEO والبيانات المنظمة Schema والرابط الأساسي Canonical بحسب الصفحة المعروضة
  useEffect(() => {
    applyPageSeo(currentService);
  }, [currentService]);

  const flushPendingHomeScroll = useCallback(() => {
    const targetId = pendingScrollTargetRef.current;
    const shouldFocusQuote = pendingFocusQuoteRef.current;
    if (!targetId) return;

    pendingScrollTargetRef.current = null;
    pendingFocusQuoteRef.current = false;

    window.requestAnimationFrame(() => {
      if (targetId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
      if (shouldFocusQuote) {
        window.setTimeout(() => {
          nameInputRef.current?.focus({ preventScroll: true });
        }, 380);
      }
    });
  }, []);

  const handleViewExitComplete = useCallback(() => {
    if (activeServicePage !== null) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (pendingScrollTargetRef.current) {
      flushPendingHomeScroll();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [activeServicePage, flushPendingHomeScroll]);

  // تتبع القسم النشط في الصفحة الرئيسية فقط
  useEffect(() => {
    if (activeServicePage !== null) return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeServicePage]);

  const handleOpenServicePage = (serviceId: ServiceId) => {
    setModalSelection(null);
    setActiveServicePage(serviceId);
    const targetPath = buildServiceRoutePath(serviceId);
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
  };

  const handleNavigateHomeSection = (sectionId: string) => {
    setModalSelection(null);
    const nextUrl = sectionId === 'hero' ? '/' : `/#${sectionId}`;
    if (activeServicePage !== null) {
      pendingScrollTargetRef.current = sectionId;
      setActiveServicePage(null);
      window.history.pushState(null, '', nextUrl);
      return;
    }

    if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const targetEl = document.getElementById(sectionId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const scrollToQuoteForm = (serviceId?: ServiceId, note?: string) => {
    if (serviceId) {
      setSelectedService(serviceId);
    }
    if (note) {
      setPrefillDetails((prev) => ({ text: note, key: prev.key + 1 }));
    }

    if (activeServicePage !== null) {
      pendingScrollTargetRef.current = 'quote-form';
      pendingFocusQuoteRef.current = true;
      setActiveServicePage(null);
      window.history.pushState(null, '', '/#quote-form');
      return;
    }

    const formContainer = document.getElementById('quote-form');
    if (formContainer) {
      formContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleSelectGalleryProject = (
    _project: ProjectItem,
    list: ProjectItem[],
    index: number
  ) => {
    setModalSelection({
      type: 'gallery',
      items: list,
      index,
    });
  };

  const handleNavigateGallery = (nextIndex: number) => {
    setModalSelection((prev) => {
      if (!prev || prev.type !== 'gallery') return prev;
      return { ...prev, index: nextIndex };
    });
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen flex flex-col">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-sm focus:bg-obsidian focus:text-gold-bright focus:border focus:border-gold-bright focus:font-label focus:text-label-md"
          >
            تخطي إلى المحتوى الرئيسي
          </a>

          <Header
            activeSection={activeServicePage ? 'services' : activeSection}
            onQuoteClick={() => scrollToQuoteForm(activeServicePage ?? undefined)}
            onNavigateSection={handleNavigateHomeSection}
          />

          <main id="main-content" className="flex-1">
            <AnimatePresence
              mode="wait"
              initial={false}
              onExitComplete={handleViewExitComplete}
            >
              {currentService ? (
                <m.div
                  key={`service-${currentService.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: PAGE_TRANSITION_EASE }}
                >
                  <Suspense fallback={<div className="min-h-[70vh] bg-obsidian" />}>
                    <ServiceDetailPage
                      service={currentService}
                      onBackToServices={() => handleNavigateHomeSection('services')}
                      onSelectOtherService={handleOpenServicePage}
                      onSelectProject={handleSelectGalleryProject}
                      onRequestQuote={(serviceId, note) => scrollToQuoteForm(serviceId, note)}
                    />
                  </Suspense>
                </m.div>
              ) : (
                <m.div
                  key="home"
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: PAGE_TRANSITION_EASE }}
                >
                <HeroSection
                  onQuoteClick={() => scrollToQuoteForm()}
                  onOpenServicePage={handleOpenServicePage}
                />

                <ServicesSection onOpenServicePage={handleOpenServicePage} />

                <ProjectsSection
                  activeFilter={activeProjectFilter}
                  onFilterChange={setActiveProjectFilter}
                  onSelectProject={handleSelectGalleryProject}
                />

                <WhyUsSection />

                <ProjectGuideSection
                  onQuoteClick={() => scrollToQuoteForm()}
                  onOpenServicePage={handleOpenServicePage}
                />

                <FaqSection />

                <ContactSection
                  selectedService={selectedService}
                  onServiceChange={setSelectedService}
                  prefill={prefillDetails}
                  nameInputRef={nameInputRef}
                />
                </m.div>
              )}
            </AnimatePresence>
          </main>

          <Footer
            onSelectServiceId={handleOpenServicePage}
            onNavigateSection={handleNavigateHomeSection}
          />

          <FloatingWhatsApp />

          {modalSelection && (
            <Suspense fallback={null}>
              <DetailModal
                selection={modalSelection}
                onClose={() => setModalSelection(null)}
                onNavigateGallery={handleNavigateGallery}
                onRequestQuote={(serviceId, note) => scrollToQuoteForm(serviceId, note)}
              />
            </Suspense>
          )}
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
