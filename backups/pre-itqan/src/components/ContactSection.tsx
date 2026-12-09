import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import { ArrowLeft, Check, CheckCircle2, Copy, Phone } from 'lucide-react';
import { CONTACT_INFO, type ServiceId } from '../data/siteData';
import {
  buildQuoteSummaryText,
  buildWhatsAppUrl,
  sanitizePhone,
  validateQuoteForm,
  type QuoteFormErrors,
  type SubmittedQuote,
} from '../utils/quoteUtils';
import { WhatsAppIcon } from './Icons';

const SERVICE_OPTIONS: { value: ServiceId; label: string }[] = [
  { value: 'car-shades', label: 'مظلات سيارات' },
  { value: 'fences', label: 'سواتر معمارية' },
  { value: 'pergolas', label: 'برجولات حدائق وأسطح' },
  { value: 'seating', label: 'جلسات خارجية ومجالس' },
];

interface ContactSectionProps {
  selectedService: ServiceId;
  onServiceChange: (service: ServiceId) => void;
  prefill: { text: string; key: number };
  nameInputRef: RefObject<HTMLInputElement | null>;
}

export function ContactSection({
  selectedService,
  onServiceChange,
  prefill,
  nameInputRef,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submittedQuote, setSubmittedQuote] = useState<SubmittedQuote | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefill.key > 0 && prefill.text) {
      setDetails(prefill.text);
      setSubmittedQuote(null);
      setCopied(false);
    }
  }, [prefill]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors = validateQuoteForm({ fullName, phone });
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setCopied(false);
    const serviceLabel =
      SERVICE_OPTIONS.find((opt) => opt.value === selectedService)?.label ?? 'مظلات سيارات';
    const refCode = `MZ-${Math.floor(100000 + Math.random() * 900000)}`;

    setSubmittedQuote({
      refCode,
      fullName: fullName.trim(),
      phone: sanitizePhone(phone.trim()),
      serviceLabel,
      details: details.trim(),
    });
  };

  const handleCopySummary = async (quote: SubmittedQuote) => {
    try {
      await navigator.clipboard.writeText(buildQuoteSummaryText(quote));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleResetForm = () => {
    setSubmittedQuote(null);
    setCopied(false);
    setFullName('');
    setPhone('');
    setDetails('');
  };

  return (
    <section
      id="contact"
      className="bg-light-surface-container-low py-section-sm lg:py-section-lg border-t border-light-outline-variant scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-md text-light-secondary">تواصل معنا</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                طلب عرض سعر والتواصل المباشر
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                يمكنك الاتصال مباشرة أو مراسلتنا عبر واتساب أو تعبئة نموذج الطلب لتجهيز
                تفاصيل مشروعك ومشاركتها معنا بسهولة.
              </p>
            </div>

            <div className="flex flex-col gap-3.5">
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`التواصل عبر واتساب على الرقم ${CONTACT_INFO.phoneDisplay}`}
                className="inline-flex items-center justify-between gap-4 px-6 py-4 bg-whatsapp text-on-whatsapp rounded-sm font-label text-label-lg transition-colors duration-state-change hover:bg-whatsapp-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
              >
                <span className="inline-flex items-center gap-3 whitespace-nowrap">
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>التواصل عبر واتساب</span>
                </span>
                <span dir="ltr" className="tabular-nums text-label-md opacity-95">
                  {CONTACT_INFO.phoneDisplay}
                </span>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                aria-label={`اتصال مباشر على الرقم ${CONTACT_INFO.phoneDisplay}`}
                className="inline-flex items-center justify-between gap-4 px-6 py-4 bg-obsidian text-on-obsidian border border-obsidian rounded-sm font-label text-label-lg transition-colors duration-state-change hover:bg-obsidian-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <span className="inline-flex items-center gap-3 whitespace-nowrap">
                  <Phone className="w-4 h-4 text-gold-bright shrink-0" aria-hidden="true" />
                  <span>اتصال هاتفي مباشر</span>
                </span>
                <span dir="ltr" className="tabular-nums text-gold-bright">
                  {CONTACT_INFO.phoneDisplay}
                </span>
              </a>
            </div>

            <div className="pt-6 border-t border-light-outline-variant flex flex-col gap-2">
              <span className="font-label text-label-md text-light-on-surface">
                لتسريع تجهيز عرض السعر
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                يُفضّل ذكر نوع العمل المطلوب، والمقاسات التقريبية، أو إرسال صورة للموقع عبر
                واتساب لتحديد الخيارات المناسبة.
              </p>
            </div>
          </div>

          <div
            id="quote-form"
            className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 sm:p-8 lg:p-10 scroll-mt-24"
          >
            <div className="flex flex-col gap-1.5 mb-8 pb-5 border-b border-light-outline-variant/80">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                نموذج طلب عرض سعر
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                أدخل بياناتك ونوع الخدمة لتجهيز ملخص واضح يمكنك إرساله مباشرة عبر واتساب أو
                نسخه.
              </p>
            </div>

            {submittedQuote ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col gap-6 p-6 bg-light-surface border border-gold-accent/60 rounded-sm"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <h4 className="font-headline text-headline-sm text-light-on-surface">
                      تم تجهيز ملخص طلب عرض السعر
                    </h4>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      تم تجهيز الطلب محلياً على جهازك؛ أرسله الآن مباشرة عبر واتساب أو اتصل بنا
                      على الرقم{' '}
                      <span dir="ltr" className="tabular-nums font-label text-light-on-surface">
                        {CONTACT_INFO.phoneDisplay}
                      </span>
                      .
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-light-outline-variant text-body-sm">
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      رقم المرجع
                    </dt>
                    <dd
                      className="font-mono text-body-md text-light-on-surface tabular-nums mt-0.5"
                      dir="ltr"
                    >
                      {submittedQuote.refCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      الخدمة المطلوبة
                    </dt>
                    <dd className="font-body text-body-md text-light-on-surface mt-0.5">
                      {submittedQuote.serviceLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      الاسم ورقم الهاتف
                    </dt>
                    <dd className="font-body text-body-md text-light-on-surface mt-0.5">
                      {submittedQuote.fullName} ·{' '}
                      <span dir="ltr" className="tabular-nums">
                        {submittedQuote.phone}
                      </span>
                    </dd>
                  </div>
                  {submittedQuote.details && (
                    <div>
                      <dt className="font-label text-label-sm text-light-on-surface-variant">
                        تفاصيل المشروع
                      </dt>
                      <dd className="font-body text-body-sm text-light-on-surface mt-0.5">
                        {submittedQuote.details}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      CONTACT_INFO.phoneDisplay,
                      buildQuoteSummaryText(submittedQuote)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-whatsapp text-on-whatsapp rounded-sm font-label text-label-md whitespace-nowrap hover:bg-whatsapp-hover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-whatsapp"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>إرسال الطلب عبر واتساب</span>
                  </a>

                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-obsidian text-on-obsidian rounded-sm font-label text-label-md whitespace-nowrap hover:bg-obsidian-elevated transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
                  >
                    <Phone className="w-4 h-4 text-gold-bright shrink-0" aria-hidden="true" />
                    <span>اتصال مباشر</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopySummary(submittedQuote)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md whitespace-nowrap hover:border-light-primary transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-whatsapp shrink-0" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{copied ? 'تم النسخ' : 'نسخ التفاصيل'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedQuote(null)}
                    className="px-3 py-3 rounded-sm text-light-on-surface-variant font-label text-label-md hover:text-light-on-surface transition-colors cursor-pointer"
                  >
                    تعديل البيانات
                  </button>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="px-3 py-3 rounded-sm text-light-secondary font-label text-label-md hover:underline transition-colors cursor-pointer"
                  >
                    طلب جديد
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-light-on-surface">
                      الاسم الكامل
                    </span>
                    <input
                      ref={nameInputRef}
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="أدخل الاسم الكامل"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full rounded-sm border bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:bg-light-surface-container-lowest transition-colors ${
                        errors.fullName
                          ? 'border-light-error focus:border-light-error'
                          : 'border-light-outline-variant focus:border-light-secondary'
                      }`}
                    />
                    {errors.fullName && (
                      <span className="font-body text-body-sm text-light-error">
                        {errors.fullName}
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-light-on-surface">
                      رقم الهاتف
                    </span>
                    <div className="relative flex items-center">
                      <Phone
                        aria-hidden="true"
                        className="w-4 h-4 absolute right-3.5 text-light-on-surface-variant pointer-events-none"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="أدخل رقم الهاتف"
                        inputMode="numeric"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full rounded-sm border bg-light-surface pr-10 pl-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:bg-light-surface-container-lowest transition-colors ${
                          errors.phone
                            ? 'border-light-error focus:border-light-error'
                            : 'border-light-outline-variant focus:border-light-secondary'
                        }`}
                      />
                    </div>
                    {errors.phone && (
                      <span className="font-body text-body-sm text-light-error">
                        {errors.phone}
                      </span>
                    )}
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-light-on-surface">
                    نوع الخدمة المطلوبة
                  </span>
                  <select
                    value={selectedService}
                    onChange={(e) => onServiceChange(e.target.value as ServiceId)}
                    className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-secondary focus:bg-light-surface-container-lowest transition-colors"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-light-on-surface">
                    تفاصيل المشروع (المساحة التقريبية والمواصفات)
                  </span>
                  <textarea
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="اكتب نبذة مختصرة عن المساحة أو نوع التصميم المطلوب..."
                    className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-secondary focus:bg-light-surface-container-lowest transition-colors"
                  />
                </label>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-obsidian text-on-obsidian rounded-sm font-label text-label-lg whitespace-nowrap transition-colors duration-state-change hover:bg-gold-bright hover:text-on-gold-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary cursor-pointer"
                  >
                    <span>تجهيز طلب عرض السعر</span>
                    <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
