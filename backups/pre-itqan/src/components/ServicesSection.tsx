import { ArrowLeft } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-light-surface py-section-sm lg:py-section-lg scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-12 lg:gap-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-light-outline-variant pb-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-md text-light-secondary">خدماتنا</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              حلول متكاملة للمظلات والسواتر والبرجولات
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            ننفذ أعمال التظليل والخصوصية والجلسات الخارجية بمقاسات مخصصة وتفاصيل هندسية
            متناسقة مع واجهة كل مبنى.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col transition-colors duration-state-change hover:border-gold-accent"
            >
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="text-right flex flex-col flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-secondary cursor-pointer"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-obsidian">
                  <ResilientImage
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 lg:p-8 flex flex-col gap-3 flex-1 w-full">
                  <div className="flex items-center gap-2.5 text-label-md text-light-secondary font-label">
                    <span className="tabular-nums">{service.order}</span>
                    <span aria-hidden="true" className="text-light-outline-variant">/</span>
                    <span>{service.subtitle}</span>
                  </div>

                  <h3 className="font-headline text-headline-md text-light-on-surface group-hover:text-light-secondary transition-colors">
                    {service.title}
                  </h3>

                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {service.description}
                  </p>

                  <div className="mt-auto pt-5 border-t border-light-outline-variant/70 flex items-center justify-between font-label text-label-md text-light-on-surface group-hover:text-light-secondary transition-colors">
                    <span>عرض المواصفات والتفاصيل</span>
                    <ArrowLeft
                      className="w-4 h-4 transition-transform duration-state-change group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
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
