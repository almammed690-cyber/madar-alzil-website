import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'motion/react';
import type { ModalSelection } from './components/DetailModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { getArticleSummaryBySlug } from './data/articlesMeta';
import { getExtendedServiceById } from './data/extendedServices';
import {
  NAV_ITEMS,
  SERVICES,
  type ProjectCategory,
  type ProjectItem,
  type ServiceId,
} from './data/siteData';
import {
  buildArticleRoutePath,
  buildArticlesRoutePath,
  buildServiceRoutePath,
  buildStaticPageRoutePath,
  ensureTrailingSlashPath,
  parseAppLocation,
  type AppRoute,
} from './utils/quoteUtils';
import { initGoogleAnalytics, trackPageView } from './utils/analytics';
import { applyPageSeo, type PageSeoContext } from './utils/seo';

const DetailModal = lazy(() =>
  import('./components/DetailModal').then((module) => ({ default: module.DetailModal }))
);

const ProjectsSection = lazy(() =>
  import('./components/ProjectsSection').then((module) => ({ default: module.ProjectsSection }))
);
const WhyUsSection = lazy(() =>
  import('./components/WhyUsSection').then((module) => ({ default: module.WhyUsSection }))
);
const ProjectGuideSection = lazy(() =>
  import('./components/ProjectGuideSection').then((module) => ({
    default: module.ProjectGuideSection,
  }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((module) => ({ default: module.FaqSection }))
);
const ArticlesPreviewSection = lazy(() =>
  import('./components/ArticlesPreviewSection').then((module) => ({
    default: module.ArticlesPreviewSection,
  }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((module) => ({ default: module.ContactSection }))
);

const ServiceDetailPage = lazy(() =>
  import('./components/ServiceDetailPage').then((module) => ({
    default: module.ServiceDetailPage,
  }))
);

const ArticlesPage = lazy(() =>
  import('./components/ArticlesPage').then((module) => ({
    default: module.ArticlesPage,
  }))
);

const ArticleDetailPage = lazy(() =>
  import('./components/ArticleDetailPage').then((module) => ({
    default: module.ArticleDetailPage,
  }))
);

const NotFoundPage = lazy(() =>
  import('./components/NotFoundPage').then((module) => ({
    default: module.NotFoundPage,
  }))
);

const ExtendedServicePage = lazy(() =>
  import('./components/ExtendedServicePage').then((module) => ({
    default: module.ExtendedServicePage,
  }))
);

const AboutPage = lazy(() =>
  import('./components/StaticPages').then((module) => ({ default: module.AboutPage }))
);
const StandaloneContactPage = lazy(() =>
  import('./components/StaticPages').then((module) => ({ default: module.StandaloneContactPage }))
);
const ProjectsGalleryPage = lazy(() =>
  import('./components/StaticPages').then((module) => ({ default: module.ProjectsGalleryPage }))
);
const WarrantyPage = lazy(() =>
  import('./components/StaticPages').then((module) => ({ default: module.WarrantyPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./components/StaticPages').then((module) => ({ default: module.PrivacyPolicyPage }))
);
const PricesPage = lazy(() =>
  import('./components/StaticPages').then((module) => ({ default: module.PricesPage }))
);
const BaladyRulesPage = lazy(() =>
  import('./components/StaticPages').then((module) => ({ default: module.BaladyRulesPage }))
);

const PAGE_TRANSITION_EASE = [0.22, 1, 0.36, 1] as const;

function getCanonicalRoutePath(route: AppRoute): string | null {
  switch (route.type) {
    case 'service':
      return buildServiceRoutePath(route.serviceId);
    case 'extended-service':
      return buildServiceRoutePath(route.extendedServiceId);
    case 'static-page':
      return buildStaticPageRoutePath(route.pageId);
    case 'articles':
      return buildArticlesRoutePath();
    case 'article':
      return buildArticleRoutePath(route.slug);
    case 'home':
    case 'not-found':
    default:
      return null;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? parseAppLocation(window.location.pathname, window.location.hash)
      : { type: 'home' }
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

  const currentService =
    route.type === 'service' ? SERVICES.find((s) => s.id === route.serviceId) ?? null : null;
  const currentExtendedService =
    route.type === 'extended-service'
      ? getExtendedServiceById(route.extendedServiceId)
      : null;
  const currentArticle =
    route.type === 'article' ? getArticleSummaryBySlug(route.slug) : null;

  // توحيد روابط الهاش القديمة وحالة الأحرف والشرطة المائلة النهائية لتطابق Canonical وCloudflare Pages
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const expectedPath = getCanonicalRoutePath(route);
    if (expectedPath && window.location.pathname !== expectedPath) {
      window.history.replaceState(null, '', expectedPath);
    }
  }, [route]);

  // مزامنة المسارات مع شريط العنوان وزر الرجوع في المتصفح
  useEffect(() => {
    const syncFromLocation = () => {
      const parsed = parseAppLocation(window.location.pathname, window.location.hash);
      setRoute(parsed);
      setModalSelection(null);
      const expectedPath = getCanonicalRoutePath(parsed);
      if (expectedPath && window.location.pathname !== expectedPath) {
        window.history.replaceState(null, '', expectedPath);
      }
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  // تهيئة Google Analytics 4 تلقائياً فقط عند توفر معرف قياس حقيقي مضبوط في البيئة
  useEffect(() => {
    initGoogleAnalytics();
  }, []);

  // تحديث بيانات SEO والبيانات المنظمة Schema والرابط الأساسي Canonical بحسب الصفحة المعروضة
  useEffect(() => {
    let seoContext: PageSeoContext;
    let trackedPath = '/';
    if (route.type === 'service' && currentService) {
      seoContext = { view: 'service', service: currentService };
      trackedPath = buildServiceRoutePath(currentService.id);
    } else if (route.type === 'extended-service' && currentExtendedService) {
      seoContext = { view: 'extended-service', service: currentExtendedService };
      trackedPath = buildServiceRoutePath(currentExtendedService.id);
    } else if (route.type === 'static-page') {
      seoContext = { view: 'static-page', pageId: route.pageId };
      trackedPath = buildStaticPageRoutePath(route.pageId);
    } else if (route.type === 'articles') {
      seoContext = { view: 'articles' };
      trackedPath = buildArticlesRoutePath();
    } else if (route.type === 'article' && currentArticle) {
      seoContext = { view: 'article', article: currentArticle };
      trackedPath = buildArticleRoutePath(currentArticle.slug);
    } else if (route.type === 'not-found') {
      seoContext = { view: 'not-found' };
      trackedPath =
        typeof window !== 'undefined' ? window.location.pathname || '/404.html' : '/404.html';
    } else {
      seoContext = { view: 'home' };
      trackedPath = '/';
    }
    applyPageSeo(seoContext);
    trackPageView(trackedPath, document.title);
  }, [route, currentService, currentExtendedService, currentArticle]);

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
    if (route.type !== 'home') {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (pendingScrollTargetRef.current) {
      flushPendingHomeScroll();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [route.type, flushPendingHomeScroll]);

  // تتبع القسم النشط في الصفحة الرئيسية فقط
  useEffect(() => {
    if (route.type !== 'home') return;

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
  }, [route.type]);

  const handleOpenServicePage = (serviceId: ServiceId) => {
    setModalSelection(null);
    setRoute({ type: 'service', serviceId });
    const targetPath = buildServiceRoutePath(serviceId);
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
  };

  const handleOpenArticlesHub = () => {
    setModalSelection(null);
    setRoute({ type: 'articles' });
    const targetPath = buildArticlesRoutePath();
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
  };

  const handleOpenArticle = (slug: string) => {
    setModalSelection(null);
    setRoute({ type: 'article', slug });
    const targetPath = buildArticleRoutePath(slug);
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
  };

  const handleNavigatePath = (rawPath: string) => {
    setModalSelection(null);
    const [pathnamePart, hashPart] = rawPath.split('#');
    const hash = hashPart ? `#${hashPart}` : '';
    const pathname = pathnamePart || '/';

    if (pathname === '/' && hashPart) {
      handleNavigateHomeSection(hashPart);
      return;
    }

    const parsed = parseAppLocation(pathname, hash);
    setRoute(parsed);
    const canonicalPath = getCanonicalRoutePath(parsed) ?? ensureTrailingSlashPath(pathname);
    const targetUrl = hash ? `${canonicalPath}${hash}` : canonicalPath;
    if (`${window.location.pathname}${window.location.hash}` !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleNavigateHomeSection = (sectionId: string) => {
    setModalSelection(null);
    const nextUrl = sectionId === 'hero' ? '/' : `/#${sectionId}`;
    if (route.type !== 'home') {
      pendingScrollTargetRef.current = sectionId;
      setRoute({ type: 'home' });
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

    if (route.type !== 'home') {
      pendingScrollTargetRef.current = 'quote-form';
      pendingFocusQuoteRef.current = true;
      setRoute({ type: 'home' });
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

  const headerActiveSection =
    route.type === 'service' || route.type === 'extended-service'
      ? 'services'
      : route.type === 'static-page'
        ? route.pageId === 'about'
          ? 'why-us'
          : route.pageId
        : route.type === 'articles' || route.type === 'article'
          ? 'articles'
          : route.type === 'not-found'
            ? ''
            : activeSection;

  const activeServiceForQuote =
    currentService?.id ?? currentExtendedService?.parentServiceId ?? currentArticle?.serviceId;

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
            activeSection={headerActiveSection}
            onQuoteClick={() => scrollToQuoteForm(activeServiceForQuote)}
            onNavigateSection={handleNavigateHomeSection}
            onNavigateArticles={handleOpenArticlesHub}
            onNavigatePath={handleNavigatePath}
          />

          <main id="main-content" className="flex-1">
            <AnimatePresence
              mode="wait"
              initial={false}
              onExitComplete={handleViewExitComplete}
            >
              {route.type === 'service' && currentService ? (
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
                      onOpenArticle={handleOpenArticle}
                      onOpenArticlesHub={handleOpenArticlesHub}
                      onNavigatePath={handleNavigatePath}
                    />
                  </Suspense>
                </m.div>
              ) : route.type === 'extended-service' && currentExtendedService ? (
                <m.div
                  key={`ext-service-${currentExtendedService.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: PAGE_TRANSITION_EASE }}
                >
                  <Suspense fallback={<div className="min-h-[70vh] bg-obsidian" />}>
                    <ExtendedServicePage
                      service={currentExtendedService}
                      onNavigatePath={handleNavigatePath}
                      onRequestQuote={(serviceId, note) => scrollToQuoteForm(serviceId, note)}
                    />
                  </Suspense>
                </m.div>
              ) : route.type === 'static-page' ? (
                <m.div
                  key={`static-${route.pageId}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: PAGE_TRANSITION_EASE }}
                >
                  <Suspense fallback={<div className="min-h-[70vh] bg-obsidian" />}>
                    {route.pageId === 'about' && <AboutPage onNavigatePath={handleNavigatePath} />}
                    {route.pageId === 'contact' && (
                      <StandaloneContactPage onNavigatePath={handleNavigatePath} />
                    )}
                    {route.pageId === 'projects' && (
                      <ProjectsGalleryPage
                        onNavigatePath={handleNavigatePath}
                        onSelectProject={handleSelectGalleryProject}
                      />
                    )}
                    {route.pageId === 'warranty' && (
                      <WarrantyPage onNavigatePath={handleNavigatePath} />
                    )}
                    {route.pageId === 'privacy-policy' && (
                      <PrivacyPolicyPage onNavigatePath={handleNavigatePath} />
                    )}
                    {route.pageId === 'prices' && (
                      <PricesPage onNavigatePath={handleNavigatePath} />
                    )}
                    {route.pageId === 'balady-car-shade-rules' && (
                      <BaladyRulesPage onNavigatePath={handleNavigatePath} />
                    )}
                  </Suspense>
                </m.div>
              ) : route.type === 'articles' ? (
                <m.div
                  key="articles-hub"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: PAGE_TRANSITION_EASE }}
                >
                  <Suspense fallback={<div className="min-h-[70vh] bg-obsidian" />}>
                    <ArticlesPage
                      onBackHome={() => handleNavigateHomeSection('hero')}
                      onSelectArticle={handleOpenArticle}
                      onSelectService={handleOpenServicePage}
                      onRequestQuote={() => scrollToQuoteForm()}
                    />
                  </Suspense>
                </m.div>
              ) : route.type === 'article' && currentArticle ? (
                <m.div
                  key={`article-${currentArticle.slug}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: PAGE_TRANSITION_EASE }}
                >
                  <Suspense fallback={<div className="min-h-[70vh] bg-obsidian" />}>
                    <ArticleDetailPage
                      article={currentArticle}
                      onBackToArticles={handleOpenArticlesHub}
                      onBackHome={() => handleNavigateHomeSection('hero')}
                      onSelectArticle={handleOpenArticle}
                      onSelectService={handleOpenServicePage}
                      onNavigatePath={handleNavigatePath}
                      onRequestQuote={(serviceId, note) => scrollToQuoteForm(serviceId, note)}
                    />
                  </Suspense>
                </m.div>
              ) : route.type === 'not-found' ? (
                <m.div
                  key="not-found"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: PAGE_TRANSITION_EASE }}
                >
                  <Suspense fallback={<div className="min-h-[70vh] bg-obsidian" />}>
                    <NotFoundPage
                      onBackHome={() => handleNavigateHomeSection('hero')}
                      onOpenArticles={handleOpenArticlesHub}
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

                  <Suspense
                    fallback={
                      <section
                        id="projects"
                        aria-hidden="true"
                        className="section-gold-wash-warm min-h-[9600px] md:min-h-[4900px] border-y border-gold-accent/25 scroll-mt-20"
                      />
                    }
                  >
                    <ProjectsSection
                      activeFilter={activeProjectFilter}
                      onFilterChange={setActiveProjectFilter}
                      onSelectProject={handleSelectGalleryProject}
                    />
                  </Suspense>

                  <Suspense
                    fallback={
                      <section
                        id="why-us"
                        aria-hidden="true"
                        className="bg-obsidian min-h-[1700px] md:min-h-[900px] scroll-mt-20"
                      />
                    }
                  >
                    <WhyUsSection />
                  </Suspense>

                  <Suspense
                    fallback={
                      <section
                        id="guide"
                        aria-hidden="true"
                        className="section-gold-wash-light min-h-[1950px] md:min-h-[950px] scroll-mt-20"
                      />
                    }
                  >
                    <ProjectGuideSection
                      onQuoteClick={() => scrollToQuoteForm()}
                      onOpenServicePage={handleOpenServicePage}
                    />
                  </Suspense>

                  <Suspense
                    fallback={
                      <section
                        id="faq"
                        aria-hidden="true"
                        className="section-gold-wash-warm min-h-[1150px] md:min-h-[800px] scroll-mt-20"
                      />
                    }
                  >
                    <FaqSection />
                  </Suspense>

                  <Suspense
                    fallback={
                      <section
                        id="articles"
                        aria-hidden="true"
                        className="section-gold-wash-light min-h-[1850px] md:min-h-[900px] scroll-mt-20"
                      />
                    }
                  >
                    <ArticlesPreviewSection
                      onOpenArticlesHub={handleOpenArticlesHub}
                      onOpenArticle={handleOpenArticle}
                    />
                  </Suspense>

                  <Suspense
                    fallback={
                      <section
                        id="contact"
                        aria-hidden="true"
                        className="bg-obsidian min-h-[1400px] md:min-h-[850px] scroll-mt-20"
                      >
                        <div id="quote-form" />
                      </section>
                    }
                  >
                    <ContactSection
                      selectedService={selectedService}
                      onServiceChange={setSelectedService}
                      prefill={prefillDetails}
                      nameInputRef={nameInputRef}
                    />
                  </Suspense>
                </m.div>
              )}
            </AnimatePresence>
          </main>

          <Footer
            onSelectServiceId={handleOpenServicePage}
            onNavigateSection={handleNavigateHomeSection}
            onOpenArticles={handleOpenArticlesHub}
            onNavigatePath={handleNavigatePath}
          />

          <FloatingWhatsApp
            activeServiceTitle={
              currentService?.title ??
              currentExtendedService?.title ??
              (currentArticle
                ? SERVICES.find((s) => s.id === currentArticle.serviceId)?.title
                : undefined)
            }
          />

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

