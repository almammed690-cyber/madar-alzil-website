import { SERVICES, type ServiceItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-light-surface py-section-sm lg:py-section-lg scroll-mt-20">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-lg text-light-secondary">خدماتنا الهندسية</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              تخصصنا في صياغة الظل والجمال
            </h2>
          </div>
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant max-w-md">
            حلول متكاملة تجمع بين الصلابة الإنشائية واللمسة المعمارية الفاخرة للفلل والقصور والمشاريع.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col transition-transform duration-card-hover ease-card-hover hover:-translate-y-1 hover:border-gold-accent"
            >
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="text-right flex flex-col flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-obsidian-elevated">
                  <ResilientImage
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover transition-transform duration-card-hover ease-card-hover hover:scale-105"
                  />
                </div>
                <div className="p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-sm flex-1 w-full">
                  <header className="flex flex-col gap-0.5">
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      {service.title}
                    </h3>
                    <p className="font-label text-label-md text-light-secondary">
                      {service.subtitle}
                    </p>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {service.description}
                  </p>
                  <div className="mt-auto pt-3 flex items-center gap-1.5 font-label text-label-md text-light-secondary">
                    <span>عرض المواصفات الهندسية</span>
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      arrow_back
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
