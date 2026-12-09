import { ArrowLeft, Eye } from 'lucide-react';
import { PROJECTS, SERVICES, type ServiceId } from '../data/siteData';
import { buildServiceRoutePath, filterProjectsByCategory } from '../utils/quoteUtils';
import { ResilientImage } from './ResilientImage';
import { ShowcaseImageFrame } from './ShowcaseImageFrame';

interface ServicesSectionProps {
  onOpenServicePage: (serviceId: ServiceId) => void;
}

export function ServicesSection({ onOpenServicePage }: ServicesSectionProps) {
  const handleServiceLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    serviceId: ServiceId
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onOpenServicePage(serviceId);
  };

  return (
    <section
      id="services"
      className="section-gold-wash-light py-section-sm lg:py-section-lg border-t border-gold-accent/20 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-10 lg:gap-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-gold-accent/25 pb-7">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="inline-flex items-center gap-2.5 font-label text-label-md text-light-secondary">
              <span
                aria-hidden="true"
                className="w-6 h-[1.5px] bg-gradient-to-l from-gold-accent to-gold-accent/20"
              />
              <span>خدمات وارف للمظلات والسواتر</span>
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              مظلات سيارات وسواتر وبرجولات منازل بالرياض
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            اختر أي قسم لاستعراض صفحته المستقلة وما تشمله من صور من أعمالنا في تركيب
            المظلات والسواتر والبرجولات بالرياض وخيارات الخامات وطلب عرض سعر مباشر.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8 items-stretch">
          {SERVICES.map((service, index) => {
            const isFullWidthFeatured = index === SERVICES.length - 1 && SERVICES.length % 2 === 1;
            const isOutdoorShades = service.id === 'outdoor-shades';
            const serviceHref = buildServiceRoutePath(service.id);
            const photoCount = filterProjectsByCategory(PROJECTS, service.id).length;

            return (
              <ShowcaseImageFrame
                key={service.id}
                id={service.sectionId}
                delayMs={(index % 2) * 75}
                className={`scroll-mt-24 ${isFullWidthFeatured ? 'md:col-span-2' : ''}`}
              >
                <a
                  href={serviceHref}
                  onClick={(e) => handleServiceLink(e, service.id)}
                  aria-label={`الانتقال إلى صفحة ${service.title}`}
                  className={`group relative card-gold-frame rounded-lg overflow-hidden flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold-bright ${
                    isFullWidthFeatured
                      ? 'grid grid-cols-1 md:grid-cols-12 items-stretch'
                      : 'flex flex-col'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent opacity-95 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <div
                    className={`gold-image-rim relative w-full overflow-hidden bg-obsidian transition-colors duration-300 ${
                      isFullWidthFeatured
                        ? 'aspect-[16/10] md:aspect-auto md:min-h-[340px] md:col-span-6 border-b-2 md:border-b-0 md:border-l-2 border-[#B48936] group-hover:border-[#8F671B]'
                        : 'aspect-[16/10] border-b-2 border-[#B48936] group-hover:border-[#8F671B]'
                    }`}
                  >
                    <ResilientImage
                      src={service.primaryImage.url}
                      alt={service.primaryImage.alt}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover image-smooth-zoom"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-obsidian/35 via-transparent to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                    />
                  </div>

                  {isOutdoorShades ? (
                    <div className="flex flex-col flex-1 p-6 sm:p-7 gap-4">
                      <div className="flex-1 flex flex-col items-center justify-center text-center gap-2.5 py-4 sm:py-6">
                        <div className="flex items-center justify-center gap-2 font-label text-label-sm text-light-secondary">
                          <span className="tabular-nums">{service.order}</span>
                          <span aria-hidden="true" className="text-gold-accent/55">
                            /
                          </span>
                          <span>{service.subtitle}</span>
                        </div>

                        <h3 className="font-display font-extrabold text-[26px] sm:text-[31px] leading-snug text-light-on-surface text-center group-hover:text-light-secondary transition-colors">
                          {service.title}
                        </h3>

                        <span
                          aria-hidden="true"
                          className="w-16 h-[2px] rounded-full bg-gradient-to-l from-transparent via-gold-accent to-transparent mt-0.5 transition-all duration-300 group-hover:w-24"
                        />
                      </div>

                      <div className="mt-auto pt-4 border-t border-gold-accent/55 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 font-body text-body-sm font-medium text-light-on-surface-variant tabular-nums">
                          <Eye
                            className="w-[18px] h-[18px] text-light-secondary shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:text-gold-deep"
                            strokeWidth={2.1}
                            aria-hidden="true"
                          />
                          <span>{photoCount} صور من أعمالنا</span>
                        </span>

                        <span className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-obsidian text-on-obsidian rounded-md font-label text-label-md whitespace-nowrap transition-all duration-state-change group-hover:bg-gold-bright group-hover:text-on-gold-bright group-active:scale-[0.98]">
                          <span>عرض التفاصيل</span>
                          <ArrowLeft
                            className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`flex flex-col gap-3.5 flex-1 ${
                        isFullWidthFeatured
                          ? 'p-6 sm:p-8 lg:p-10 md:col-span-6 justify-center'
                          : 'p-6 sm:p-7'
                      }`}
                    >
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2 font-label text-label-sm text-light-secondary">
                          <span className="tabular-nums">{service.order}</span>
                          <span aria-hidden="true" className="text-gold-accent/55">
                            /
                          </span>
                          <span className="truncate">{service.subtitle}</span>
                        </div>

                        <h3 className="font-headline text-headline-md text-light-on-surface group-hover:text-light-secondary transition-colors">
                          {service.title}
                        </h3>
                      </div>

                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {service.description}
                      </p>

                      <div className="mt-auto pt-4 border-t border-gold-accent/55 flex items-center justify-between gap-3">
                        <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                          {photoCount} صور من أعمالنا
                        </span>

                        <span className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-obsidian text-on-obsidian rounded-md font-label text-label-md whitespace-nowrap transition-all duration-state-change group-hover:bg-gold-bright group-hover:text-on-gold-bright group-active:scale-[0.98]">
                          <span>عرض التفاصيل</span>
                          <ArrowLeft
                            className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  )}
                </a>
              </ShowcaseImageFrame>
            );
          })}
        </div>
      </div>
    </section>
  );
}
