import { Phone } from 'lucide-react';
import { CONTACT_INFO, type ServiceId } from '../data/siteData';
import { BrandMark, WhatsAppIcon } from './Icons';

interface FooterProps {
  onSelectServiceId: (serviceId: ServiceId) => void;
}

export function Footer({ onSelectServiceId }: FooterProps) {
  const handleServiceLink = (e: React.MouseEvent<HTMLAnchorElement>, serviceId: ServiceId) => {
    e.preventDefault();
    onSelectServiceId(serviceId);
  };

  return (
    <footer className="bg-obsidian text-on-obsidian border-t border-gold-accent/25">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-on-obsidian/10">
          <div className="flex flex-col gap-4">
            <a href="#hero" className="inline-flex items-center gap-3 self-start">
              <span className="w-9 h-9 rounded-sm bg-obsidian-elevated border border-gold-accent/50 flex items-center justify-center text-gold-bright shrink-0">
                <BrandMark className="w-5 h-5" />
              </span>
              <span className="font-headline text-title-lg text-on-obsidian">مدار الظل</span>
            </a>
            <p className="font-body text-body-sm text-obsidian-muted leading-relaxed">
              تصميم وتنفيذ مظلات السيارات، السواتر المعمارية، البرجولات، والجلسات الخارجية
              بمواصفات عملية وتشطيبات متقنة.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-label-lg text-on-obsidian mb-1">روابط سريعة</h3>
            <a
              href="#hero"
              className="font-body text-body-sm text-on-obsidian-elevated/85 hover:text-gold-bright transition-colors self-start"
            >
              الرئيسية
            </a>
            <a
              href="#services"
              className="font-body text-body-sm text-on-obsidian-elevated/85 hover:text-gold-bright transition-colors self-start"
            >
              خدماتنا
            </a>
            <a
              href="#projects"
              className="font-body text-body-sm text-on-obsidian-elevated/85 hover:text-gold-bright transition-colors self-start"
            >
              معرض الأعمال
            </a>
            <a
              href="#why-us"
              className="font-body text-body-sm text-on-obsidian-elevated/85 hover:text-gold-bright transition-colors self-start"
            >
              عن الشركة
            </a>
            <a
              href="#contact"
              className="font-body text-body-sm text-on-obsidian-elevated/85 hover:text-gold-bright transition-colors self-start"
            >
              تواصل معنا
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-label-lg text-on-obsidian mb-1">خدماتنا</h3>
            <a
              href="#services"
              onClick={(e) => handleServiceLink(e, 'car-shades')}
              className="font-body text-body-sm text-on-obsidian-elevated/85 hover:text-gold-bright transition-colors self-start"
            >
              مظلات السيارات
            </a>
            <a
              href="#services"
              onClick={(e) => handleServiceLink(e, 'fences')}
              className="font-body text-body-sm text-on-obsidian-elevated/85 hover:text-gold-bright transition-colors self-start"
            >
              السواتر المعمارية
            </a>
            <a
              href="#services"
              onClick={(e) => handleServiceLink(e, 'pergolas')}
              className="font-body text-body-sm text-on-obsidian-elevated/85 hover:text-gold-bright transition-colors self-start"
            >
              البرجولات
            </a>
            <a
              href="#services"
              onClick={(e) => handleServiceLink(e, 'seating')}
              className="font-body text-body-sm text-on-obsidian-elevated/85 hover:text-gold-bright transition-colors self-start"
            >
              الجلسات الخارجية
            </a>
          </div>

          <div className="flex flex-col gap-3.5">
            <h3 className="font-headline text-label-lg text-on-obsidian mb-1">التواصل المباشر</h3>
            <a
              href={CONTACT_INFO.phoneHref}
              aria-label={`الاتصال بالرقم ${CONTACT_INFO.phoneDisplay}`}
              className="inline-flex items-center gap-2.5 font-headline text-title-lg text-gold-bright hover:text-gold-accent transition-colors tabular-nums self-start"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>
            </a>
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-label text-label-md text-on-obsidian-elevated hover:text-gold-bright transition-colors self-start"
            >
              <WhatsAppIcon className="w-4 h-4 text-gold-bright shrink-0" />
              <span>مراسلة عبر واتساب</span>
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-body-sm text-obsidian-muted">
            © ٢٠٢٦ مدار الظل. جميع الحقوق محفوظة.
          </p>
          <p className="font-body text-body-sm text-obsidian-muted">
            المظلات والسواتر والبرجولات والجلسات الخارجية
          </p>
        </div>
      </div>
    </footer>
  );
}
