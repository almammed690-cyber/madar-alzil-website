import { useId, useState } from 'react';
import { CONTACT_INFO, HERO_HIGHLIGHTS, SERVICES, type ServiceId } from '../data/siteData';
import { buildGeneralWhatsAppUrl } from '../utils/quoteUtils';
import { WhatsAppIcon } from './Icons';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onQuoteClick: () => void;
  onOpenServicePage: (serviceId: ServiceId) => void;
}

const HERO_STRIP_ORDER: readonly { id: ServiceId; label: string }[] = [
  { id: 'car-shades', label: 'مظلات السيارات' },
  { id: 'pergolas', label: 'برجولات وجلسات' },
  { id: 'outdoor-shades', label: 'المظلات الخارجية' },
  { id: 'fences', label: 'أعمال السواتر' },
  { id: 'misc', label: 'المقاولات والساندوتش بانل' },
];

export function HeroSection({ onQuoteClick, onOpenServicePage }: HeroSectionProps) {
  const [activeStripId, setActiveStripId] = useState<ServiceId>('car-shades');
  const uid = useId().replace(/:/g, '');
  const goldMainId = `hero-gold-main-${uid}`;
  const goldDeepId = `hero-gold-deep-${uid}`;
  const goldPoleId = `hero-gold-pole-${uid}`;
  const swoopGoldId = `hero-swoop-gold-${uid}`;

  const whatsappUrl = buildGeneralWhatsAppUrl(CONTACT_INFO.phoneDisplay);
  const stripItems = HERO_STRIP_ORDER.map((entry) => {
    const service = SERVICES.find((s) => s.id === entry.id);
    return service ? { ...entry, service } : null;
  }).filter((item): item is { id: ServiceId; label: string; service: (typeof SERVICES)[number] } => item !== null);

  return (
    <section
      id="hero"
      className="relative bg-[#07090D] text-white overflow-hidden scroll-mt-20 min-h-[calc(100svh-64px)] lg:min-h-[calc(100svh-80px)] flex flex-col justify-between"
    >
      {/* خلفية واقعية داكنة لمظلات حديثة مع أبراج الرياض وبرج المملكة وقت الغروب */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <picture className="block w-full h-full">
          <source
            media="(min-width: 768px)"
            type="image/webp"
            srcSet="/images/optimized/warif-hero-riyadh-desktop-960w.webp 960w, /images/optimized/warif-hero-riyadh-desktop-1376w.webp 1376w"
            sizes="100vw"
            width={1376}
            height={768}
          />
          <source
            media="(min-width: 768px)"
            srcSet="/images/optimized/warif-hero-riyadh-desktop.jpg"
            width={1376}
            height={768}
          />
          <source
            type="image/webp"
            srcSet="/images/optimized/warif-hero-riyadh-mobile-480w.webp 480w, /images/optimized/warif-hero-riyadh-mobile-768w.webp 768w"
            sizes="100vw"
            width={768}
            height={1376}
          />
          <img
            src="/images/optimized/warif-hero-riyadh-mobile.jpg"
            alt="مظلات سيارات حديثة في الرياض مع برج المملكة وأبراج المدينة وقت الغروب"
            width={768}
            height={1376}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </picture>

        {/* طبقات تظليل متوازنة لوضوح النصوص وإبراز تفاصيل المظلة وبرج المملكة */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/56 via-[#090B10]/20 to-[#07080B]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,6,9,0.36)_0%,rgba(5,6,9,0.12)_62%,rgba(5,6,9,0.42)_100%)]" />
      </div>

      {/* المحتوى الرئيسي في منتصف واجهة البداية */}
      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 lg:pt-8 pb-20 sm:pb-20 lg:pb-20 flex-1 flex flex-col items-center justify-between gap-5 sm:gap-6">
        {/* أعلى الواجهة: رمز المظلة + وارف للمظلات والسواتر في سطر واحد */}
        <div
          className="flex flex-col items-center text-center gap-2 sm:gap-3"
        >
          <svg
            viewBox="0 0 260 92"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="w-[155px] sm:w-[205px] lg:w-[235px] h-auto drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)]"
          >
            <defs>
              <linearGradient id={goldMainId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FCE7A2" />
                <stop offset="50%" stopColor="#DFB654" />
                <stop offset="100%" stopColor="#9A6D1C" />
              </linearGradient>
              <linearGradient id={goldDeepId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9A6D1C" />
                <stop offset="50%" stopColor="#F4D782" />
                <stop offset="100%" stopColor="#9A6D1C" />
              </linearGradient>
              <linearGradient id={goldPoleId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="45%" stopColor="#E6E0D0" />
                <stop offset="100%" stopColor="#9D8348" />
              </linearGradient>
            </defs>

            {/* الجناح الأيسر */}
            <path
              d="M28 58 C60 40 90 25 123 7 L123 36 C90 42 58 49 28 58 Z"
              fill={`url(#${goldMainId})`}
            />
            <path
              d="M20 66 C56 49 88 38 123 31 L123 41 C88 45 55 53 20 66 Z"
              fill={`url(#${goldDeepId})`}
              opacity="0.95"
            />
            {/* الجناح الأيمن */}
            <path
              d="M137 7 C170 25 200 40 232 58 C202 49 170 42 137 36 Z"
              fill={`url(#${goldMainId})`}
            />
            <path
              d="M137 31 C172 38 204 49 240 66 C205 53 172 45 137 41 Z"
              fill={`url(#${goldDeepId})`}
              opacity="0.95"
            />
            {/* القوس السفلي المتدرج */}
            <path
              d="M6 82 C68 42 192 42 254 82 C192 50 68 50 6 82 Z"
              fill={`url(#${goldDeepId})`}
            />
            {/* العمود المركزي */}
            <path
              d="M126 6 L130 3 L134 6 L136 53 L124 53 Z"
              fill={`url(#${goldPoleId})`}
              stroke="#C99E3D"
              strokeWidth="1.2"
            />
            <rect x="128.5" y="10" width="3" height="39" rx="1.5" fill="#FFFFFF" opacity="0.7" />
          </svg>

          <div className="inline-flex items-center justify-center gap-2.5 sm:gap-4">
            <span
              aria-hidden="true"
              className="w-7 sm:w-16 lg:w-20 h-[2px] rounded-full bg-gradient-to-l from-[#FFE48E] via-[#D9AE47] to-transparent shadow-[0_0_12px_rgba(247,214,116,0.75)]"
            />
            <span className="font-display font-extrabold text-[18px] min-[400px]:text-[21px] sm:text-[28px] lg:text-[32px] leading-tight whitespace-nowrap drop-shadow-[0_4px_14px_rgba(0,0,0,0.92)]">
              <span className="bg-gradient-to-b from-[#FFF1C2] via-[#E5BE5C] to-[#AD7F22] bg-clip-text text-transparent">
                وارف
              </span>
              <span className="text-[#F8F8F8]"> للمظلات والسواتر</span>
            </span>
            <span
              aria-hidden="true"
              className="w-7 sm:w-16 lg:w-20 h-[2px] rounded-full bg-gradient-to-r from-[#FFE48E] via-[#D9AE47] to-transparent shadow-[0_0_12px_rgba(247,214,116,0.75)]"
            />
          </div>
        </div>

        {/* منتصف وأسفل الواجهة: العنوان الرئيسي + وصف الخدمات + خصم 30% + زرا الاتصال والواتساب */}
        <div className="w-full flex flex-col items-center text-center gap-3 sm:gap-4 mt-auto">
          <h1
            className="flex flex-col items-center gap-0.5 sm:gap-1 font-display font-extrabold leading-[1.08] tracking-tight text-balance"
          >
            <span className="text-[36px] min-[400px]:text-[42px] sm:text-[56px] lg:text-[68px] text-[#F8F8F8] drop-shadow-[0_6px_22px_rgba(0,0,0,0.95)]">
              مظلات وسواتر
            </span>
            <span className="relative inline-flex items-center justify-center gap-3 sm:gap-5">
              <span
                aria-hidden="true"
                className="w-10 sm:w-20 lg:w-24 h-[2.5px] rounded-full bg-gradient-to-l from-[#F6DA85] via-[#C99B3B] to-transparent shadow-[0_0_12px_rgba(242,212,126,0.65)]"
              />
              <span className="text-[48px] min-[400px]:text-[56px] sm:text-[74px] lg:text-[88px] bg-gradient-to-b from-[#FFF1BE] via-[#E8BE59] to-[#B07E1E] bg-clip-text text-transparent drop-shadow-[0_6px_24px_rgba(0,0,0,0.95)] pb-2.5 leading-[1.08]">
                الرياض
              </span>
              <span
                aria-hidden="true"
                className="w-10 sm:w-20 lg:w-24 h-[2.5px] rounded-full bg-gradient-to-r from-[#F6DA85] via-[#C99B3B] to-transparent shadow-[0_0_12px_rgba(242,212,126,0.65)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 -bottom-1 h-[1.5px] bg-gradient-to-r from-transparent via-[#F7DE8F]/90 to-transparent shadow-[0_0_18px_3px_rgba(244,211,116,0.65)]"
              />
            </span>
          </h1>

          <p
            className="max-w-[540px] sm:max-w-[650px] font-body font-bold text-[15px] sm:text-[18px] lg:text-[20px] leading-[1.65] text-[#F5F5F5] text-balance drop-shadow-[0_3px_14px_rgba(0,0,0,0.98)]"
          >
            مظلات وسواتر وبرجولات بتصاميم عصرية وخامات عالية الجودة، نوفر حلولاً متنوعة
            تجمع بين المتانة والجمال والراحة.
          </p>

          <div
            className="font-display font-extrabold text-[28px] sm:text-[34px] lg:text-[40px] leading-none tracking-tight flex items-baseline justify-center gap-2 drop-shadow-[0_5px_18px_rgba(0,0,0,0.95)] pt-0.5"
            aria-label="خصم 30%"
          >
            <span className="text-[#F8F8F8]">خصم</span>
            <span className="bg-gradient-to-b from-[#FFF2BF] via-[#E8BE59] to-[#B07E1E] bg-clip-text text-transparent tabular-nums">
              30%
            </span>
          </div>

          {/* أزرار الاتصال وطلب عرض السعر والواتساب متوازنة في منتصف الواجهة */}
          <div
            className="w-full max-w-[380px] sm:max-w-[540px] md:max-w-[820px] lg:max-w-[880px] grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4 lg:gap-5 pt-1.5 sm:pt-2.5 items-stretch"
          >
            <a
              id="btn-call-hero"
              data-event="click_call"
              data-location="hero"
              href={CONTACT_INFO.phoneHref}
              aria-label={`اتصل بنا الآن على الرقم ${CONTACT_INFO.phoneDisplay}`}
              className="group order-1 inline-flex items-center justify-center gap-2 sm:gap-3 min-h-[58px] sm:min-h-[68px] px-2.5 sm:px-6 py-2 rounded-full bg-[#0A0B0E]/82 backdrop-blur-sm border-[1.75px] border-[#D9B45A] shadow-[0_0_24px_-6px_rgba(217,180,90,0.6),inset_0_1px_0_rgba(255,243,204,0.3)] text-white font-display font-bold text-[13.5px] sm:text-[19px] leading-tight transition-all duration-200 hover:bg-[#14161B]/90 hover:border-[#F2D57E] hover:shadow-[0_0_30px_-4px_rgba(242,213,126,0.75)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D57E]"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 sm:w-12 sm:h-12 rounded-full shrink-0 bg-gradient-to-br from-[#F6DC8A] via-[#C99B3B] to-[#8C6418] text-white shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  aria-hidden="true"
                >
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
                </svg>
              </span>
              <span className="text-center whitespace-nowrap">اتصل بنا الآن</span>
            </a>

            <a
              id="btn-quote-hero"
              data-event="click_quote"
              data-location="hero"
              href="/#quote-form"
              onClick={(event) => {
                if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                  event.preventDefault();
                  onQuoteClick();
                }
              }}
              aria-label="اطلب عرض سعر عبر الانتقال إلى نموذج طلب عرض السعر"
              className="group order-3 md:order-2 col-span-2 md:col-span-1 justify-self-center md:justify-self-stretch w-full max-w-[235px] sm:max-w-[270px] md:max-w-none inline-flex items-center justify-center gap-2 sm:gap-3 min-h-[58px] sm:min-h-[68px] px-4 sm:px-6 py-2 rounded-full bg-[#0A0B0E]/82 backdrop-blur-sm border-[1.75px] border-[#D9B45A] shadow-[0_0_24px_-6px_rgba(217,180,90,0.6),inset_0_1px_0_rgba(255,243,204,0.3)] text-white font-display font-bold text-[13.5px] sm:text-[19px] leading-tight transition-all duration-200 hover:bg-[#14161B]/90 hover:border-[#F2D57E] hover:shadow-[0_0_30px_-4px_rgba(242,213,126,0.75)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D57E]"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 sm:w-12 sm:h-12 rounded-full shrink-0 bg-gradient-to-br from-[#F6DC8A] via-[#C99B3B] to-[#8C6418] text-white shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  aria-hidden="true"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                  <path d="M14 2v6h6" />
                  <path d="M8 13h8" />
                  <path d="M8 17h5" />
                </svg>
              </span>
              <span className="text-center whitespace-nowrap">اطلب عرض سعر</span>
            </a>

            <a
              id="btn-whatsapp-hero"
              data-event="click_whatsapp"
              data-location="hero"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`تواصل معنا عبر الواتس على الرقم ${CONTACT_INFO.phoneDisplay}`}
              className="group order-2 md:order-3 inline-flex items-center justify-center gap-2 sm:gap-3 min-h-[58px] sm:min-h-[68px] px-2.5 sm:px-6 py-2 rounded-full bg-[#0A0B0E]/82 backdrop-blur-sm border-[1.75px] border-[#D9B45A] shadow-[0_0_24px_-6px_rgba(217,180,90,0.6),inset_0_1px_0_rgba(255,243,204,0.3)] text-white font-display font-bold text-[12.5px] sm:text-[17px] leading-tight transition-all duration-200 hover:bg-[#14161B]/90 hover:border-[#F2D57E] hover:shadow-[0_0_30px_-4px_rgba(242,213,126,0.75)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 sm:w-12 sm:h-12 rounded-full shrink-0 bg-[#25D366] ring-2 ring-white/95 text-white shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                <WhatsAppIcon className="w-5 h-5 sm:w-7 sm:h-7" />
              </span>
              <span className="text-center">
                تواصل معنا عبر الواتس
              </span>
            </a>
          </div>

          {/* شريط التنقل الأفقي لأقسام الخدمات بصور مصغرة وإطارات ذهبية */}
          <nav
            aria-label="التنقل السريع بين أقسام الخدمات"
            className="w-full max-w-[380px] sm:max-w-[580px] md:max-w-[820px] lg:max-w-[920px] mt-1 sm:mt-2 rounded-2xl bg-[#101216]/72 backdrop-blur-md border border-[#C9A45C]/55 p-2 sm:p-2.5 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.85)]"
          >
            <div className="flex flex-row items-stretch gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth md:grid md:grid-cols-5 md:overflow-visible">
              {stripItems.map(({ id, label, service }) => {
                const isActive = activeStripId === id;
                return (
                  <a
                    key={id}
                    href={`/services/${id}/`}
                    onMouseEnter={() => setActiveStripId(id)}
                    onFocus={() => setActiveStripId(id)}
                    onClick={(event) => {
                      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                        event.preventDefault();
                        setActiveStripId(id);
                        onOpenServicePage(id);
                      }
                    }}
                    aria-label={service.title}
                    className={`group relative block w-[104px] sm:w-[132px] md:w-auto h-[68px] sm:h-[78px] lg:h-[88px] shrink-0 snap-start rounded-[10px] sm:rounded-[12px] overflow-hidden bg-[#0A0B0E] transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D57E] ${
                      isActive
                        ? 'border-[1.75px] border-[#F0D388] ring-1 ring-[#F0D388]/35 shadow-[0_0_16px_-4px_rgba(240,211,136,0.6)]'
                        : 'border border-[#C9A45C]/45 hover:border-[#F0D388]/85'
                    }`}
                  >
                    <ResilientImage
                      src={service.primaryImage.url}
                      alt={service.primaryImage.alt}
                      variant="thumb"
                      sizes="(max-width: 639px) 104px, (max-width: 767px) 132px, 168px"
                      width={240}
                      height={180}
                      loading="eager"
                      decoding="async"
                      fallbackTitle={label}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/32 to-transparent"
                    />
                    <span className="pointer-events-none absolute inset-x-1.5 bottom-1.5 text-center font-display font-bold text-[10.5px] sm:text-[11.5px] lg:text-[12.5px] leading-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] truncate">
                      {label}
                    </span>
                  </a>
                );
              })}
            </div>
          </nav>

          {/* قائمة أقسام الأعمال الرئيسية (أعمال المظلات والسواتر / البرجولات / المقاولات والهناجر) */}
          <div
            className="w-full max-w-[380px] sm:max-w-[580px] md:max-w-[820px] lg:max-w-[920px] rounded-2xl bg-[#101216]/76 backdrop-blur-md border border-[#C9A45C]/55 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.88)] overflow-hidden"
          >
            <div className="flex flex-col divide-y divide-[#C9A45C]/25 md:grid md:grid-cols-3 md:divide-y-0 md:divide-x md:divide-x-reverse md:divide-[#C9A45C]/25">
              {HERO_HIGHLIGHTS.map((item) => (
                <a
                  key={item.targetHref}
                  href={item.targetHref}
                  onClick={(event) => {
                    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                      const targetId = item.targetHref.replace(/^#/, '');
                      const el = document.getElementById(targetId);
                      if (el) {
                        event.preventDefault();
                        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
                        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
                      }
                    }
                  }}
                  className="group relative flex flex-col justify-between px-5 py-4 sm:px-6 sm:py-5 text-right transition-colors duration-200 hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F2D57E]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-display font-bold text-[17px] sm:text-[18.5px] leading-snug text-white group-hover:text-[#F6DC8A] transition-colors">
                      {item.label}
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0 mt-1 text-[#C9A45C]/80 group-hover:text-[#F6DC8A] group-hover:-translate-x-1 transition-all duration-200"
                    >
                      <path d="M19 12H5" />
                      <path d="m12 19-7-7 7-7" />
                    </svg>
                  </div>
                  <p className="mt-1.5 font-body text-[13px] sm:text-[13.5px] leading-[1.6] text-[#D8D5CD]">
                    {item.sublabel}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* شريط منحني أسود وذهبي أنيق أسفل الواجهة */}
      <svg
        viewBox="0 0 1440 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 w-full h-[38px] sm:h-[52px] lg:h-[64px]"
      >
        <defs>
          <linearGradient id={swoopGoldId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A67A23" />
            <stop offset="35%" stopColor="#F1D47F" />
            <stop offset="65%" stopColor="#C89B3B" />
            <stop offset="100%" stopColor="#8F671B" />
          </linearGradient>
        </defs>
        <path
          d="M0 16 C380 56 1060 56 1440 16 L1440 68 L0 68 Z"
          fill="#07080B"
        />
        <path
          d="M0 16 C380 56 1060 56 1440 16 L1440 22 C1060 62 380 62 0 22 Z"
          fill={`url(#${swoopGoldId})`}
        />
      </svg>
    </section>
  );
}
