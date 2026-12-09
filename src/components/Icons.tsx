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
  const goldArchId = `waref-gold-arch-${uid}`;
  const goldDeepId = `waref-gold-deep-${uid}`;

  const plateClasses =
    size === 'footer'
      ? 'px-4 py-2 rounded-sm bg-[#FAF9F6] border border-gold-accent/65 shadow-sm'
      : size === 'compact'
        ? 'px-2.5 py-1 rounded-sm bg-[#FAF9F6] border border-gold-accent/55'
        : 'px-2.5 py-1 lg:px-3.5 lg:py-1 rounded-sm bg-[#FAF9F6] border border-gold-accent/65 shadow-xs';

  const emblemClasses =
    size === 'footer'
      ? 'w-[126px] sm:w-[144px] h-auto'
      : size === 'compact'
        ? 'w-[78px] h-auto'
        : 'w-[84px] sm:w-[96px] lg:w-[108px] h-auto';

  const wordmarkClasses =
    size === 'footer'
      ? 'text-[28px] sm:text-[32px] leading-[1.02]'
      : size === 'compact'
        ? 'text-[18px] leading-[1.02]'
        : 'text-[19px] sm:text-[21px] lg:text-[24px] leading-[1.02]';

  const subtitleClasses =
    size === 'footer'
      ? 'text-[10.5px] sm:text-[11.5px]'
      : size === 'compact'
        ? 'text-[7.5px]'
        : 'text-[7.5px] sm:text-[8.5px] lg:text-[9.5px]';

  const ruleWidth =
    size === 'footer'
      ? 'w-5 sm:w-6'
      : size === 'compact'
        ? 'w-2.5'
        : 'w-3 sm:w-3.5 lg:w-4';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center shrink-0 select-none ${plateClasses} ${className}`}
    >
      {/* رمز المظلة المعمارية المشدودة والقوس الذهبي */}
      <svg
        viewBox="0 0 220 74"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`block -mb-1.5 ${emblemClasses}`}
      >
        <defs>
          <linearGradient id={goldMainId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F1D58E" />
            <stop offset="48%" stopColor="#C89B41" />
            <stop offset="100%" stopColor="#8B6117" />
          </linearGradient>
          <linearGradient id={goldArchId} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#9C6F1E" />
            <stop offset="50%" stopColor="#E6C36B" />
            <stop offset="100%" stopColor="#8E6316" />
          </linearGradient>
          <linearGradient id={goldDeepId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D6AE59" />
            <stop offset="100%" stopColor="#6D4B11" />
          </linearGradient>
        </defs>

        {/* الجناح الأيسر للمظلة المعمارية */}
        <path
          d="M8 48 C34 32 56 20 75 6 L75 46 C55 37 31 39 8 48 Z"
          fill={`url(#${goldMainId})`}
        />
        <path
          d="M11 46 C31 37 53 34 74 44 L74 29 C53 31 31 37 11 46 Z"
          fill="#15171A"
        />

        {/* الجناح الأيمن المشدود بانسيابية معمارية */}
        <path
          d="M82 6 C116 24 162 29 204 54 C172 37 128 29 82 28 Z"
          fill={`url(#${goldMainId})`}
        />
        <path
          d="M82 11 C116 28 158 34 198 58 C166 41 124 34 82 34 Z"
          fill="#15171A"
        />
        <path
          d="M82 25 C114 33 149 41 180 56 C148 43 114 39 82 44 Z"
          fill={`url(#${goldDeepId})`}
        />

        {/* العمود الإنشائي الأوسط */}
        <rect
          x="74"
          y="3"
          width="8.5"
          height="46"
          rx="1.8"
          fill="#121417"
          stroke={`url(#${goldMainId})`}
          strokeWidth="1.6"
        />

        {/* القوس الذهبي الوارف فوق الاسم */}
        <path
          d="M28 70 C74 37 156 38 210 73 C158 47 76 46 28 70 Z"
          fill={`url(#${goldArchId})`}
        />
      </svg>

      {/* الاسم الرسمي */}
      <span
        className={`font-display font-extrabold tracking-tight text-[#121417] [text-shadow:0_0.5px_0_rgba(198,162,90,0.65)] ${wordmarkClasses}`}
      >
        {BRAND_INFO.shortName}
      </span>

      {/* الوصف التخصصي مع شرطتين ذهبيتين */}
      <span className="inline-flex items-center gap-1.5 mt-0.5">
        <span
          aria-hidden="true"
          className={`h-[1.5px] rounded-full bg-gradient-to-l from-[#B48936] to-[#E2BE6B] ${ruleWidth}`}
        />
        <span className={`font-label font-bold text-[#1A1C1F] whitespace-nowrap leading-none ${subtitleClasses}`}>
          {BRAND_INFO.subName}
        </span>
        <span
          aria-hidden="true"
          className={`h-[1.5px] rounded-full bg-gradient-to-r from-[#B48936] to-[#E2BE6B] ${ruleWidth}`}
        />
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
