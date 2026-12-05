import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import { CONTACT_INFO, type ServiceId } from '../data/siteData';

const SERVICE_OPTIONS: { value: ServiceId; label: string }[] = [
  { value: 'car-shades', label: 'مظلات سيارات' },
  { value: 'pergolas', label: 'برجولات حدائق وأسطح' },
  { value: 'fences', label: 'سواتر خصوصية' },
  { value: 'seating', label: 'جلسات خارجية ومجالس' },
];

function normalizeDigits(input: string): string {
  const arabicIndic = '٠١٢٣٤٥٦٧٨٩';
  const extendedArabic = '۰۱۲۳۴۵۶۷۸۹';
  return input
    .split('')
    .map((ch) => {
      const idx1 = arabicIndic.indexOf(ch);
      if (idx1 !== -1) return String(idx1);
      const idx2 = extendedArabic.indexOf(ch);
      if (idx2 !== -1) return String(idx2);
      return ch;
    })
    .join('');
}

function isValidPhone(raw: string): boolean {
  const normalized = normalizeDigits(raw).replace(/[\s\-()]/g, '');
  return /^\+?\d{7,15}$/.test(normalized);
}

interface ContactSectionProps {
  selectedService: ServiceId;
  onServiceChange: (service: ServiceId) => void;
  prefill: { text: string; key: number };
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface SubmittedQuote {
  refCode: string;
  fullName: string;
  phone: string;
  serviceLabel: string;
  details: string;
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
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string }>({});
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

