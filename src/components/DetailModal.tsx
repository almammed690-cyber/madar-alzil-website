import { useEffect } from 'react';
import type { ProjectItem, ServiceId, ServiceItem } from '../data/siteData';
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
        className="w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full bg-obsidian shrink-0 overflow-hidden">
          <ResilientImage
            src={imageUrl}
            alt={imageAlt}
            fallbackTitle={title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="absolute top-3 left-3 w-11 h-11 rounded bg-obsidian/85 text-on-obsidian border border-gold-accent/40 flex items-center justify-center hover:border-gold-bright transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg lg:p-gutter-xl overflow-y-auto flex flex-col gap-gutter-md">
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
            <div className="flex flex-col gap-3 pt-2 border-t border-light-outline-variant">
              <div className="font-label text-label-md text-light-on-surface">
                المواصفات الفنية المعتمدة
              </div>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
                {serviceSelection.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2">
                    <span
                      className="material-symbols-outlined text-title-lg text-light-secondary shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 font-label text-label-md text-light-secondary">
                {serviceSelection.warranty}
              </div>
            </div>
          ) : (
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-3 border-t border-light-outline-variant">
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  المساحة المنفذة
                </dt>
                <dd className="font-headline text-body-md text-light-on-surface tabular-nums">
                  {projectSelection!.details.area}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  مدة التنفيذ
                </dt>
                <dd className="font-headline text-body-md text-light-on-surface tabular-nums">
                  {projectSelection!.details.duration}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  الخامات والنظام
                </dt>
                <dd className="font-body text-body-sm text-light-on-surface">
                  {projectSelection!.details.material}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  الطلاء والمعالجة
                </dt>
                <dd className="font-body text-body-sm text-light-on-surface">
                  {projectSelection!.details.coating}
                </dd>
              </div>
            </dl>
          )}

          <div className="pt-3 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote(serviceId, note);
              }}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-gold-bright text-on-gold-bright rounded font-label text-label-lg whitespace-nowrap hover:bg-gold-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
            >
              <span>اطلب عرض سعر مماثل</span>
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-gutter-lg py-3 rounded border border-light-outline-variant text-light-on-surface font-label text-label-md hover:border-light-primary transition-colors"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
