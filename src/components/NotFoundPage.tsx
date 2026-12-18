import { ArrowLeft, ArrowRight, BookOpen, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import { buildArticlesRoutePath, buildGeneralWhatsAppUrl } from '../utils/quoteUtils';
import { WhatsAppIcon } from './Icons';

interface NotFoundPageProps {
  onBackHome: () => void;
  onOpenArticles: () => void;
}

export function NotFoundPage({ onBackHome, onOpenArticles }: NotFoundPageProps) {
  return (
    <section className="relative bg-obsidian text-on-obsidian py-section-lg border-b border-gold-accent/25">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div className="relative overflow-hidden card-gold-frame-dark rounded-lg p-8 sm:p-12 flex flex-col items-center gap-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent/60 via-gold-bright to-gold-accent/60"
          />
          <span className="font-mono text-title-lg text-gold-bright tabular-nums" dir="ltr">
            404
          </span>
          <h1 className="font-display text-display-lg-mobile sm:text-display-md text-on-obsidian text-balance">
            الصفحة المطلوبة غير موجودة
          </h1>
          <p className="font-body text-body-md text-on-obsidian-elevated/85 leading-relaxed max-w-xl text-pretty">
            يبدو أن الرابط الذي اتبعته غير صحيح أو تم نقل الصفحة. يمكنك العودة إلى الصفحة
            الرئيسية أو تصفح المقالات والنصائح وأقسام الخدمات.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onBackHome}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-gold-bright text-on-gold-bright rounded-sm font-label text-label-md hover:bg-gold-accent transition-all cursor-pointer"
            >
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
              <span>العودة إلى الرئيسية</span>
            </button>

            <a
              href={buildArticlesRoutePath()}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onOpenArticles();
              }}
              className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border border-gold-accent/45 bg-obsidian-elevated text-on-obsidian font-label text-label-md hover:border-gold-bright hover:text-gold-bright transition-all"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>المقالات والنصائح</span>
              <ArrowLeft
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="pt-4 mt-2 border-t border-gold-accent/20 flex flex-wrap items-center justify-center gap-4">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-mono text-label-md text-gold-bright hover:text-gold-accent transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span dir="ltr" className="tabular-nums">
                {CONTACT_INFO.phoneDisplay}
              </span>
            </a>
            <a
              href={buildGeneralWhatsAppUrl(CONTACT_INFO.phoneDisplay)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-whatsapp text-on-whatsapp font-label text-label-sm hover:bg-whatsapp-hover transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>تواصل معنا عبر واتساب</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
