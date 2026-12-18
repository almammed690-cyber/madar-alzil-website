import { ArrowUp, Phone } from 'lucide-react';
import {
  BRAND_INFO,
  CONTACT_INFO,
  NAV_ITEMS,
  SERVICES,
  type ServiceId,
} from '../data/siteData';
import { buildGeneralWhatsAppUrl, buildServiceRoutePath } from '../utils/quoteUtils';
import { BrandLogo, WhatsAppIcon } from './Icons';

interface FooterProps {
  onSelectServiceId: (serviceId: ServiceId) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenArticles: () => void;
}

export function Footer({ onSelectServiceId, onNavigateSection, onOpenArticles }: FooterProps) {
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
            <p className="font-label text-label-sm text-gold-bright/90">
              الرياض — المملكة العربية السعودية
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-label-lg text-on-obsidian mb-1">أقسام الموقع</h3>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleSectionLink(e, item.id)}
                className="font-body text-body-sm text-on-obsidian-elevated/85 hover:text-gold-bright transition-colors self-start"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/#guide"
              onClick={(e) => handleSectionLink(e, 'guide')}
              className="font-body text-body-sm text-on-obsidian-elevated/85 hover:text-gold-bright transition-colors self-start"
            >
              آلية التنفيذ
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-label-lg text-on-obsidian mb-1">أقسام الخدمات</h3>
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
          </div>

          <div className="flex flex-col gap-3.5">
            <h3 className="font-headline text-label-lg text-on-obsidian mb-1">التواصل المباشر</h3>
            <a
              href={CONTACT_INFO.phoneHref}
              aria-label={`الاتصال بالرقم ${CONTACT_INFO.phoneDisplay}`}
              className="inline-flex items-center gap-2.5 font-mono text-title-lg text-gold-bright hover:text-gold-accent transition-colors tabular-nums self-start"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
            </a>
            <a
              href={buildGeneralWhatsAppUrl(CONTACT_INFO.phoneDisplay)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-whatsapp text-on-whatsapp font-label text-label-md hover:bg-whatsapp-hover active:scale-[0.98] transition-all self-start"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>تواصل معنا</span>
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-body-sm text-obsidian-muted">
            © ٢٠٢٦ {BRAND_INFO.contractingTitle}. جميع الحقوق محفوظة.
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
