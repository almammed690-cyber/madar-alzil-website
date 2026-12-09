import { useEffect } from 'react';
import { ArrowLeft, Check, X } from 'lucide-react';
import {
  CONTACT_INFO,
  type ProjectItem,
  type ServiceId,
  type ServiceItem,
} from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/quoteUtils';
import { WhatsAppIcon } from './Icons';
import { ResilientImage } from './ResilientImage';

export type ModalSelection =
  | { type: 'service'; item: ServiceItem }
  | { type: 'project'; item: ProjectItem }
  | null;

interface DetailModalProps {
  selection: ModalSelection;
  onClose: () => void;
  onRequestQuote: (serviceId: ServiceId, referenceNote: string) => void;
}

export function DetailModal({ selection, onClose, onRequestQuote }: DetailModalProps) {
  useEffect(() => {
    if (!selection) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selection, onClose]);

  if (!selection) return null;

  const serviceSelection = selection.type === 'service' ? selection.item : null;
  const projectSelection = selection.type === 'project' ? selection.item : null;

  const title = serviceSelection ? serviceSelection.title : projectSelection!.title;
  const description = serviceSelection
    ? serviceSelection.description
    : projectSelection!.description;
  const imageUrl = serviceSelection ? serviceSelection.imageUrl : projectSelection!.imageUrl;
  const imageAlt = serviceSelection ? serviceSelection.imageAlt : projectSelection!.imageAlt;
  const serviceId: ServiceId = serviceSelection
    ? serviceSelection.id
    : projectSelection!.serviceId;
  const note = serviceSelection
    ? `أرغب في طلب عرض سعر لخدمة: ${serviceSelection.title}`
    : `أرغب في تنفيذ مشروع مشابه لـ: ${projectSelection!.title}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 sm:h-64 lg:h-72 w-full bg-obsidian shrink-0 overflow-hidden">
          <ResilientImage
            src={imageUrl}
            alt={imageAlt}
            loading="eager"
            fallbackTitle={title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="absolute top-3.5 left-3.5 w-11 h-11 rounded-sm bg-obsidian/85 text-on-obsidian border border-gold-accent/40 flex items-center justify-center hover:border-gold-bright transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 lg:px-8 lg:py-6 overflow-y-auto flex-1 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-secondary">
              {serviceSelection
                ? serviceSelection.subtitle
                : projectSelection!.categoryLabel}
            </span>
            <h3
              id="detail-modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              {title}
            </h3>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant">{description}</p>

          {serviceSelection ? (
            <div className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant">
              <div className="font-label text-label-md text-light-on-surface">
                المواصفات الفنية
              </div>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
                {serviceSelection.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-1 font-body text-body-sm text-light-secondary">
                {serviceSelection.executionNote}
              </p>
            </div>
          ) : (
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-light-outline-variant">
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  نطاق التنفيذ
                </dt>
                <dd className="font-body text-body-md text-light-on-surface mt-0.5">
                  {projectSelection!.details.area}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  الجدول الزمني
                </dt>
                <dd className="font-body text-body-md text-light-on-surface mt-0.5">
                  {projectSelection!.details.duration}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  الخامات والنظام
                </dt>
                <dd className="font-body text-body-sm text-light-on-surface mt-0.5">
                  {projectSelection!.details.material}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  الطلاء والمعالجة
                </dt>
                <dd className="font-body text-body-sm text-light-on-surface mt-0.5">
                  {projectSelection!.details.coating}
                </dd>
              </div>
            </dl>
          )}
        </div>

        <div className="shrink-0 px-6 lg:px-8 py-4 border-t border-light-outline-variant bg-light-surface flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote(serviceId, note);
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-obsidian text-on-obsidian rounded-sm font-label text-label-md whitespace-nowrap hover:bg-gold-bright hover:text-on-gold-bright transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary cursor-pointer"
            >
              <span>اطلب عرض سعر مماثل</span>
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <a
              href={buildWhatsAppUrl(CONTACT_INFO.phoneDisplay, note)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-whatsapp text-on-whatsapp rounded-sm font-label text-label-md whitespace-nowrap hover:bg-whatsapp-hover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-whatsapp"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>واتساب</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-3 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:border-light-primary transition-colors cursor-pointer"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}
