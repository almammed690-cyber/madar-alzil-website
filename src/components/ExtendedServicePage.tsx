import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Phone } from 'lucide-react';
import type { ExtendedServiceItem } from '../data/extendedServices';
import { CONTACT_INFO, type ServiceId } from '../data/siteData';
import { buildServiceWhatsAppUrl, ensureTrailingSlashPath, toggleAccordionId } from '../utils/quoteUtils';
import { WhatsAppIcon } from './Icons';
import { ResilientImage } from './ResilientImage';
import { ShowcaseImageFrame } from './ShowcaseImageFrame';

interface ExtendedServicePageProps {
  service: ExtendedServiceItem;
  onNavigatePath: (path: string) => void;
  onRequestQuote: (serviceId: ServiceId, note: string) => void;
}

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ExtendedServicePage({
  service,
  onNavigatePath,
  onRequestQuote,
}: ExtendedServicePageProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(service.faqs[0]?.id ?? null);

  useEffect(() => {
    setOpenFaqId(service.faqs[0]?.id ?? null);
  }, [service.id, service.faqs]);

  const whatsappUrl = buildServiceWhatsAppUrl(CONTACT_INFO.phoneDisplay, service.title);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigatePath(path);
  };

  return (
    <div className="flex flex-col">
      {/* واجهة صفحة الخدمة */}
      <section className="relative bg-obsidian text-on-obsidian border-b border-gold-accent/25 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[300px] rounded-full bg-gold-accent/[0.06] blur-3xl"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-8 lg:py-14 flex flex-col gap-7 lg:gap-9">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-on-obsidian/12 pb-5">
            <nav aria-label="مسار الصفحة" className="flex flex-wrap items-center gap-2 font-body text-body-sm text-obsidian-muted">
              <a
                href="/"
                onClick={(e) => handleLink(e, '/')}
                className="hover:text-gold-bright transition-colors"
              >
                الرئيسية
              </a>
              <span aria-hidden="true" className="text-on-obsidian/35">/</span>
              <a
                href="/#services"
                onClick={(e) => handleLink(e, '/#services')}
                className="hover:text-gold-bright transition-colors"
              >
                خدماتنا
              </a>
              <span aria-hidden="true" className="text-on-obsidian/35">/</span>
              <span className="text-on-obsidian">{service.title}</span>
            </nav>

            <a
              href="/#services"
              onClick={(e) => handleLink(e, '/#services')}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-gold-accent/40 bg-obsidian-elevated text-on-obsidian font-label text-label-sm whitespace-nowrap hover:border-gold-bright hover:text-gold-bright transition-all"
            >
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
              <span>جميع الخدمات</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center gap-5">
              <div className="inline-flex items-center gap-2.5 font-label text-label-md text-gold-bright">
                <span
                  aria-hidden="true"
                  className="w-6 h-[1.5px] bg-gradient-to-l from-gold-bright to-gold-accent/20"
                />
                <span className="tabular-nums">{service.order}</span>
                <span aria-hidden="true" className="text-gold-accent/45">/</span>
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
                  id={`btn-whatsapp-ext-${service.id}`}
                  data-event="click_whatsapp"
                  data-location={`service_${service.id}_hero`}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-whatsapp text-on-whatsapp rounded-sm font-label text-label-lg whitespace-nowrap shrink-0 transition-all hover:bg-whatsapp-hover active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>اطلب عرض سعر</span>
                </a>

                <a
                  id={`btn-call-ext-${service.id}`}
                  data-event="click_call"
                  data-location={`service_${service.id}_hero`}
                  href={CONTACT_INFO.phoneHref}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-obsidian-elevated text-on-obsidian border border-gold-accent/40 rounded-sm font-mono text-label-md whitespace-nowrap shrink-0 transition-all hover:border-gold-bright hover:text-gold-bright active:scale-[0.98]"
                >
                  <Phone className="w-4 h-4 text-gold-bright shrink-0" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ShowcaseImageFrame immediate className="h-full">
                <div className="gold-image-rim relative block w-full aspect-[16/10] lg:h-full rounded-lg overflow-hidden card-gold-frame-dark">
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
                    className="w-full h-full object-cover"
                  />
                </div>
              </ShowcaseImageFrame>
            </div>
          </div>
        </div>
      </section>

      {/* قسم الأنواع أو السماكات المميزة إن وجد */}
      {service.highlights && service.highlights.length > 0 && (
        <section className="section-gold-wash-light py-section-sm lg:py-section-lg border-b border-gold-accent/20">
          <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-8">
            <div className="flex flex-col gap-2 border-b border-gold-accent/25 pb-5">
              <span className="inline-flex items-center gap-2.5 font-label text-label-md text-light-secondary">
                <span aria-hidden="true" className="w-6 h-[1.5px] bg-gradient-to-l from-gold-accent to-gold-accent/20" />
                <span>خيارات وتفاصيل فنية</span>
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                {service.highlightsTitle ?? 'أبرز الخيارات المتوفرة'}
              </h2>
            </div>

            <div
              className={`grid grid-cols-1 gap-6 ${
                service.highlights.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'
              }`}
            >
              {service.highlights.map((item, idx) => (
                <article
                  key={item.label}
                  className="relative overflow-hidden card-gold-frame rounded-lg p-6 lg:p-7 flex flex-col gap-2.5"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
                  />
                  <span className="font-label text-label-sm text-light-secondary tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-surface">{item.label}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* نماذج وصور تطبيقات الخدمة */}
      <section className="section-gold-wash-warm py-section-sm lg:py-section-lg border-b border-gold-accent/25">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-9">
          <div className="flex flex-col gap-2 border-b border-gold-accent/25 pb-5">
            <span className="inline-flex items-center gap-2.5 font-label text-label-md text-light-secondary">
              <span aria-hidden="true" className="w-6 h-[1.5px] bg-gradient-to-l from-gold-accent to-gold-accent/20" />
              <span>نماذج مرجعية</span>
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              صور وتطبيقات {service.title}
            </h2>
          </div>

          <div
            className={`grid grid-cols-1 gap-7 ${
              service.galleryImages.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
            }`}
          >
            {service.galleryImages.map((img) => (
              <figure
                key={`${img.url}-${img.caption}`}
                className="card-project-chocolate overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-obsidian border-b border-[#4B3022]/20">
                  <ResilientImage
                    src={img.url}
                    alt={img.alt}
                    variant="card"
                    width={1600}
                    height={1200}
                    loading="lazy"
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-5 font-body text-body-sm text-light-on-surface leading-relaxed">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* الأنظمة والمواصفات الفنية */}
      <section className="section-gold-wash-light py-section-sm lg:py-section-lg border-b border-gold-accent/25">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-9">
          <div className="flex flex-col gap-2 border-b border-gold-accent/25 pb-5">
            <span className="inline-flex items-center gap-2.5 font-label text-label-md text-light-secondary">
              <span aria-hidden="true" className="w-6 h-[1.5px] bg-gradient-to-l from-gold-accent to-gold-accent/20" />
              <span>المواصفات والتنفيذ</span>
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              الأنظمة المتاحة ومواصفات العمل
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {service.materialOptions.map((option, idx) => (
              <article
                key={option.title}
                className="relative overflow-hidden card-gold-frame rounded-lg p-7 flex flex-col gap-3"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
                />
                <span className="font-label text-label-sm text-light-secondary tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">{option.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  {option.description}
                </p>
              </article>
            ))}
          </div>

          <div className="card-gold-frame rounded-lg p-7 lg:p-8 flex flex-col gap-4">
            <h3 className="font-headline text-title-lg text-light-on-surface">نقاط أساسية في التنفيذ</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.specs.map((spec) => (
                <li
                  key={spec}
                  className="flex items-start gap-2.5 font-body text-body-sm text-light-on-surface leading-relaxed"
                >
                  <Check className="w-4 h-4 text-light-secondary shrink-0 mt-1" aria-hidden="true" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* الأسئلة الشائعة */}
      {service.faqs.length > 0 && (
        <section className="section-gold-wash-warm py-section-sm lg:py-section-lg border-b border-gold-accent/25">
          <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 flex flex-col gap-4">
                <span className="inline-flex items-center gap-2.5 font-label text-label-md text-light-secondary">
                  <span aria-hidden="true" className="w-6 h-[1.5px] bg-gradient-to-l from-gold-accent to-gold-accent/20" />
                  <span>الأسئلة الشائعة</span>
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                  استفسارات حول {service.title}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  إجابات مختصرة توضح خطوات التنفيذ والخامات وآلية طلب المعاينة والتسعير في الرياض.
                </p>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-4">
                {service.faqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className={`card-gold-frame rounded-lg ${isOpen ? 'card-gold-frame-active' : ''}`}
                    >
                      <h3 className="m-0">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqId((prev) => toggleAccordionId(prev, faq.id))}
                          className="w-full px-5 sm:px-6 py-4 sm:py-5 text-right flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <span className="font-headline text-title-lg text-light-on-surface">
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
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.26, ease: REVEAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 sm:px-6 pb-5 pt-2.5 border-t border-gold-accent/50">
                              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                                {faq.answer}
                              </p>
                            </div>
                          </m.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* دعوة للتواصل + روابط ذات صلة */}
      <section className="section-gold-wash-light py-section-sm lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-10">
          <div className="relative overflow-hidden card-gold-frame-dark text-on-obsidian rounded-lg p-7 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent/60 via-gold-bright to-gold-accent/60"
            />
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="font-label text-label-sm text-gold-bright">طلب عرض سعر ومعاينة</span>
              <h2 className="font-headline text-headline-md text-on-obsidian">
                هل تخطط لتنفيذ {service.title}؟
              </h2>
              <p className="font-body text-body-sm text-obsidian-muted leading-relaxed">
                أرسل أبعاد الموقع أو صوره عبر واتساب أو اطلب معاينة ميدانية مباشرة في الرياض.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                id={`btn-whatsapp-ext-cta-${service.id}`}
                data-event="click_whatsapp"
                data-location={`service_${service.id}_cta`}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-whatsapp text-on-whatsapp rounded-sm font-label text-label-md hover:bg-whatsapp-hover transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>مراسلة واتساب</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  onRequestQuote(
                    service.parentServiceId,
                    `أرغب في طلب عرض سعر لخدمة: ${service.title}`
                  )
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gold-bright text-on-gold-bright rounded-sm font-label text-label-md hover:bg-gold-accent transition-all cursor-pointer"
              >
                <span>نموذج عرض السعر</span>
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h2 className="font-headline text-title-lg text-light-on-surface border-b border-gold-accent/25 pb-3">
              صفحات وخدمات ذات صلة
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.relatedServicePaths.map((rel) => (
                <a
                  key={rel.path}
                  href={ensureTrailingSlashPath(rel.path)}
                  onClick={(e) => handleLink(e, ensureTrailingSlashPath(rel.path))}
                  className="group card-gold-frame rounded-lg p-5 flex flex-col gap-2 hover:-translate-y-1 transition-all"
                >
                  <span className="font-headline text-label-lg text-light-on-surface group-hover:text-light-secondary transition-colors">
                    {rel.label}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {rel.note}
                  </span>
                  <span className="mt-auto pt-2 inline-flex items-center gap-1.5 font-label text-label-sm text-light-secondary">
                    <span>عرض الصفحة</span>
                    <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
