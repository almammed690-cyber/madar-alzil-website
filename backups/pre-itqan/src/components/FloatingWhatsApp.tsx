import { CONTACT_INFO } from '../data/siteData';
import { WhatsAppIcon } from './Icons';

export function FloatingWhatsApp() {
  return (
    <a
      href={CONTACT_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`التواصل السريع عبر واتساب على الرقم ${CONTACT_INFO.phoneDisplay}`}
      className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2.5 h-12 px-3.5 sm:px-5 rounded-sm bg-whatsapp text-on-whatsapp border border-on-whatsapp/15 shadow-lg transition-colors duration-state-change hover:bg-whatsapp-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline font-label text-label-md whitespace-nowrap">
        واتساب
      </span>
    </a>
  );
}
