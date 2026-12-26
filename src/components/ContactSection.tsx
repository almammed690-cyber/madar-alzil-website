import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ArrowLeft, Check, CheckCircle2, Clock, Copy, Phone } from 'lucide-react';
import {
  CONTACT_INFO,
  DEVELOPER_CREDIT,
  SERVICES,
  WORKING_HOURS_SCHEDULE,
  type ServiceId,
} from '../data/siteData';
import {
  buildGeneralWhatsAppUrl,
  buildQuoteSummaryText,
  buildWhatsAppUrl,
  sanitizePhone,
  validateQuoteForm,
  type QuoteFormErrors,
  type SubmittedQuote,
} from '../utils/quoteUtils';
import { WhatsAppIcon } from './Icons';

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
      SERVICES.find((service) => service.id === selectedService)?.title ?? 'مظلات السيارات';
    const refCode = `WRF-${Math.floor(100000 + Math.random() * 900000)}`;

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
      className="section-gold-wash-light py-section-sm lg:py-section-lg border-t border-gold-accent/25 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col gap-7"
          >
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center gap-2.5 font-label text-label-md text-light-secondary">
                <span
                  aria-hidden="true"
                  className="w-6 h-[1.5px] bg-gradient-to-l from-gold-accent to-gold-accent/20"
                />
                <span>تواصل معنا</span>
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                تواصل مباشر وطلب عرض سعر
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                تواصل معنا هاتفيًا أو عبر واتساب، أو عبّئ النموذج لإعداد تفاصيل مشروعك
                وإرسالها مباشرة.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3.5">
              <a
                id="btn-call-contact"
                data-event="click_call"
                data-location="contact_section"
                href={CONTACT_INFO.phoneHref}
                aria-label={`اتصال هاتفي مباشر على الرقم ${CONTACT_INFO.phoneDisplay}`}
                className="flex flex-col justify-between gap-2 px-5 py-4 bg-obsidian text-on-obsidian border-2 border-gold-accent rounded-lg shadow-[inset_0_1px_0_rgba(242,214,148,0.35),0_16px_32px_-8px_rgba(14,16,18,0.58),0_6px_14px_-4px_rgba(14,16,18,0.40)] transition-all duration-200 hover:-translate-y-1.5 hover:bg-obsidian-elevated hover:border-gold-bright hover:shadow-[0_24px_44px_-10px_rgba(14,16,18,0.68),0_12px_26px_-10px_rgba(198,162,90,0.42)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <span className="inline-flex items-center gap-2 font-label text-label-md text-on-obsidian-elevated">
                  <Phone className="w-4 h-4 text-gold-bright shrink-0" aria-hidden="true" />
                  <span>اتصال مباشر</span>
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-[17px] sm:text-[18px] tracking-tight text-gold-bright tabular-nums self-end whitespace-nowrap"
                >
                  {CONTACT_INFO.phoneDisplay}
                </span>
              </a>

              <a
                id="btn-whatsapp-contact"
                data-event="click_whatsapp"
                data-location="contact_section"
                href={buildGeneralWhatsAppUrl(CONTACT_INFO.phoneDisplay)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`التواصل عبر واتساب على الرقم ${CONTACT_INFO.phoneDisplay}`}
                className="flex flex-col justify-between gap-2 px-5 py-4 bg-whatsapp text-on-whatsapp border-2 border-[#0D5D44] rounded-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_16px_32px_-8px_rgba(14,78,57,0.56),0_6px_14px_-4px_rgba(14,16,18,0.30)] transition-all duration-200 hover:-translate-y-1.5 hover:bg-whatsapp-hover hover:shadow-[0_24px_44px_-10px_rgba(14,78,57,0.66)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
              >
                <span className="inline-flex items-center gap-2 font-label text-label-md">
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>مراسلة واتساب</span>
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-[17px] sm:text-[18px] tracking-tight text-on-whatsapp tabular-nums self-end whitespace-nowrap"
                >
                  {CONTACT_INFO.phoneDisplay}
                </span>
              </a>
            </div>

            <div className="pt-6 border-t border-gold-accent/25 flex flex-col gap-2.5">
              <span className="inline-flex items-center gap-2 font-label text-label-md text-light-on-surface">
                <Clock className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                <span>أوقات الدوام الرسمية</span>
              </span>
              <dl className="flex flex-col gap-1.5 font-body text-body-sm">
                {WORKING_HOURS_SCHEDULE.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5"
                  >
                    <dt className="text-light-on-surface font-medium">{item.label}:</dt>
                    <dd className="text-light-on-surface-variant tabular-nums">
                      {item.hoursLabel}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="pt-6 border-t border-gold-accent/25 flex flex-col gap-2">
              <span className="font-label text-label-md text-light-on-surface">
                لتسريع إعداد عرض السعر
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                يُفضّل ذكر نوع العمل والأبعاد التقريبية، أو إرسال صور الموقع أو المخطط عبر
                واتساب لتحديد الخيارات المناسبة.
              </p>
            </div>
          </m.div>

          <m.div
            id="quote-form"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden lg:col-span-7 card-gold-frame rounded-lg p-6 sm:p-8 lg:p-10 scroll-mt-24"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
            />
            <div className="flex flex-col gap-1.5 mb-8 pb-5 border-b border-gold-accent/55">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                نموذج طلب عرض سعر
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                أدخل بياناتك ونوع المشروع لإعداد ملخص واضح يمكنك إرساله مباشرة عبر واتساب أو
                نسخه.
              </p>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {submittedQuote ? (
                <m.div
                  key="quote-summary"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  role="status"
                  aria-live="polite"
                  className="flex flex-col gap-6 p-6 bg-light-surface border border-gold-accent/60 rounded-md"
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
                      <span dir="ltr" className="font-mono tabular-nums text-light-on-surface">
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
                    id="btn-whatsapp-quote-submit"
                    data-event="submit_quote_whatsapp"
                    data-location="quote_summary"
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
                    id="btn-call-quote-summary"
                    data-event="click_call"
                    data-location="quote_summary"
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
                </m.div>
              ) : (
                <m.form
                  id="quote-request-form"
                  data-event="quote_form"
                  key="quote-form-fields"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-5"
                >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-light-on-surface">
                      الاسم الكامل
                    </span>
                    <input
                      ref={nameInputRef}
                      type="text"
                      name="fullName"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="أدخل الاسم الكامل"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'quote-fullname-error' : undefined}
                      className={`w-full rounded-md border bg-[#FDFBF7] px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-gold-accent/20 focus:bg-light-surface-container-lowest transition-all ${
                        errors.fullName
                          ? 'border-light-error focus:border-light-error focus:ring-light-error/15'
                          : 'border-gold-accent/70 focus:border-light-secondary'
                      }`}
                    />
                    {errors.fullName && (
                      <span
                        id="quote-fullname-error"
                        role="alert"
                        className="font-body text-body-sm text-light-error"
                      >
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
                        name="phone"
                        autoComplete="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="أدخل رقم الهاتف"
                        inputMode="numeric"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
                        className={`w-full rounded-md border bg-[#FDFBF7] pr-10 pl-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-gold-accent/20 focus:bg-light-surface-container-lowest transition-all ${
                          errors.phone
                            ? 'border-light-error focus:border-light-error focus:ring-light-error/15'
                            : 'border-gold-accent/70 focus:border-light-secondary'
                        }`}
                      />
                    </div>
                    {errors.phone && (
                      <span
                        id="quote-phone-error"
                        role="alert"
                        className="font-body text-body-sm text-light-error"
                      >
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
                    className="w-full rounded-md border border-gold-accent/70 bg-[#FDFBF7] px-4 py-3 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-gold-accent/20 focus:border-light-secondary focus:bg-light-surface-container-lowest transition-all"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title}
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
                    className="w-full rounded-md border border-gold-accent/70 bg-[#FDFBF7] px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-gold-accent/20 focus:border-light-secondary focus:bg-light-surface-container-lowest transition-all"
                  />
                </label>

                <div className="pt-2">
                  <button
                    id="btn-submit-quote-form"
                    data-event="submit_quote_form"
                    data-location="contact_form"
                    type="submit"
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-obsidian text-on-obsidian rounded-md font-label text-label-lg whitespace-nowrap transition-all duration-state-change hover:bg-gold-bright hover:text-on-gold-bright hover:shadow-[0_12px_24px_-12px_rgba(198,162,90,0.45)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary cursor-pointer"
                  >
                    <span>اطلب عرض سعر</span>
                    <ArrowLeft
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </m.form>
            )}
            </AnimatePresence>
          </m.div>
        </div>

        <div className="mt-10 pt-5 border-t border-gold-accent/25 flex items-center justify-center sm:justify-start">
          <p className="font-body text-body-sm text-light-on-surface-variant flex flex-wrap items-center justify-center gap-1.5">
            <span>{DEVELOPER_CREDIT.label}</span>
            <a
              href={DEVELOPER_CREDIT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-mono font-medium text-light-secondary hover:text-gold-deep underline decoration-gold-accent/55 underline-offset-4 hover:decoration-gold-deep transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary rounded-sm"
            >
              {DEVELOPER_CREDIT.handle}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
