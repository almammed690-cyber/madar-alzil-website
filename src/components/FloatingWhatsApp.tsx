import { CONTACT_INFO } from '../data/siteData';
import { buildGeneralWhatsAppUrl } from '../utils/quoteUtils';
import { WhatsAppIcon } from './Icons';

interface FloatingWhatsAppProps {
  activeServiceTitle?: string;
}

export function FloatingWhatsApp({ activeServiceTitle }: FloatingWhatsAppProps) {
  const whatsappUrl = buildGeneralWhatsAppUrl(CONTACT_INFO.phoneDisplay, activeServiceTitle);

  return (
    <aside aria-label="التواصل السريع" className="pointer-events-none">
      <a
        id="btn-call-floating"
        data-event="click_call"
        data-location="floating"
        href={CONTACT_INFO.phoneHref}
        title={`اتصال مباشر: ${CONTACT_INFO.phoneDisplay}`}
        aria-label={`اتصال مباشر على الرقم ${CONTACT_INFO.phoneDisplay}`}
        className="pointer-events-auto fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center justify-center w-[52px] h-[52px] sm:w-[58px] sm:h-[58px] rounded-full bg-[#E61C1C] text-white shadow-[0_6px_18px_rgba(0,0,0,0.28)] transition-[background-color,transform,box-shadow] duration-150 hover:bg-[#CC1414] hover:scale-105 hover:shadow-[0_8px_22px_rgba(0,0,0,0.34)] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61C1C]"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-[26px] h-[26px] sm:w-[30px] sm:h-[30px] shrink-0"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
        </svg>
      </a>

      <a
        id="btn-whatsapp-floating"
        data-event="click_whatsapp"
        data-location="floating"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={`مراسلة عبر واتساب: ${CONTACT_INFO.phoneDisplay}`}
        aria-label={`التواصل السريع عبر واتساب على الرقم ${CONTACT_INFO.phoneDisplay}`}
        className="pointer-events-auto fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center w-[52px] h-[52px] sm:w-[58px] sm:h-[58px] rounded-full bg-[#25D366] text-white shadow-[0_6px_18px_rgba(0,0,0,0.28)] transition-[background-color,transform,box-shadow] duration-150 hover:bg-[#1EBE5D] hover:scale-105 hover:shadow-[0_8px_22px_rgba(0,0,0,0.34)] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <WhatsAppIcon className="w-[28px] h-[28px] sm:w-[32px] sm:h-[32px] shrink-0" />
      </a>
    </aside>
  );
}