    const nextErrors: { fullName?: string; phone?: string } = {};
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 3) {
      nextErrors.fullName = 'يرجى إدخال الاسم الكامل (٣ أحرف على الأقل).';
    }
    if (!isValidPhone(trimmedPhone)) {
      nextErrors.phone = 'يرجى إدخال رقم هاتف صحيح.';
    }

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
      fullName: trimmedName,
      phone: normalizeDigits(trimmedPhone).replace(/[\s\-()]/g, ''),
      serviceLabel,
      details: details.trim(),
    });
  };

  const buildQuoteText = (quote: SubmittedQuote) =>
    [
      `طلب عرض سعر (${quote.refCode})`,
      `الاسم: ${quote.fullName}`,
      `الهاتف: ${quote.phone}`,
      `الخدمة: ${quote.serviceLabel}`,
      quote.details ? `التفاصيل: ${quote.details}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const handleCopySummary = async (quote: SubmittedQuote) => {
    try {
      await navigator.clipboard.writeText(buildQuoteText(quote));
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-secondary">ابدأ مشروعك اليوم</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                تواصل معنا لمعاينة مجانية
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                فريقنا الهندسي جاهز لزيارة موقعك، أخذ المقاسات الدقيقة، وتقديم عرض سعر مفصل يناسب
                احتياجك.
              </p>
            </div>

            <div>
              <a
                href={CONTACT_INFO.phoneHref}
                aria-label={`اتصال مباشر على الرقم ${CONTACT_INFO.phoneDisplay}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 bg-obsidian text-on-obsidian border border-gold-accent/60 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-obsidian-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <span className="material-symbols-outlined text-title-lg text-gold-bright" aria-hidden="true">
                  call
                </span>
                <span>اتصال مباشر:</span>
                <span dir="ltr" className="tabular-nums text-gold-bright">
                  {CONTACT_INFO.phoneDisplay}
                </span>
              </a>
            </div>

            <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
              <div className="flex items-center gap-gutter-md">
                <span
                  className="material-symbols-outlined text-title-lg text-light-secondary"
                  aria-hidden="true"
                >
                  call
                </span>
                <div>
                  <div className="font-label text-label-md text-light-on-surface-variant">
                    رقم التواصل المباشر
                  </div>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    aria-label={`الاتصال بالرقم ${CONTACT_INFO.phoneDisplay}`}
                    className="font-headline text-headline-sm text-light-on-surface hover:text-light-secondary transition-colors tabular-nums inline-block py-0.5"
                    dir="ltr"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div
            id="quote-form"
            className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg lg:p-gutter-xl scroll-mt-24"
          >
            <h3 className="font-headline text-headline-md text-light-on-surface mb-gutter-lg">
              نموذج طلب عرض سعر
            </h3>

            {submittedQuote ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col gap-gutter-md p-gutter-lg bg-light-surface-container-low border border-gold-accent/60 rounded-md"
              >
                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-headline-md text-light-secondary shrink-0"
                    aria-hidden="true"
                  >
                    task_alt
                  </span>
                  <div className="flex flex-col gap-1">
                    <h4 className="font-headline text-headline-sm text-light-on-surface">
                      تم التحقق من بيانات الطلب وتجهيزه محلياً
                    </h4>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      تم تجهيز ملخص طلبك على جهازك ولم يُرسل تلقائياً إلى خادم خارجي. يمكنك نسخ
                      تفاصيل الطلب أو الاتصال مباشرة على الرقم{' '}
                      <span dir="ltr" className="tabular-nums font-label text-light-on-surface">
                        {CONTACT_INFO.phoneDisplay}
                      </span>
                      .
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-light-outline-variant text-body-sm">
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      رقم المرجع
                    </dt>
                    <dd className="font-mono text-body-md text-light-on-surface tabular-nums" dir="ltr">
                      {submittedQuote.refCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      الخدمة المطلوبة
                    </dt>
                    <dd className="font-body text-body-md text-light-on-surface">
                      {submittedQuote.serviceLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      الاسم ورقم الهاتف
                    </dt>
                    <dd className="font-body text-body-md text-light-on-surface">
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
                      <dd className="font-body text-body-sm text-light-on-surface">
                        {submittedQuote.details}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="pt-2 flex flex-wrap items-center gap-gutter-sm">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 bg-gold-bright text-on-gold-bright rounded font-label text-label-md whitespace-nowrap hover:bg-gold-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      call
                    </span>
                    <span>اتصال مباشر</span>
                    <span dir="ltr" className="tabular-nums">
                      {CONTACT_INFO.phoneDisplay}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopySummary(submittedQuote)}
                    className="inline-flex items-center justify-center gap-1.5 px-gutter-lg py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md whitespace-nowrap hover:border-light-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {copied ? 'check' : 'content_copy'}
                    </span>
                    <span>{copied ? 'تم النسخ' : 'نسخ تفاصيل الطلب'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedQuote(null)}
                    className="px-gutter-md py-3 rounded text-light-on-surface-variant font-label text-label-md hover:text-light-on-surface transition-colors"
                  >
                    تعديل البيانات
                  </button>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="px-gutter-md py-3 rounded text-light-secondary font-label text-label-md hover:underline transition-colors"
                  >
                    طلب جديد
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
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
                      className={`w-full rounded border bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-1 ${
                        errors.fullName
                          ? 'border-light-error focus:border-light-error focus:ring-light-error'
                          : 'border-light-outline focus:border-light-secondary focus:ring-light-secondary'
                      }`}
                    />
                    {errors.fullName && (
                      <span className="font-body text-body-sm text-light-error">
                        {errors.fullName}
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      رقم الهاتف
                    </span>
                    <div className="relative flex items-center">
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined absolute right-3 text-light-on-surface-variant text-title-lg pointer-events-none"
                      >
                        call
                      </span>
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
                        className={`w-full rounded border bg-light-surface-container-lowest pr-10 pl-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-1 ${
                          errors.phone
                            ? 'border-light-error focus:border-light-error focus:ring-light-error'
                            : 'border-light-outline focus:border-light-secondary focus:ring-light-secondary'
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

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    نوع الخدمة المطلوبة
                  </span>
                  <select
                    value={selectedService}
                    onChange={(e) => onServiceChange(e.target.value as ServiceId)}
                    className="w-full rounded border border-light-outline bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-secondary focus:ring-1 focus:ring-light-secondary"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    تفاصيل المشروع (المساحة التقريبية والمواصفات)
                  </span>
                  <textarea
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="اكتب نبذة مختصرة عن المساحة أو نوع التصميم المفضل..."
                    className="w-full rounded border border-light-outline bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-secondary focus:ring-1 focus:ring-light-secondary"
                  />
                </label>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-gutter-md">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 bg-gold-bright text-on-gold-bright rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-gold-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
                  >
                    <span>تجهيز طلب عرض السعر</span>
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      arrow_back
                    </span>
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
