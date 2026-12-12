import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import {
  CONTACT_INFO,
  type ProjectItem,
  type ServiceId,
  type ServiceItem,
} from '../data/siteData';
import {
  buildWhatsAppUrl,
  computeLightboxPan,
  getAdjacentIndex,
} from '../utils/quoteUtils';
import { WhatsAppIcon } from './Icons';
import { ResilientImage } from './ResilientImage';

export type ModalSelection =
  | { type: 'service'; item: ServiceItem }
  | { type: 'gallery'; items: ProjectItem[]; index: number }
  | null;

interface DetailModalProps {
  selection: ModalSelection;
  onClose: () => void;
  onNavigateGallery: (nextIndex: number) => void;
  onRequestQuote: (serviceId: ServiceId, referenceNote: string) => void;
}

const MODAL_EASE = [0.22, 1, 0.36, 1] as const;

const photoSlideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -28 : 28,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 28 : -28,
    scale: 0.985,
  }),
};

export function DetailModal({
  selection,
  onClose,
  onNavigateGallery,
  onRequestQuote,
}: DetailModalProps) {
  const isGallery = selection?.type === 'gallery';
  const galleryTotal = isGallery ? selection.items.length : 0;
  const galleryIndex = isGallery ? selection.index : 0;

  const [direction, setDirection] = useState<number>(1);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [panOffset, setPanOffset] = useState<{ xPercent: number; yPercent: number }>({
    xPercent: 0,
    yPercent: 0,
  });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const activeThumbRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const navigateWithDirection = useCallback(
    (nextIndex: number, dir: number) => {
      setDirection(dir);
      setIsZoomed(false);
      setPanOffset({ xPercent: 0, yPercent: 0 });
      onNavigateGallery(nextIndex);
    },
    [onNavigateGallery]
  );

  // Reset zoom cleanly whenever selection opens/closes or photo changes
  useEffect(() => {
    setIsZoomed(false);
    setPanOffset({ xPercent: 0, yPercent: 0 });
  }, [selection, galleryIndex]);

  // Keep active thumbnail smoothly centered in the filmstrip
  useEffect(() => {
    if (!isGallery || !activeThumbRef.current) return;
    activeThumbRef.current.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [isGallery, galleryIndex]);

  useEffect(() => {
    if (!selection) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (isGallery && galleryTotal > 1) {
        // In RTL, ArrowLeft advances to next item, ArrowRight returns to previous item
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          navigateWithDirection(getAdjacentIndex(galleryIndex, galleryTotal, 'next'), 1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          navigateWithDirection(getAdjacentIndex(galleryIndex, galleryTotal, 'prev'), -1);
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selection, isGallery, galleryIndex, galleryTotal, onClose, navigateWithDirection]);

  const serviceSelection = selection?.type === 'service' ? selection.item : null;
  const projectSelection =
    selection?.type === 'gallery' ? selection.items[selection.index] ?? null : null;

  const hasContent = Boolean(selection && (serviceSelection || projectSelection));

  // Focus close button on open and restore previous focus on close for keyboard accessibility
  useEffect(() => {
    if (!hasContent) return;
    const previousActive =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });
    return () => {
      window.cancelAnimationFrame(rafId);
      if (previousActive && document.contains(previousActive)) {
        previousActive.focus({ preventScroll: true });
      }
    };
  }, [hasContent]);

  const title = serviceSelection ? serviceSelection.title : projectSelection?.title ?? '';
  const subtitle = serviceSelection
    ? serviceSelection.subtitle
    : projectSelection?.categoryLabel ?? '';
  const description = serviceSelection
    ? serviceSelection.description
    : projectSelection?.description ?? '';
  const imageUrl = serviceSelection
    ? serviceSelection.primaryImage.url
    : projectSelection?.imageUrl ?? '';
  const imageAlt = serviceSelection
    ? serviceSelection.primaryImage.alt
    : projectSelection?.imageAlt ?? '';
  const serviceId: ServiceId = serviceSelection
    ? serviceSelection.id
    : projectSelection?.serviceId ?? 'car-shades';
  const note = serviceSelection
    ? `أرغب في طلب عرض سعر لقسم: ${serviceSelection.title}`
    : `أرغب في تنفيذ عمل مشابه لـ: ${projectSelection?.title ?? ''}`;

  const handlePrev = () => {
    if (!isGallery || galleryTotal <= 1) return;
    navigateWithDirection(getAdjacentIndex(galleryIndex, galleryTotal, 'prev'), -1);
  };

  const handleNext = () => {
    if (!isGallery || galleryTotal <= 1) return;
    navigateWithDirection(getAdjacentIndex(galleryIndex, galleryTotal, 'next'), 1);
  };

  const handleToggleZoom = () => {
    setIsZoomed((prev) => {
      if (prev) {
        setPanOffset({ xPercent: 0, yPercent: 0 });
      }
      return !prev;
    });
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isZoomed || !stageRef.current || e.pointerType !== 'mouse') return;
    const rect = stageRef.current.getBoundingClientRect();
    setPanOffset(computeLightboxPan(e.clientX, e.clientY, rect, 18));
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isZoomed || !isGallery || galleryTotal <= 1) return;
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || isZoomed || !isGallery || galleryTotal <= 1) {
      touchStartXRef.current = null;
      return;
    }
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) < 48) return;
    // In RTL gallery, swipe right advances to next, swipe left returns to previous
    if (deltaX > 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <AnimatePresence>
      {hasContent && (
        <m.div
          key="detail-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: MODAL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 bg-obsidian/90 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
          onClick={onClose}
        >
          <m.div
            initial={{ opacity: 0, y: 14, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.32, ease: MODAL_EASE }}
            className="w-full max-w-6xl bg-light-surface-container-lowest border-2 border-gold-accent rounded-lg overflow-hidden shadow-[0_32px_80px_-12px_rgba(0,0,0,0.92),0_0_32px_-8px_rgba(198,162,90,0.38)] max-h-[94vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              ref={stageRef}
              onPointerMove={handleStagePointerMove}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="gold-image-rim relative bg-obsidian border-b-2 border-gold-accent/80 shrink-0 flex items-center justify-center h-[44vh] sm:h-[56vh] max-h-[580px] overflow-hidden select-none"
            >
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <m.div
                  key={imageUrl}
                  custom={direction}
                  variants={photoSlideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.32, ease: MODAL_EASE }}
                  data-testid="lightbox-photo-stage"
                  data-zoomed={isZoomed ? 'true' : 'false'}
                  onClick={handleToggleZoom}
                  className={`w-full h-full flex items-center justify-center ${
                    isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                >
                  <m.div
                    animate={{
                      scale: isZoomed ? 1.65 : 1,
                      x: isZoomed ? `${panOffset.xPercent}%` : '0%',
                      y: isZoomed ? `${panOffset.yPercent}%` : '0%',
                    }}
                    transition={{
                      scale: { duration: 0.42, ease: MODAL_EASE },
                      x: { type: 'spring', stiffness: 180, damping: 28 },
                      y: { type: 'spring', stiffness: 180, damping: 28 },
                    }}
                    className="w-full h-full flex items-center justify-center will-change-transform"
                  >
                    <ResilientImage
                      src={imageUrl}
                      alt={imageAlt}
                      variant="lightbox"
                      width={1600}
                      height={1200}
                      loading="eager"
                      fallbackTitle={title}
                      className="w-full h-full object-contain"
                    />
                  </m.div>
                </m.div>
              </AnimatePresence>

              <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleZoom}
                  aria-label={isZoomed ? 'تصغير الصورة' : 'تكبير تفاصيل الصورة'}
                  aria-pressed={isZoomed}
                  className="w-10 h-10 rounded-sm glass-pill-control text-on-obsidian flex items-center justify-center hover:border-gold-bright hover:text-gold-bright transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright cursor-pointer"
                >
                  {isZoomed ? (
                    <ZoomOut className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="إغلاق نافذة العرض"
                  className="w-10 h-10 rounded-sm glass-pill-control text-on-obsidian flex items-center justify-center hover:border-gold-bright hover:text-gold-bright transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {isGallery && galleryTotal > 1 && (
                <>
                  <div
                    aria-live="polite"
                    className="absolute top-3 right-3 z-20 px-3 py-1.5 rounded-sm glass-pill-control text-on-obsidian font-mono text-label-sm tabular-nums"
                    dir="ltr"
                  >
                    {galleryIndex + 1} / {galleryTotal}
                  </div>

                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="الصورة السابقة"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-sm glass-pill-control text-on-obsidian flex items-center justify-center hover:border-gold-bright hover:text-gold-bright transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="الصورة التالية"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-sm glass-pill-control text-on-obsidian flex items-center justify-center hover:border-gold-bright hover:text-gold-bright transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {isGallery && selection && selection.type === 'gallery' && galleryTotal > 1 && (
              <div
                role="region"
                aria-label="شريط التنقل السريع بين صور المعرض"
                className="shrink-0 bg-obsidian-elevated border-y border-gold-accent/20 px-3 sm:px-5 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar"
              >
                {selection.items.map((item, idx) => {
                  const isCurrent = idx === galleryIndex;
                  return (
                    <button
                      key={item.id}
                      ref={isCurrent ? activeThumbRef : null}
                      type="button"
                      onClick={() => navigateWithDirection(idx, idx >= galleryIndex ? 1 : -1)}
                      aria-label={`عرض صورة: ${item.title}`}
                      aria-current={isCurrent ? 'true' : undefined}
                      className={`relative shrink-0 w-16 h-12 sm:w-20 sm:h-14 rounded-sm overflow-hidden border transition-all duration-300 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright ${
                        isCurrent
                          ? 'border-gold-bright ring-1 ring-gold-bright/50 opacity-100 scale-100'
                          : 'border-on-obsidian/15 opacity-55 hover:opacity-90 hover:border-gold-accent/60'
                      }`}
                    >
                      <ResilientImage
                        src={item.imageUrl}
                        alt={item.title}
                        variant="thumb"
                        width={80}
                        height={56}
                        loading="lazy"
                        fallbackTitle={item.title}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            <div className="p-4 sm:px-7 sm:py-5 overflow-y-auto flex-1 flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-secondary">{subtitle}</span>
                <h3
                  id="detail-modal-title"
                  className="font-headline text-headline-sm sm:text-headline-md text-light-on-surface"
                >
                  {title}
                </h3>
              </div>

              <p
                data-testid="detail-modal-description"
                className="font-body text-body-md text-light-on-surface/90 leading-relaxed text-pretty"
              >
                {description}
              </p>

              {serviceSelection ? (
                <div className="flex flex-col gap-2.5 pt-3 border-t border-light-outline-variant">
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
                </div>
              ) : (
                projectSelection && (
                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-light-outline-variant">
                    <div>
                      <dt className="font-label text-label-sm text-light-on-surface-variant">
                        مجال الاستخدام
                      </dt>
                      <dd className="font-body text-body-sm text-light-on-surface mt-0.5">
                        {projectSelection.details.scope}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label text-label-sm text-light-on-surface-variant">
                        الخامات والهيكل
                      </dt>
                      <dd className="font-body text-body-sm text-light-on-surface mt-0.5">
                        {projectSelection.details.material}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label text-label-sm text-light-on-surface-variant">
                        التشطيب والطلاء
                      </dt>
                      <dd className="font-body text-body-sm text-light-on-surface mt-0.5">
                        {projectSelection.details.finish}
                      </dd>
                    </div>
                  </dl>
                )
              )}
            </div>

            <div className="shrink-0 px-4 sm:px-7 py-3.5 border-t border-light-outline-variant bg-light-surface flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestQuote(serviceId, note);
                  }}
                  className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-obsidian text-on-obsidian rounded-sm font-label text-label-md whitespace-nowrap hover:bg-gold-bright hover:text-on-gold-bright active:scale-[0.98] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary cursor-pointer"
                >
                  <span>اطلب عرض سعر</span>
                  <ArrowLeft
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href={buildWhatsAppUrl(CONTACT_INFO.phoneDisplay, note)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-whatsapp text-on-whatsapp rounded-sm font-label text-label-md whitespace-nowrap hover:bg-whatsapp-hover active:scale-[0.98] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-whatsapp"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>تواصل معنا</span>
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:border-light-primary active:scale-[0.98] transition-all cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
