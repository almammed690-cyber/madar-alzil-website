import { CONTACT_INFO, type ServiceId } from '../data/siteData';

interface FooterProps {
  onSelectServiceId: (serviceId: ServiceId) => void;
}

export function Footer({ onSelectServiceId }: FooterProps) {
  const handleServiceLink = (e: React.MouseEvent<HTMLAnchorElement>, serviceId: ServiceId) => {
    e.preventDefault();
    onSelectServiceId(serviceId);
  };

  return (
    <footer className="bg-obsidian text-on-obsidian border-t border-gold-accent/30">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-section-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl border-b border-obsidian-muted/20">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <div
                className="w-9 h-9 rounded bg-obsidian-elevated border border-gold-accent flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 32 32"
                  className="w-5 h-5 text-gold-bright"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 22L16 8L28 22" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 22H24" strokeLinecap="round" />
                  <path d="M16 8V26" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-headline text-title-lg text-on-obsidian">مدار الظل</span>
            </div>
            <p className="font-body text-body-md text-gold-bright">نصنع الظل.. ونرتقي بالجمال</p>
            <p className="font-body text-body-sm text-on-obsidian-elevated">
              مؤسسة هندسية متخصصة في تصميم وتنفيذ المظلات والسواتر والبرجولات بأعلى معايير الجودة.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-lg text-on-obsidian mb-1">روابط سريعة</h3>
            <a
              href="#hero"
              className="font-body text-body-md text-on-obsidian-elevated hover:text-gold-bright transition-colors"
            >
              الرئيسية
            </a>
            <a
              href="#services"
              className="font-body text-body-md text-on-obsidian-elevated hover:text-gold-bright transition-colors"
            >
              خدماتنا
            </a>
            <a
              href="#projects"
              className="font-body text-body-md text-on-obsidian-elevated hover:text-gold-bright transition-colors"
            >
              معرض المشاريع
            </a>
            <a
              href="#why-us"
              className="font-body text-body-md text-on-obsidian-elevated hover:text-gold-bright transition-colors"
            >
              لماذا مدار الظل
            </a>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-lg text-on-obsidian mb-1">خدماتنا</h3>
            <a
              href="#services"
              onClick={(e) => handleServiceLink(e, 'car-shades')}
              className="font-body text-body-md text-on-obsidian-elevated hover:text-gold-bright transition-colors"
            >
              مظلات سيارات كابولي
            </a>
            <a
              href="#services"
              onClick={(e) => handleServiceLink(e, 'fences')}
              className="font-body text-body-md text-on-obsidian-elevated hover:text-gold-bright transition-colors"
            >
              سواتر قص ليزر
            </a>
            <a
              href="#services"
              onClick={(e) => handleServiceLink(e, 'pergolas')}
              className="font-body text-body-md text-on-obsidian-elevated hover:text-gold-bright transition-colors"
            >
              برجولات حدائق
            </a>
            <a
              href="#services"
              onClick={(e) => handleServiceLink(e, 'seating')}
              className="font-body text-body-md text-on-obsidian-elevated hover:text-gold-bright transition-colors"
            >
              جلسات خارجية
            </a>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-lg text-on-obsidian mb-1">معلومات التواصل</h3>
            <a
              href={CONTACT_INFO.phoneHref}
              aria-label={`الاتصال بالرقم ${CONTACT_INFO.phoneDisplay}`}
              className="font-headline text-title-lg text-gold-bright hover:text-gold-accent transition-colors tabular-nums self-start"
              dir="ltr"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-obsidian-muted">
            © ٢٠٢٦ مدار الظل للمظلات والسواتر. جميع الحقوق محفوظة.
          </p>
          <p className="font-body text-body-sm text-obsidian-muted">
            تصميم وتنفيذ المظلات والسواتر والبرجولات
          </p>
        </div>
      </div>
    </footer>
  );
}
