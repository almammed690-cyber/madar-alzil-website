import { useId } from 'react';
import { BRAND_INFO } from '../data/siteData';

interface BrandLogoProps {
  size?: 'header' | 'footer' | 'compact';
  className?: string;
}

/**
 * الشعار الرسمي لهوية «وارف للمظلات والسواتر» باللونين الأسود والذهبي.
 */
export function BrandLogo({ size = 'header', className = '' }: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const goldMainId = `waref-gold-main-${uid}`;
  const goldLightId = `waref-gold-light-${uid}`;
  const goldDeepId = `waref-gold-deep-${uid}`;
  const goldArchId = `waref-gold-arch-${uid}`;
  const obsidianId = `waref-obsidian-${uid}`;

  const isFooter = size === 'footer';
  const isCompact = size === 'compact';

  // إطار المستطيل الأفقي الأبيض النقي بحدود ذهبية معدنية رفيعة وحواف دائرية خفيفة
  const plateClasses = isFooter
    ? 'rounded-[8px] px-4 py-2.5 sm:px-5 sm:py-3 gap-3 sm:gap-4 shadow-[0_8px_22px_-12px_rgba(0,0,0,0.55)]'
    : isCompact
      ? 'rounded-[5px] px-2 py-1 gap-1.5 shadow-xs'
      : 'rounded-[6px] px-1.5 py-1.5 min-h-[34px] min-[386px]:px-1.5 min-[386px]:py-1.5 min-[386px]:min-h-[38px] sm:px-2 sm:py-1.5 min-[1360px]:px-3 gap-1 min-[386px]:gap-1.5 sm:gap-2 min-[1360px]:gap-2.5 shadow-[0_4px_14px_-8px_rgba(0,0,0,0.5)]';

  const emblemClasses = isFooter
    ? 'w-[86px] sm:w-[104px] h-auto'
    : isCompact
      ? 'w-[48px] h-auto'
      : 'w-[36px] min-[386px]:w-[42px] sm:w-[64px] lg:w-[68px] min-[1360px]:w-[82px] h-auto';

  const dividerHeight = isFooter
    ? 'h-9 sm:h-11'
    : isCompact
      ? 'h-6'
      : 'hidden sm:block sm:h-7 lg:h-8';

  const wordmarkClasses = isFooter
    ? 'text-[27px] sm:text-[32px] leading-[0.98]'
    : isCompact
      ? 'text-[16px] leading-[0.98]'
      : 'text-[14px] min-[386px]:text-[15.5px] sm:text-[20px] lg:text-[21px] min-[1360px]:text-[24px] leading-[0.98]';

  const subtitleClasses = isFooter
    ? 'text-[10.5px] sm:text-[11.5px] tracking-[0.01em]'
    : isCompact
      ? 'text-[6.5px]'
      : 'text-[5.8px] min-[386px]:text-[6.2px] sm:text-[8.2px] lg:text-[8.8px] min-[1360px]:text-[9.8px]';

  const ruleWidth = isFooter
    ? 'w-3.5 sm:w-4'
    : isCompact
      ? 'w-1.5'
      : 'hidden min-[430px]:block min-[430px]:w-1.5 sm:w-2 min-[1360px]:w-3';

  return (
    <span
      dir="rtl"
      className={`relative inline-flex flex-row items-center justify-center shrink-0 select-none bg-[#FFFFFF] border-[1.25px] border-[#C6A25A] ${plateClasses} ${className}`}
    >
      {/* خط داخلي ذهبي بالغ الرقة يبرز الفخامة المعمارية دون ازدحام */}
      {!isCompact && (
        <span
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-[2.5px] rounded-[4px] border border-[#C6A25A]/30"
        />
      )}

      {/* رمز المظلة المعمارية المطوّر من الشعار الأصلي — في الجهة اليمنى */}
      <svg
        viewBox="0 0 220 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`relative z-10 block shrink-0 ${emblemClasses}`}
      >
        <defs>
          <linearGradient id={goldMainId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6CA82" />
            <stop offset="48%" stopColor="#C19640" />
            <stop offset="100%" stopColor="#855E19" />
          </linearGradient>
          <linearGradient id={goldLightId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9A7124" />
            <stop offset="50%" stopColor="#E5C87D" />
            <stop offset="100%" stopColor="#8C651C" />
          </linearGradient>
          <linearGradient id={goldDeepId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#CFA752" />
            <stop offset="100%" stopColor="#6D4B11" />
          </linearGradient>
          <linearGradient id={goldArchId} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#8F671E" />
            <stop offset="50%" stopColor="#E4C678" />
            <stop offset="100%" stopColor="#855E19" />
          </linearGradient>
          <linearGradient id={obsidianId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#23262B" />
            <stop offset="100%" stopColor="#0E1012" />
          </linearGradient>
        </defs>

        {/* الجناح الأيسر المشدود (مستوحى ومطوّر من الرمز الأصلي) */}
        <path
          d="M12 50 C36 33 58 21 78 7 L78 46 C58 37 35 40 12 50 Z"
          fill={`url(#${goldMainId})`}
        />
        <path
          d="M16 48.5 C36 38.5 57 35 77 45.5 L77 31.5 C56 33 35 39 16 48.5 Z"
          fill={`url(#${obsidianId})`}
        />
        <path
          d="M27 42.5 C44 33 61 25.5 76.5 18.5"
          stroke="#F4E2B0"
          strokeWidth="0.9"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />

        {/* الجناح الأيمن المشدود بانسيابية معمارية متعددة الطبقات */}
        <path
          d="M86 7 C120 24 166 30 206 53 C174 37 132 30 86 29 Z"
          fill={`url(#${goldMainId})`}
        />
        <path
          d="M86 14.5 C120 30 162 36 200 57.5 C168 42 128 35.5 86 35.5 Z"
          fill={`url(#${obsidianId})`}
        />
        <path
          d="M86 28 C118 35.5 152 43 183 56.5 C151 45 118 41.5 86 46 Z"
          fill={`url(#${goldDeepId})`}
        />
        <path
          d="M95 16.5 C126 29 160 35.5 189 48.5"
          stroke="#F4E2B0"
          strokeWidth="0.85"
          strokeOpacity="0.55"
          strokeLinecap="round"
        />

        {/* العمود الإنشائي الأوسط مع تاج رأسي هندسي نظيف */}
        <rect
          x="77.5"
          y="4.5"
          width="9"
          height="46.5"
          rx="1.8"
          fill={`url(#${obsidianId})`}
          stroke={`url(#${goldLightId})`}
          strokeWidth="1.4"
        />
        <line
          x1="82"
          y1="7"
          x2="82"
          y2="48"
          stroke="#E5C87D"
          strokeWidth="0.7"
          strokeOpacity="0.5"
        />

        {/* القوس الذهبي الوارف أسفل الأجنحة */}
        <path
          d="M28 71 C74 42 154 43 206 73.5 C154 51 76 50.5 28 71 Z"
          fill={`url(#${goldArchId})`}
        />

        {/* قاعدة معمارية أفقية رفيعة تمنح الشعار رسوخًا واتزانًا */}
        <rect x="54" y="80.1" width="49" height="1.8" rx="0.9" fill={`url(#${goldLightId})`} />
        <rect x="117" y="80.1" width="49" height="1.8" rx="0.9" fill={`url(#${goldLightId})`} />
        <rect x="108" y="79" width="4" height="4" rx="0.6" transform="rotate(45 110 81)" fill="#121417" />
      </svg>

      {/* فاصل عمودي ذهبي بالغ الرقة بين الرمز والنص */}
      <span
        aria-hidden="true"
        className={`relative z-10 w-[1px] shrink-0 bg-gradient-to-b from-transparent via-[#C6A25A]/75 to-transparent ${dividerHeight}`}
      />

      {/* الكتلة النصية في الجهة اليسرى: «وارف» أبرز، وأسفلها حرفيًا «للمظلات والسواتر بالرياض» */}
      <span className="relative z-10 flex flex-col items-center justify-center shrink-0">
        <span
          className={`font-display font-extrabold tracking-tight text-[#101214] whitespace-nowrap ${wordmarkClasses}`}
        >
          {BRAND_INFO.shortName}
        </span>

        {/* خط تزييني ذهبي رفيع أسفل كلمة وارف (مخفي في شعار الهيدر الصغير فقط) */}
        {(isFooter || isCompact) && (
          <span className={`inline-flex items-center justify-center ${isFooter ? 'gap-1.5 mt-1' : 'gap-1 mt-0.5'}`}>
            <span
              aria-hidden="true"
              className={`h-[1px] rounded-full bg-gradient-to-l from-[#B48936] to-[#E2C374] ${ruleWidth}`}
            />
            <span
              className={`font-body font-extrabold text-[#14171B] whitespace-nowrap leading-none ${subtitleClasses}`}
            >
              للمظلات والسواتر بالرياض
            </span>
            <span
              aria-hidden="true"
              className={`h-[1px] rounded-full bg-gradient-to-r from-[#B48936] to-[#E2C374] ${ruleWidth}`}
            />
          </span>
        )}
      </span>
    </span>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.96 9.96 0 0 0 12.03 22C17.55 22 22.04 17.52 22.04 12S17.55 2 12.03 2Zm0 18.23a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.04.8.81-2.96-.2-.31A8.17 8.17 0 0 1 3.81 12c0-4.53 3.69-8.22 8.22-8.22s8.22 3.69 8.22 8.22-3.69 8.23-8.22 8.23Zm4.51-6.16c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.17-.29.19-.54.06-.25-.12-1.04-.38-1.99-1.22-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.17 1.74 2.66 4.21 3.72.59.25 1.05.41 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.67-1.17.21-.58.21-1.07.14-1.17-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}
