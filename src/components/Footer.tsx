import { ArrowUp, Clock, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { EXTENDED_SERVICES } from '../data/extendedServices';
import {
  BRAND_INFO,
  CONTACT_INFO,
  SERVICES,
  SOCIAL_LINKS,
  WORKING_HOURS_SCHEDULE,
  type ServiceId,
} from '../data/siteData';
import { buildGeneralWhatsAppUrl, buildServiceRoutePath } from '../utils/quoteUtils';
import { BrandLogo, WhatsAppIcon } from './Icons';

interface FooterProps {
  onSelectServiceId: (serviceId: ServiceId) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenArticles: () => void;
  onNavigatePath?: (path: string) => void;
}

export function Footer({
  onSelectServiceId,
  onNavigateSection,
  onOpenArticles,
  onNavigatePath,
}: FooterProps) {
  const handleDirectPath = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    if (onNavigatePath) {
      onNavigatePath(path);
    }
  };

  const handleServiceLink = (e: React.MouseEvent<HTMLAnchorElement>, serviceId: ServiceId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onSelectServiceId(serviceId);
  };

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    if (sectionId === 'articles') {
      onOpenArticles();
      return;
    }
    onNavigateSection(sectionId);
  };

  return (
    <footer className="relative bg-obsidian text-on-obsidian border-t border-gold-accent/25">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-gold-bright/65 to-transparent"
      />
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 pt-14 pb-24 sm:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-on-obsidian/10">
          <div className="flex flex-col gap-4">
            <a
              href="/"
              onClick={(e) => handleSectionLink(e, 'hero')}
              aria-label={BRAND_INFO.fullName}
              className="inline-flex self-start"
            >
              <BrandLogo size="footer" />
            </a>
            <p className="font-body text-body-sm text-obsidian-muted leading-relaxed">
              شركة متخصصة في تنفيذ أعمال المظلات والسواتر والبرجولات، إلى جانب الهناجر
              والمنشآت، وإنشاء وتجهيز محطات الوقود، وغرف الساندوتش بانل وأعمال المقاولات
              والإنشاءات.
            </p>
            <div className="flex flex-col gap-2 pt-1 border-t border-on-obsidian/10">
              <p className="inline-flex items-start gap-2 font-body text-body-sm text-gold-bright/90">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-gold-bright" aria-hidden="true" />
                <span>نطاق الخدمة: {CONTACT_INFO.serviceArea}</span>
              </p>
              {CONTACT_INFO.commercialRegistration && (
                <p className="inline-flex items-start gap-2 font-body text-body-sm text-on-obsidian-elevated/85">
                  <FileText className="w-4 h-4 shrink-0 mt-0.5 text-gold-accent" aria-hidden="true" />
                  <span>السجل التجاري: {CONTACT_INFO.commercialRegistration}</span>
                </p>
              )}
              {WORKING_HOURS_SCHEDULE.length > 0 && (
                <div className="inline-flex items-start gap-2 font-body text-body-sm text-on-obsidian-elevated/85">
                  <Clock className="w-4 h-4 shrink-0 mt-0.5 text-gold-accent" aria-hidden="true" />
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-on-obsidian">أوقات الدوام الرسمية:</span>
                    {WORKING_HOURS_SCHEDULE.map((item) => (
                      <span key={item.label} className="leading-relaxed">
                        {item.label}:{' '}
                        <span className="tabular-nums text-on-obsidian-elevated/90">
                          {item.hoursLabel}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <h2 className="font-headline text-label-lg text-on-obsidian mb-1">صفحات الموقع</h2>
            {[
              { href: '/', label: 'الرئيسية' },
              { href: '/about/', label: 'من نحن' },
              { href: '/projects/', label: 'معرض الأعمال' },
              { href: '/prices/', label: 'أسعار المظلات والسواتر' },
              { href: '/warranty/', label: 'الضمان ومعايير الجودة' },
              { href: '/balady-car-shade-rules/', label: 'دليل تصاريح بلدي' },
              { href: '/articles/', label: 'المقالات والنصائح' },
              { href: '/contact/', label: 'تواصل معنا' },
              { href: '/privacy-policy/', label: 'سياسة الخصوصية' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  if (item.href === '/') {
                    handleSectionLink(e, 'hero');
                  } else if (item.href === '/articles/') {
                    handleSectionLink(e, 'articles');
                  } else {
                    handleDirectPath(e, item.href);
                  }
                }}
                className="font-body text-body-sm text-on-obsidian-elevated/85 hover:text-gold-bright transition-colors self-start"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-label-lg text-on-obsidian mb-1">أقسام الخدمات</h2>
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={buildServiceRoutePath(service.id)}
                onClick={(e) => handleServiceLink(e, service.id)}
                className="font-body text-body-sm text-on-obsidian-elevated/85 hover:text-gold-bright transition-colors self-start"
              >
                {service.title}
              </a>
            ))}
            {EXTENDED_SERVICES.map((service) => (
              <a
                key={service.id}
                href={buildServiceRoutePath(service.id)}
                onClick={(e) => handleDirectPath(e, buildServiceRoutePath(service.id))}
                className="font-body text-body-sm text-on-obsidian-elevated/85 hover:text-gold-bright transition-colors self-start"
              >
                {service.title}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3.5">
            <h2 className="font-headline text-label-lg text-on-obsidian mb-1">التواصل المباشر</h2>
            <a
              id="btn-call-footer"
              data-event="click_call"
              data-location="footer"
              href={CONTACT_INFO.phoneHref}
              aria-label={`الاتصال بالرقم ${CONTACT_INFO.phoneDisplay}`}
              className="inline-flex items-center gap-2.5 font-mono text-title-lg text-gold-bright hover:text-gold-accent transition-colors tabular-nums self-start"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
            </a>
            <a
              id="btn-email-footer"
              data-event="click_email"
              data-location="footer"
              href={CONTACT_INFO.emailHref}
              className="inline-flex items-center gap-2 font-body text-body-sm text-on-obsidian-elevated/90 hover:text-gold-bright transition-colors self-start"
            >
              <Mail className="w-4 h-4 text-gold-accent shrink-0" aria-hidden="true" />
              <span dir="ltr">{CONTACT_INFO.email}</span>
            </a>
            <a
              id="btn-whatsapp-footer"
              data-event="click_whatsapp"
              data-location="footer"
              href={buildGeneralWhatsAppUrl(CONTACT_INFO.phoneE164)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-whatsapp text-on-whatsapp font-label text-label-md hover:bg-whatsapp-hover active:scale-[0.98] transition-all self-start"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>تواصل معنا</span>
            </a>

            {SOCIAL_LINKS.filter((item) => Boolean(item.href)).length > 0 && (
              <div className="pt-3 border-t border-on-obsidian/10 flex flex-col gap-2">
                <span className="font-label text-label-sm text-obsidian-muted">
                  التواصل الاجتماعي
                </span>
                <ul className="flex flex-wrap items-center gap-2">
                  {SOCIAL_LINKS.filter((item) => Boolean(item.href)).map((item) => (
                    <li key={item.id}>
                      <a
                        id={`btn-social-${item.id}`}
                        data-event={item.id === 'whatsapp' ? 'click_whatsapp' : 'click_social'}
                        data-platform={item.id}
                        data-location="footer"
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-3 py-1.5 rounded-sm border border-gold-accent/40 bg-obsidian-elevated text-on-obsidian font-label text-label-sm hover:border-gold-bright hover:text-gold-bright transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-body-sm text-obsidian-muted">
            © 2026 {BRAND_INFO.contractingTitle}. جميع الحقوق محفوظة.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <p className="font-body text-body-sm text-obsidian-muted">
              المظلات والسواتر · البرجولات والجلسات · الهناجر ومحطات الوقود · المقاولات والإنشاءات
            </p>
            <a
              href="/"
              onClick={(e) => handleSectionLink(e, 'hero')}
              className="group inline-flex items-center gap-1.5 font-label text-label-sm text-gold-bright hover:text-gold-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright rounded-sm"
            >
              <span>العودة للأعلى</span>
              <ArrowUp
                className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

