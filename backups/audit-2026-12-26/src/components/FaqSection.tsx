import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { CONTACT_INFO, FAQ_ITEMS } from '../data/siteData';
import { buildGeneralWhatsAppUrl, toggleAccordionId } from '../utils/quoteUtils';
import { WhatsAppIcon } from './Icons';

const ACCORDION_EASE = [0.22, 1, 0.36, 1] as const;

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="section-gold-wash-warm py-section-sm lg:py-section-lg border-t border-gold-accent/25 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.56, ease: ACCORDION_EASE }}
            className="lg:col-span-4 flex flex-col gap-5"
          >
            <div className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-2.5 font-label text-label-md text-light-secondary">
                <span
                  aria-hidden="true"
                  className="w-6 h-[1.5px] bg-gradient-to-l from-gold-accent to-gold-accent/20"
                />
                <span>الأسئلة الشائعة</span>
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                استفسارات حول الخدمات وآلية التنفيذ
              </h2>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              إجابات مباشرة حول مجالات العمل، ومعايير التسعير، والمعاينة الميدانية،
              وخطوات طلب عرض السعر.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                id="btn-whatsapp-faq"
                data-event="click_whatsapp"
                data-location="faq"
                href={buildGeneralWhatsAppUrl(CONTACT_INFO.phoneDisplay)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-whatsapp text-on-whatsapp rounded-md font-label text-label-md whitespace-nowrap hover:bg-whatsapp-hover active:scale-[0.98] transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>تواصل معنا</span>
              </a>
              <a
                id="btn-call-faq"
                data-event="click_call"
                data-location="faq"
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-obsidian text-on-obsidian rounded-md font-mono text-label-md whitespace-nowrap hover:bg-obsidian-elevated active:scale-[0.98] transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-gold-bright shrink-0" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">
                  {CONTACT_INFO.phoneDisplay}
                </span>
              </a>
            </div>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.58, delay: 0.06, ease: ACCORDION_EASE }}
            className="lg:col-span-8 flex flex-col gap-4.5"
          >
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-button`;

              return (
                <div
                  key={item.id}
                  className={`card-gold-frame rounded-lg ${
                    isOpen ? 'card-gold-frame-active' : ''
                  }`}
                >
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId((prev) => toggleAccordionId(prev, item.id))}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-right flex items-center justify-between gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-secondary cursor-pointer"
                    >
                      <span
                        className={`font-headline text-title-lg transition-colors duration-200 ${
                          isOpen ? 'text-light-secondary' : 'text-light-on-surface'
                        }`}
                      >
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-light-secondary shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: ACCORDION_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-2.5 border-t border-gold-accent/50">
                          <p className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </m.div>
        </div>
      </div>
    </section>
  );
}
