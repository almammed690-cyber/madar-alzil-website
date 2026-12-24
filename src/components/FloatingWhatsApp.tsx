import { Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import { buildGeneralWhatsAppUrl } from '../utils/quoteUtils';
import { WhatsAppIcon } from './Icons';

interface FloatingWhatsAppProps {
  activeServiceTitle?: string;
}

export function FloatingWhatsApp({ activeServiceTitle }: FloatingWhatsAppProps) {
  const whatsappUrl = buildGeneralWhatsAppUrl(CONTACT_INFO.phoneDisplay, activeServiceTitle);

  return (
    <aside
      aria-label="التواصل السريع"
      className="fixed bottom-5 left-4 sm:bottom-6 sm:left-5 z-40 flex flex-col items-center gap-3"
    >
      <a
        id="btn-call-floating"
        data-event="click_call"
        data-location="floating"
        href={CONTACT_INFO.phoneHref}
        title={`اتصال مباشر: ${CONTACT_INFO.phoneDisplay}`}
        aria-label={`اتصال مباشر على الرقم ${CONTACT_INFO.phoneDisplay}`}
        className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gold-bright text-on-gold-bright ring-1 ring-obsidian/15 shadow-lg transition-[background-color,transform,box-shadow] duration-150 hover:bg-gold-accent hover:shadow-xl active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
      >
        <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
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
        className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-whatsapp text-on-whatsapp ring-1 ring-obsidian/15 shadow-lg transition-[background-color,transform,box-shadow] duration-150 hover:bg-whatsapp-hover hover:shadow-xl active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
      >
        <WhatsAppIcon className="w-5 h-5 sm:w-[22px] sm:h-[22px] shrink-0" />
      </a>
    </aside>
  );
}
