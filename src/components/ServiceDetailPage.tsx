import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Expand, Phone } from 'lucide-react';
import { MISC_SPLIT_LINKS } from '../data/extendedServices';
import { ARTICLES_META } from '../data/articlesMeta';
import {
  CONTACT_INFO,
  PROJECTS,
  SERVICES,
  type ProjectItem,
  type ServiceId,
  type ServiceItem,
} from '../data/siteData';
import {
  buildArticleRoutePath,
  buildArticlesRoutePath,
  buildServiceRoutePath,
  buildServiceWhatsAppUrl,
  filterProjectsByCategory,
  getProjectImagePositionClass,
  toggleAccordionId,
} from '../utils/quoteUtils';
import { WhatsAppIcon } from './Icons';
import { ResilientImage } from './ResilientImage';
import { ShowcaseImageFrame } from './ShowcaseImageFrame';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onBackToServices: () => void;
  onSelectOtherService: (serviceId: ServiceId) => void;
  onSelectProject: (project: ProjectItem, list: ProjectItem[], index: number) => void;
  onRequestQuote: (serviceId: ServiceId, note: string) => void;
  onOpenArticle: (slug: string) => void;
  onOpenArticlesHub: () => void;
  onNavigatePath?: (path: string) => void;
}

export function ServiceDetailPage({
  service,
  onBackToServices,
  onSelectOtherService,
  onSelectProject,
  onRequestQuote,
  onOpenArticle,
  onOpenArticlesHub,
  onNavigatePath,
}: ServiceDetailPageProps) {
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.45,
  });
  const heroPhotoY = useTransform(smoothScroll, [0, 1], [-8, 22]);
  const heroPhotoScale = useTransform(smoothScroll, [0, 1], [1.03, 1.08]);

  const [openFaqId, setOpenFaqId] = useState<string | null>(service.faqs[0]?.id ?? null);

  useEffect(() => {
    setOpenFaqId(service.faqs[0]?.id ?? null);
  }, [service.id, service.faqs]);

  const serviceProjects = filterProjectsByCategory(PROJECTS, service.id);
  const galleryProjects = serviceProjects.filter(
    (item) => item.imageUrl !== service.primaryImage.url
  );
  const otherServices = SERVICES.filter((item) => item.id !== service.id);
  const directArticles = ARTICLES_META.filter((item) => item.serviceId === service.id);
  const relatedArticles =
    directArticles.length >= 2
      ? directArticles.slice(0, 3)
      : [
          ...directArticles,
          ...ARTICLES_META.filter(
            (item) =>
              item.slug === 'choosing-shades-and-fences-contractor' &&
              !directArticles.some((d) => d.slug === item.slug)
          ),
        ].slice(0, 3);
  const whatsappUrl = buildServiceWhatsAppUrl(CONTACT_INFO.phoneDisplay, service.title);

  const primaryProjectIndex = Math.max(
    0,
    serviceProjects.findIndex((item) => item.id === service.primaryImage.projectId)
  );
  const primaryProject = serviceProjects[primaryProjectIndex] ?? serviceProjects[0];

  const handleOtherServiceClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    serviceId: ServiceId
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onSelectOtherService(serviceId);
  };

  const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

  return (
    <div className="flex flex-col">
      {/* واجهة صفحة الخدمة المستقلة */}
      <section
        ref={heroSectionRef}
        className="relative bg-obsidian text-on-obsidian border-b border-gold-accent/25 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[300px] rounded-full bg-gold-accent/[0.06] blur-3xl"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-8 lg:py-14 flex flex-col gap-7 lg:gap-9">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-on-obsidian/12 pb-5">
            <nav aria-label="مسار الصفحة" className="flex items-center gap-2 font-body text-body-sm text-obsidian-muted">
              <a
                href="/#services"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onBackToServices();
                }}
                className="hover:text-gold-bright transition-colors cursor-pointer"
              >
                خدماتنا
              </a>
              <span aria-hidden="true" className="text-on-obsidian/35">
                /
              </span>
              <span className="text-on-obsidian">{service.title}</span>
            </nav>

            <button
              type="button"
              onClick={onBackToServices}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-gold-accent/40 bg-obsidian-elevated text-on-obsidian font-label text-label-sm whitespace-nowrap hover:border-gold-bright hover:text-gold-bright active:scale-[0.98] transition-all cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright"
            >
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
              <span>العودة إلى جميع الخدمات</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center gap-5">
              <div className="inline-flex items-center gap-2.5 font-label text-label-md text-gold-bright">
                <span
                  aria-hidden="true"
                  className="w-6 h-[1.5px] bg-gradient-to-l from-gold-bright to-gold-accent/20"
                />
                <span className="tabular-nums">{service.order}</span>
                <span aria-hidden="true" className="text-gold-accent/45">
                  /
                </span>
                <span>{service.subtitle}</span>
              </div>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-obsidian text-balance">
                {service.title}
              </h1>

              <p className="font-body text-body-md lg:text-body-lg text-on-obsidian-elevated leading-relaxed text-pretty">
                {service.description}
              </p>

              <p className="font-body text-body-sm text-obsidian-muted border-t border-on-obsidian/12 pt-4">
                {service.executionNote}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  id="btn-whatsapp-service-hero"
                  data-event="click_whatsapp"
                  data-location="service_hero"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-whatsapp text-on-whatsapp rounded-sm font-label text-label-lg whitespace-nowrap shrink-0 transition-all duration-state-change hover:bg-whatsapp-hover active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>اطلب عرض سعر</span>
                </a>

                <a
                  id="btn-call-service-hero"
                  data-event="click_call"
                  data-location="service_hero"
                  href={CONTACT_INFO.phoneHref}
                  aria-label={`اتصال مباشر على الرقم ${CONTACT_INFO.phoneDisplay}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-obsidian-elevated text-on-obsidian border border-gold-accent/40 rounded-sm font-mono text-label-md whitespace-nowrap shrink-0 transition-all duration-state-change hover:border-gold-bright hover:text-gold-bright active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright"
                >
                  <Phone className="w-4 h-4 text-gold-bright shrink-0" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              {primaryProject && (
                <ShowcaseImageFrame immediate className="h-full">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectProject(primaryProject, serviceProjects, primaryProjectIndex)
                    }
                    aria-label={`عرض صورة ${service.title} بالحجم الكامل`}
                    className="gold-image-rim group relative block w-full aspect-[16/10] lg:h-full rounded-lg overflow-hidden card-gold-frame-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright cursor-pointer"
                  >
                    <m.div
                      className="w-full h-full will-change-transform"
                      style={
                        prefersReducedMotion
                          ? undefined
                          : { y: heroPhotoY, scale: heroPhotoScale }
                      }
                    >
                      <ResilientImage
                        src={service.primaryImage.url}
                        alt={service.primaryImage.alt}
                        variant="hero"
                        sizes="(max-width: 1023px) 94vw, 48vw"
                        width={1600}
                        height={1200}
                        loading="eager"
                        fetchPriority="high"
                        fallbackTitle={service.title}
                        className="w-full h-full object-cover image-smooth-zoom"
                      />
                    </m.div>
                    <span
                      aria-hidden="true"
                      className="absolute top-3.5 left-3.5 w-10 h-10 rounded-sm glass-pill-control text-on-obsidian flex items-center justify-center opacity-90 group-hover:opacity-100 group-hover:border-gold-bright group-hover:text-gold-bright transition-all duration-300"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </button>
                </ShowcaseImageFrame>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* فهرس الصفحات الأربع المستقلة عند فتح صفحة المقاولات والإنشاءات */}
      {service.id === 'misc' && (
        <section
          aria-labelledby="misc-split-heading"
          className="section-gold-wash-warm py-section-sm lg:py-section-lg border-b border-gold-accent/25"
        >
          <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-8">
            <div className="flex flex-col gap-2 border-b border-gold-accent/25 pb-5">
              <span className="inline-flex items-center gap-2.5 font-label text-label-md text-light-secondary">
                <span aria-hidden="true" className="w-6 h-[1.5px] bg-gradient-to-l from-gold-accent to-gold-accent/20" />
                <span>فهرس الخدمات الإنشائية</span>
              </span>
              <h2
                id="misc-split-heading"
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
              >
                اختر الخدمة الإنشائية المطلوبة بالتفصيل
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {MISC_SPLIT_LINKS.map((item) => {
                const targetPath = buildServiceRoutePath(item.id);
                return (
                  <a
                    key={item.id}
                    href={targetPath}
                    onClick={(e) => {
                      if (!onNavigatePath || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onNavigatePath(targetPath);
                    }}
                    className="group relative overflow-hidden card-gold-frame rounded-lg p-6 flex flex-col gap-3 hover:-translate-y-1 transition-all"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
                    />
                    <span className="font-label text-label-sm text-light-secondary tabular-nums">
                      {item.order}
                    </span>
                    <h3 className="font-headline text-title-lg text-light-on-surface group-hover:text-light-secondary transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                      {item.shortDescription}
                    </p>
                    <span className="mt-auto pt-2 inline-flex items-center gap-1.5 font-label text-label-sm text-light-secondary">
                      <span>فتح الصفحة المستقلة</span>
                      <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* معرض صور خاص بهذه الخدمة فقط مع إمكانية التكبير والتنقل */}
      <section
        aria-labelledby="service-gallery-heading"
        className="section-gold-wash-light py-section-sm lg:py-section-lg"
      >
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-gold-accent/25 pb-6">
            <div className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-2.5 font-label text-label-md text-light-secondary">
                <span
                  aria-hidden="true"
                  className="w-6 h-[1.5px] bg-gradient-to-l from-gold-accent to-gold-accent/20"
                />
                <span>صور من أعمالنا</span>
              </span>
              <h2
                id="service-gallery-heading"
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
              >
                {service.title.startsWith('أعمال ')
                  ? `معرض ${service.title}`
                  : `معرض أعمال ${service.title}`}
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
              تصفح {galleryProjects.length} صور من أعمالنا في قسم {service.title}، واضغط على أي
              صورة للتكبير واستعراض التفاصيل.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {galleryProjects.map((project, index) => (
              <ShowcaseImageFrame
                key={project.id}
                delayMs={(index % 2) * 75}
                className="h-full"
              >
                <button
                  type="button"
                  onClick={() =>
                    onSelectProject(
                      project,
                      serviceProjects,
                      Math.max(
                        0,
                        serviceProjects.findIndex((item) => item.id === project.id)
                      )
                    )
                  }
                  className="group relative text-right card-project-chocolate overflow-hidden flex flex-col flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#4B3022] cursor-pointer"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-obsidian border-b border-[#4B3022]/20">
                    <ResilientImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      variant="card"
                      width={1600}
                      height={1200}
                      loading="lazy"
                      fallbackTitle={project.title}
                      className={`w-full h-full object-cover ${getProjectImagePositionClass(project.imageCropFocus)} image-smooth-zoom`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-obsidian/35 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-3 left-3 w-9 h-9 rounded-md glass-pill-control text-on-obsidian flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:border-gold-bright group-hover:text-gold-bright transition-all duration-300"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-6 flex flex-col gap-2 flex-1 w-full">
                    <h3 className="font-headline text-title-lg text-light-on-surface group-hover:text-light-secondary transition-colors">
                      {project.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                      {project.description}
                    </p>
                    <p className="mt-auto pt-3 border-t border-gold-accent/55 font-body text-label-sm text-light-on-surface-variant">
                      <span className="font-label text-light-on-surface">الخامة: </span>
                      {project.details.material}
                    </p>
                  </div>
                </button>
              </ShowcaseImageFrame>
            ))}
          </div>
        </div>
      </section>

      {/* الخامات والخيارات المتاحة في هذه الخدمة */}
      <section
        aria-labelledby="service-materials-heading"
        className="section-gold-wash-warm py-section-sm lg:py-section-lg border-y border-gold-accent/25"
      >
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-gold-accent/25 pb-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="inline-flex items-center gap-2.5 font-label text-label-md text-light-secondary">
                <span
                  aria-hidden="true"
                  className="w-6 h-[1.5px] bg-gradient-to-l from-gold-accent to-gold-accent/20"
                />
                <span>الخامات والخيارات</span>
              </span>
              <h2
                id="service-materials-heading"
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
              >
                الخامات والأنظمة المتاحة في {service.title}
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
              تُنفذ أعمال هذا القسم وفق المقاسات الفعلية والمواصفات الفنية المعتمدة لكل موقع.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 items-stretch">
            {service.materialOptions.map((option, idx) => (
              <m.article
                key={option.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.56, delay: idx * 0.08, ease: REVEAL_EASE }}
                className="relative overflow-hidden card-gold-frame rounded-lg p-7 flex flex-col gap-3 hover:-translate-y-1.5"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
                />
                <div className="flex items-center gap-2.5 font-label text-label-sm text-light-secondary">
                  <span className="tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                  <span
                    aria-hidden="true"
                    className="w-7 h-[1px] bg-gradient-to-l from-gold-accent to-transparent"
                  />
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  {option.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  {option.description}
                </p>
              </m.article>
            ))}
          </div>

          <m.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.56, ease: REVEAL_EASE }}
            className="card-gold-frame rounded-lg p-7 lg:p-8 flex flex-col gap-4"
          >
            <h3 className="font-headline text-title-lg text-light-on-surface">
              نقاط أساسية في التنفيذ
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {service.specs.map((spec) => (
                <li
                  key={spec}
                  className="flex items-start gap-2.5 font-body text-body-sm text-light-on-surface leading-relaxed"
                >
                  <Check
                    className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </m.div>
        </div>
      </section>

      {/* الأسئلة الشائعة المخصصة لهذه الخدمة */}
      {service.faqs.length > 0 && (
        <section
          aria-labelledby="service-faq-heading"
          className="section-gold-wash-light py-section-sm lg:py-section-lg border-b border-gold-accent/25"
        >
          <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <m.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.56, ease: REVEAL_EASE }}
                className="lg:col-span-4 flex flex-col gap-5"
              >
                <div className="flex flex-col gap-2">
                  <span className="inline-flex items-center gap-2.5 font-label text-label-md text-light-secondary">
                    <span
                      aria-hidden="true"
                      className="w-6 h-[1.5px] bg-gradient-to-l from-gold-accent to-gold-accent/20"
                    />
                    <span>الأسئلة الشائعة</span>
                  </span>
                  <h2
                    id="service-faq-heading"
                    className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
                  >
                    استفسارات شائعة حول {service.title}
                  </h2>
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  إجابات مختصرة توضح الفوارق الفنية، وخيارات الخامات، وطريقة طلب المعاينة
                  والتسعير في الرياض لقسم {service.title}.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    id="btn-whatsapp-service-faq"
                    data-event="click_whatsapp"
                    data-location="service_faq"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-whatsapp text-on-whatsapp rounded-md font-label text-label-md whitespace-nowrap hover:bg-whatsapp-hover active:scale-[0.98] transition-all"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>استفسار واتساب</span>
                  </a>
                  <a
                    id="btn-call-service-faq"
                    data-event="click_call"
                    data-location="service_faq"
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-obsidian text-on-obsidian rounded-md font-mono text-label-md whitespace-nowrap hover:bg-obsidian-elevated active:scale-[0.98] transition-all"
                  >
                    <Phone className="w-3.5 h-3.5 text-gold-bright shrink-0" aria-hidden="true" />
                    <span dir="ltr" className="tabular-nums">
                      {CONTACT_INFO.phoneDisplay}
                    </span>
                  </a>
                </div>
              </m.div>

              <m.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.58, delay: 0.06, ease: REVEAL_EASE }}
                className="lg:col-span-8 flex flex-col gap-4.5"
              >
                {service.faqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  const panelId = `${faq.id}-panel`;
                  const buttonId = `${faq.id}-button`;

                  return (
                    <div
                      key={faq.id}
                      className={`card-gold-frame rounded-lg ${
                        isOpen ? 'card-gold-frame-active' : ''
                      }`}
                    >
                      <h3 className="m-0">
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenFaqId((prev) => toggleAccordionId(prev, faq.id))}
                          className="w-full px-5 sm:px-6 py-4 sm:py-5 text-right flex items-center justify-between gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-secondary cursor-pointer"
                        >
                          <span
                            className={`font-headline text-title-lg transition-colors duration-200 ${
                              isOpen ? 'text-light-secondary' : 'text-light-on-surface'
                            }`}
                          >
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-light-secondary shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <m.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: REVEAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 sm:px-6 pb-5 pt-2.5 border-t border-gold-accent/50">
                              <p className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed">
                                {faq.answer}
                              </p>
                            </div>
                          </m.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </m.div>
            </div>
          </div>
        </section>
      )}

      {/* شريط طلب عرض السعر عبر واتساب + التنقل السريع بين الخدمات */}
      <section className="section-gold-wash-warm py-section-sm lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-12">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.58, ease: REVEAL_EASE }}
            className="relative overflow-hidden card-gold-frame-dark text-on-obsidian rounded-lg p-7 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent/60 via-gold-bright to-gold-accent/60"
            />
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="inline-flex items-center gap-2 font-label text-label-sm text-gold-bright">
                <span
                  aria-hidden="true"
                  className="w-5 h-[1.5px] bg-gradient-to-l from-gold-bright to-transparent"
                />
                <span>طلب عرض سعر — {service.title}</span>
              </span>
              <h2 className="font-headline text-headline-md text-on-obsidian text-balance">
                تواصل معنا لمناقشة تفاصيل المشروع والمقاسات
              </h2>
              <p className="font-body text-body-sm text-obsidian-muted leading-relaxed">
                يمكنك مراسلتنا مباشرة عبر واتساب مع إرسال صور الموقع أو المخطط، أو تعبئة
                نموذج طلب عرض السعر.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                id="btn-whatsapp-service-cta"
                data-event="click_whatsapp"
                data-location="service_cta"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-whatsapp text-on-whatsapp rounded-sm font-label text-label-md whitespace-nowrap transition-all duration-state-change hover:bg-whatsapp-hover active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>تواصل معنا</span>
              </a>

              <button
                type="button"
                onClick={() =>
                  onRequestQuote(
                    service.id,
                    `أرغب في طلب عرض سعر لقسم: ${service.title}`
                  )
                }
                className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-gold-bright text-on-gold-bright rounded-sm font-label text-label-md whitespace-nowrap transition-all duration-state-change hover:bg-gold-accent hover:shadow-[0_10px_22px_-10px_rgba(221,187,116,0.5)] active:scale-[0.98] cursor-pointer"
              >
                <span>اطلب عرض سعر</span>
                <ArrowLeft
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onBackToServices}
                className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm border border-gold-accent/40 bg-obsidian-elevated text-on-obsidian font-label text-label-md whitespace-nowrap hover:border-gold-bright hover:text-gold-bright active:scale-[0.98] transition-all cursor-pointer"
              >
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
                <span>العودة إلى الخدمات</span>
              </button>
            </div>
          </m.div>

          {relatedArticles.length > 0 && (
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4 border-b border-gold-accent/25 pb-4">
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  مقالات وإرشادات ذات صلة
                </h3>
                <a
                  href={buildArticlesRoutePath()}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onOpenArticlesHub();
                  }}
                  className="font-label text-label-sm text-light-secondary hover:text-light-on-surface transition-colors"
                >
                  جميع المقالات
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
                {relatedArticles.map((article) => (
                  <a
                    key={article.slug}
                    href={buildArticleRoutePath(article.slug)}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onOpenArticle(article.slug);
                    }}
                    className="group card-gold-frame rounded-lg p-5 flex flex-col gap-2.5 hover:-translate-y-1 transition-all"
                  >
                    <span className="font-label text-label-sm text-light-secondary">
                      {article.categoryLabel} · قراءة {article.readingMinutes} دقائق
                    </span>
                    <h4 className="font-headline text-label-lg text-light-on-surface group-hover:text-light-secondary transition-colors leading-snug">
                      {article.title}
                    </h4>
                    <span className="mt-auto pt-2 inline-flex items-center gap-1.5 font-label text-label-sm text-light-secondary">
                      <span>قراءة المقال</span>
                      <ArrowLeft
                        className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4 border-b border-gold-accent/25 pb-4">
              <h3 className="font-headline text-title-lg text-light-on-surface">
                تصفح الخدمات الأخرى
              </h3>
              <button
                type="button"
                onClick={onBackToServices}
                className="font-label text-label-sm text-light-secondary hover:text-light-on-surface transition-colors cursor-pointer"
              >
                عرض جميع الخدمات
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {otherServices.map((item) => (
                <a
                  key={item.id}
                  href={buildServiceRoutePath(item.id)}
                  onClick={(e) => handleOtherServiceClick(e, item.id)}
                  className="group flex items-center gap-4 p-4 rounded-lg card-gold-frame hover:-translate-y-1.5 active:scale-[0.99]"
                >
                  <div className="w-24 h-18 rounded-md overflow-hidden bg-obsidian shrink-0 border-2 border-[#B48936]">
                    <ResilientImage
                      src={item.primaryImage.url}
                      alt={item.primaryImage.alt}
                      variant="thumb"
                      width={96}
                      height={72}
                      loading="lazy"
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                    <span className="font-label text-label-sm text-light-secondary tabular-nums">
                      {item.order}
                    </span>
                    <span className="font-headline text-label-lg text-light-on-surface group-hover:text-light-secondary transition-colors truncate">
                      {item.title}
                    </span>
                  </div>
                  <ArrowLeft
                    className="w-4 h-4 text-light-on-surface-variant group-hover:text-light-secondary group-hover:-translate-x-1 transition-all duration-200 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
