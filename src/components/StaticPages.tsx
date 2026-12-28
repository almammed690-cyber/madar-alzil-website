import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Expand,
  ExternalLink,
  FileCheck2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { EXTENDED_SERVICES } from '../data/extendedServices';
import {
  BRAND_INFO,
  COMPANY_FEATURES,
  CONTACT_INFO,
  PROJECTS,
  SERVICES,
  WORKING_HOURS_SCHEDULE,
  type ProjectItem,
} from '../data/siteData';
import {
  ABOUT_PILLARS,
  BALADY_GUIDE_DATA,
  PRICE_TABLE_DISCLAIMER,
  PRICE_TABLE_ROWS,
  PRIVACY_SECTIONS,
  WARRANTY_SECTIONS,
} from '../data/staticPagesData';
import {
  buildGeneralWhatsAppUrl,
  buildWhatsAppUrl,
  ensureTrailingSlashPath,
  getProjectImagePositionClass,
  sanitizePhone,
  validateQuoteForm,
  type QuoteFormErrors,
} from '../utils/quoteUtils';
import { WhatsAppIcon } from './Icons';
import { ResilientImage } from './ResilientImage';
import { ShowcaseImageFrame } from './ShowcaseImageFrame';

interface NavProps {
  onNavigatePath: (path: string) => void;
}

function PageHeroHeader({
  breadcrumbLabel,
  eyebrow,
  title,
  description,
  onNavigatePath,
}: {
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  onNavigatePath: (path: string) => void;
}) {
  return (
    <section className="relative bg-obsidian text-on-obsidian border-b border-gold-accent/25 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[280px] rounded-full bg-gold-accent/[0.06] blur-3xl"
      />
      <div className="relative z-10 max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-10 lg:py-16 flex flex-col gap-5">
        <nav
          aria-label="مسار الصفحة"
          className="flex flex-wrap items-center gap-2 font-body text-body-sm text-obsidian-muted border-b border-on-obsidian/12 pb-4"
        >
          <a
            href="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigatePath('/');
            }}
            className="hover:text-gold-bright transition-colors"
          >
            الرئيسية
          </a>
          <span aria-hidden="true" className="text-on-obsidian/35">/</span>
          <span className="text-on-obsidian">{breadcrumbLabel}</span>
        </nav>

        <div className="inline-flex items-center gap-2.5 font-label text-label-md text-gold-bright">
          <span aria-hidden="true" className="w-6 h-[1.5px] bg-gradient-to-l from-gold-bright to-gold-accent/20" />
          <span>{eyebrow}</span>
        </div>

        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-obsidian max-w-4xl text-balance">
          {title}
        </h1>

        <p className="font-body text-body-md lg:text-body-lg text-on-obsidian-elevated leading-relaxed max-w-3xl text-pretty">
          {description}
        </p>
      </div>
    </section>
  );
}

/* =========================== /about =========================== */
export function AboutPage({ onNavigatePath }: NavProps) {
  return (
    <div className="flex flex-col">
      <PageHeroHeader
        breadcrumbLabel="من نحن"
        eyebrow="الهوية السعودية ومعايير التنفيذ"
        title="من نحن — وارف للمظلات والسواتر والمقاولات"
        description="مؤسسة سعودية متخصصة في الرياض في تنفيذ أعمال المظلات والسواتر والبرجولات والمجالس الزجاجية وغرف الساندوتش بانل والهناجر ومظلات محطات الوقود، مع التزام واضح بجودة اللحام والدهان الحراري ودقة المواعيد."
        onNavigatePath={onNavigatePath}
      />

      <section className="section-gold-wash-light py-section-sm lg:py-section-lg border-b border-gold-accent/25">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 grid grid-cols-1 md:grid-cols-2 gap-7">
          {ABOUT_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="relative overflow-hidden card-gold-frame rounded-lg p-7 lg:p-8 flex flex-col gap-3"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
              />
              <span className="font-label text-label-sm text-light-secondary tabular-nums">
                {pillar.number}
              </span>
              <h2 className="font-headline text-title-lg text-light-on-surface">{pillar.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-gold-wash-warm py-section-sm lg:py-section-lg border-b border-gold-accent/25">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-8">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            منهجية العمل في مشاريع وارف
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {COMPANY_FEATURES.map((feat) => (
              <article key={feat.id} className="card-gold-frame rounded-lg p-5 flex flex-col gap-2">
                <span className="font-label text-label-sm text-light-secondary tabular-nums">
                  {feat.number}
                </span>
                <h3 className="font-headline text-label-lg text-light-on-surface">{feat.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  {feat.description}
                </p>
              </article>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="/warranty/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigatePath('/warranty/');
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-obsidian text-on-obsidian rounded-sm font-label text-label-md hover:bg-gold-bright hover:text-on-gold-bright transition-all"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>الضمان ومعايير الجودة</span>
            </a>
            <a
              href="/contact/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigatePath('/contact/');
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-gold-accent bg-[#FFFDF8] text-light-on-surface rounded-sm font-label text-label-md hover:border-light-secondary transition-all"
            >
              <span>اطلب معاينة وعرض سعر</span>
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================== /contact =========================== */
export function StandaloneContactPage({ onNavigatePath }: NavProps) {
  const serviceOptions = [
    ...SERVICES.map((s) => s.title),
    ...EXTENDED_SERVICES.map((s) => s.title),
  ];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceLabel, setServiceLabel] = useState(serviceOptions[0] ?? 'مظلات السيارات');
  const [district, setDistrict] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submittedText, setSubmittedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateQuoteForm({ fullName, phone });
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setCopied(false);
    const refCode = `WRF-${Math.floor(100000 + Math.random() * 900000)}`;
    const summary = [
      `طلب معاينة وعرض سعر — ${BRAND_INFO.fullName} (${refCode})`,
      `الاسم: ${fullName.trim()}`,
      `الجوال: ${sanitizePhone(phone.trim())}`,
      `نوع الخدمة: ${serviceLabel}`,
      district.trim() ? `الحي / المدينة: ${district.trim()}` : '',
      details.trim() ? `تفاصيل إضافية: ${details.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    setSubmittedText(summary);
  };

  const handleCopy = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-col">
      <PageHeroHeader
        breadcrumbLabel="تواصل معنا"
        eyebrow="حجز معاينة وطلب عرض سعر"
        title="تواصل معنا — وارف للمظلات والسواتر"
        description="تواصل مباشرة عبر الهاتف أو واتساب، أو عبّئ نموذج طلب المعاينة وعرض السعر لتجهيز تفاصيل مشروعك في الرياض وإرسالها فوراً."
        onNavigatePath={onNavigatePath}
      />

      <section className="section-gold-wash-light py-section-sm lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <a
                id="btn-call-contact-page"
                data-event="click_call"
                data-location="contact_page"
                href={CONTACT_INFO.phoneHref}
                className="flex flex-col gap-2 px-6 py-5 bg-obsidian text-on-obsidian border-2 border-gold-accent rounded-lg hover:border-gold-bright transition-all"
              >
                <span className="inline-flex items-center gap-2 font-label text-label-md text-on-obsidian-elevated">
                  <Phone className="w-4 h-4 text-gold-bright shrink-0" aria-hidden="true" />
                  <span>اتصال مباشر</span>
                </span>
                <span dir="ltr" className="font-mono text-[20px] text-gold-bright tabular-nums self-end">
                  {CONTACT_INFO.phoneDisplay}
                </span>
              </a>

              <a
                id="btn-whatsapp-contact-page"
                data-event="click_whatsapp"
                data-location="contact_page"
                href={buildGeneralWhatsAppUrl(CONTACT_INFO.phoneDisplay)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col gap-2 px-6 py-5 bg-whatsapp text-on-whatsapp border-2 border-[#0D5D44] rounded-lg hover:bg-whatsapp-hover transition-all"
              >
                <span className="inline-flex items-center gap-2 font-label text-label-md">
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>محادثة واتساب مباشرة</span>
                </span>
                <span dir="ltr" className="font-mono text-[20px] tabular-nums self-end">
                  {CONTACT_INFO.phoneDisplay}
                </span>
              </a>
            </div>

            <div className="card-gold-frame rounded-lg p-6 flex flex-col gap-3">
              <p className="inline-flex items-start gap-2.5 font-body text-body-sm text-light-on-surface">
                <MapPin className="w-4 h-4 text-light-secondary shrink-0 mt-1" aria-hidden="true" />
                <span>نطاق الخدمة: {CONTACT_INFO.serviceArea}</span>
              </p>
              {WORKING_HOURS_SCHEDULE.length > 0 && (
                <div className="inline-flex items-start gap-2.5 font-body text-body-sm text-light-on-surface">
                  <Clock className="w-4 h-4 text-light-secondary shrink-0 mt-1" aria-hidden="true" />
                  <div className="flex flex-col gap-1 flex-1 min-w-0">
                    <span className="font-medium">أوقات الدوام الرسمية:</span>
                    <dl className="flex flex-col gap-1">
                      {WORKING_HOURS_SCHEDULE.map((item) => (
                        <div
                          key={item.label}
                          className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5"
                        >
                          <dt className="text-light-on-surface">{item.label}:</dt>
                          <dd className="text-light-on-surface-variant tabular-nums">
                            {item.hoursLabel}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              )}
              <p className="inline-flex items-start gap-2.5 font-body text-body-sm text-light-on-surface">
                <Mail className="w-4 h-4 text-light-secondary shrink-0 mt-1" aria-hidden="true" />
                <a href={CONTACT_INFO.emailHref} dir="ltr" className="hover:text-light-secondary transition-colors">
                  {CONTACT_INFO.email}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 relative overflow-hidden card-gold-frame rounded-lg p-6 sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
            />
            <div className="flex flex-col gap-1.5 mb-7 pb-5 border-b border-gold-accent/50">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                نموذج طلب معاينة وعرض سعر
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                أدخل بياناتك لإعداد ملخص واضح وإرساله مباشرة عبر واتساب.
              </p>
            </div>

            {submittedText ? (
              <div role="status" className="flex flex-col gap-5 p-6 bg-light-surface border border-gold-accent/60 rounded-md">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">تم تجهيز طلبك بنجاح</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      اضغط أدناه لإرسال التفاصيل مباشرة إلى فريق وارف عبر واتساب.
                    </p>
                  </div>
                </div>
                <pre className="whitespace-pre-wrap font-body text-body-sm text-light-on-surface bg-[#FFFDF8] p-4 rounded-sm border border-gold-accent/40 leading-relaxed">
                  {submittedText}
                </pre>
                <div className="flex flex-wrap gap-3">
                  <a
                    id="btn-whatsapp-contact-page-submit"
                    data-event="submit_quote_whatsapp"
                    data-location="contact_page_summary"
                    href={buildWhatsAppUrl(CONTACT_INFO.phoneDisplay, submittedText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-whatsapp text-on-whatsapp rounded-sm font-label text-label-md hover:bg-whatsapp-hover transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>إرسال عبر واتساب</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-sm border border-gold-accent/60 bg-[#FFFDF8] text-light-on-surface font-label text-label-md cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-whatsapp" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'تم النسخ' : 'نسخ الملخص'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedText(null)}
                    className="px-4 py-3 text-light-secondary font-label text-label-md hover:underline cursor-pointer"
                  >
                    تعديل الطلب
                  </button>
                </div>
              </div>
            ) : (
              <form
                id="standalone-contact-form"
                data-event="quote_form"
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-light-on-surface">الاسم الكامل</span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      placeholder="أدخل اسمك الكامل"
                      className="w-full rounded-md border border-gold-accent/70 bg-[#FDFBF7] px-4 py-3 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-gold-accent/25"
                    />
                    {errors.fullName && (
                      <span role="alert" className="font-body text-body-sm text-light-error">
                        {errors.fullName}
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-light-on-surface">رقم الجوال</span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="05XXXXXXXX"
                      className="w-full rounded-md border border-gold-accent/70 bg-[#FDFBF7] px-4 py-3 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-gold-accent/25"
                    />
                    {errors.phone && (
                      <span role="alert" className="font-body text-body-sm text-light-error">
                        {errors.phone}
                      </span>
                    )}
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-light-on-surface">نوع الخدمة</span>
                    <select
                      value={serviceLabel}
                      onChange={(e) => setServiceLabel(e.target.value)}
                      className="w-full rounded-md border border-gold-accent/70 bg-[#FDFBF7] px-4 py-3 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-gold-accent/25"
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-light-on-surface">الحي / المدينة</span>
                    <input
                      type="text"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      placeholder="مثال: الرياض — حي الياسمين"
                      className="w-full rounded-md border border-gold-accent/70 bg-[#FDFBF7] px-4 py-3 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-gold-accent/25"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-light-on-surface">تفاصيل إضافية (المساحة والمواصفات)</span>
                  <textarea
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="اكتب المساحة التقريبية أو نوع التصميم المطلوب..."
                    className="w-full rounded-md border border-gold-accent/70 bg-[#FDFBF7] px-4 py-3 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-gold-accent/25"
                  />
                </label>

                <button
                  id="btn-submit-standalone-contact"
                  data-event="submit_quote_form"
                  data-location="contact_page_form"
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 self-start px-8 py-3.5 bg-obsidian text-on-obsidian rounded-md font-label text-label-lg hover:bg-gold-bright hover:text-on-gold-bright transition-all cursor-pointer"
                >
                  <span>إرسال طلب المعاينة وعرض السعر</span>
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================== /projects =========================== */
type GalleryTab = 'all' | 'car-shades' | 'fences' | 'pergolas' | 'misc';

const GALLERY_TABS: ReadonlyArray<{ id: GalleryTab; label: string }> = [
  { id: 'all', label: 'الكل' },
  { id: 'car-shades', label: 'مظلات سيارات' },
  { id: 'fences', label: 'سواتر' },
  { id: 'pergolas', label: 'برجولات' },
  { id: 'misc', label: 'ساندوتش بانل' },
];

export function ProjectsGalleryPage({
  onNavigatePath,
  onSelectProject,
}: NavProps & {
  onSelectProject: (project: ProjectItem, list: ProjectItem[], index: number) => void;
}) {
  const [activeTab, setActiveTab] = useState<GalleryTab>('all');
  const filtered =
    activeTab === 'all'
      ? PROJECTS
      : activeTab === 'misc'
        ? PROJECTS.filter((p) => p.category === 'misc' && p.id.includes('sandwich'))
        : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <div className="flex flex-col">
      <PageHeroHeader
        breadcrumbLabel="معرض الأعمال"
        eyebrow="نماذج من أعمال وارف"
        title="معرض الأعمال — مظلات وسواتر وبرجولات وساندوتش بانل"
        description="تصفح صور أعمالنا المنفذة بالرياض مصنفةً حسب الفئة، واضغط على أي صورة لاستعراض تفاصيل الخامات والتشطيب بالحجم الكامل."
        onNavigatePath={onNavigatePath}
      />

      <section className="section-gold-wash-warm py-section-sm lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-9">
          <div
            role="tablist"
            aria-label="تصنيف معرض الأعمال"
            className="flex flex-wrap items-center gap-2 p-1.5 bg-[#FFFDF8] rounded-lg border-2 border-[#B48936] self-start"
          >
            {GALLERY_TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 rounded-md font-label text-label-md transition-all cursor-pointer ${
                    selected
                      ? 'bg-obsidian text-on-obsidian'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((project, idx) => (
              <ShowcaseImageFrame key={project.id} delayMs={(idx % 3) * 60} className="h-full">
                <button
                  type="button"
                  onClick={() => onSelectProject(project, filtered, idx)}
                  className="group relative text-right card-project-chocolate overflow-hidden flex flex-col flex-1 cursor-pointer"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian border-b border-[#4B3022]/20">
                    <ResilientImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      variant="card"
                      width={1600}
                      height={1200}
                      loading="lazy"
                      fallbackTitle={project.title}
                      className={`w-full h-full object-cover ${getProjectImagePositionClass(project.imageCropFocus)} image-smooth-zoom`}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-3 left-3 w-9 h-9 rounded-md glass-pill-control text-on-obsidian flex items-center justify-center opacity-85 group-hover:opacity-100"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-5 flex flex-col gap-1.5 flex-1">
                    <span className="font-label text-label-sm text-light-secondary">
                      {project.categoryLabel}
                    </span>
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      {project.title}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </button>
              </ShowcaseImageFrame>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================== /warranty =========================== */
export function WarrantyPage({ onNavigatePath }: NavProps) {
  return (
    <div className="flex flex-col">
      <PageHeroHeader
        breadcrumbLabel="الضمان ومعايير الجودة"
        eyebrow="الشفافية وجودة التنفيذ"
        title="الضمان ومعايير الجودة وآلية استلام العمل"
        description="نلتزم بتوثيق المواصفات والسماكات وشروط الضمان المكتوب لكل مشروع قبل التنفيذ، ومراجعة جميع التفاصيل الفنية ميدانياً عند تسليم الموقع."
        onNavigatePath={onNavigatePath}
      />

      <section className="section-gold-wash-light py-section-sm lg:py-section-lg border-b border-gold-accent/25">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {WARRANTY_SECTIONS.map((sec, idx) => (
            <article
              key={sec.title}
              className="relative overflow-hidden card-gold-frame rounded-lg p-7 flex flex-col gap-4"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
              />
              <span className="inline-flex items-center gap-2 font-label text-label-sm text-light-secondary">
                <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
              </span>
              <h2 className="font-headline text-title-lg text-light-on-surface">{sec.title}</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                {sec.description}
              </p>
              <ul className="flex flex-col gap-2.5 pt-2 border-t border-gold-accent/40">
                {sec.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 font-body text-body-sm text-light-on-surface leading-relaxed">
                    <Check className="w-4 h-4 text-light-secondary shrink-0 mt-1" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

/* =========================== /privacy-policy =========================== */
export function PrivacyPolicyPage({ onNavigatePath }: NavProps) {
  return (
    <div className="flex flex-col">
      <PageHeroHeader
        breadcrumbLabel="سياسة الخصوصية"
        eyebrow="حماية بيانات العملاء"
        title="سياسة الخصوصية — وارف للمظلات والسواتر"
        description="توضح هذه الصفحة كيف نتعامل مع المعلومات التي تختار مشاركتها معنا عبر الموقع أو قنوات التواصل المباشر."
        onNavigatePath={onNavigatePath}
      />

      <section className="section-gold-wash-light py-section-sm lg:py-section-lg">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 flex flex-col gap-6">
          {PRIVACY_SECTIONS.map((sec) => (
            <article key={sec.title} className="card-gold-frame rounded-lg p-6 lg:p-8 flex flex-col gap-2.5">
              <h2 className="font-headline text-title-lg text-light-on-surface">{sec.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                {sec.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

/* =========================== /prices =========================== */
export function PricesPage({ onNavigatePath }: NavProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigatePath(path);
  };

  return (
    <div className="flex flex-col">
      <PageHeroHeader
        breadcrumbLabel="أسعار المظلات والسواتر"
        eyebrow="جدول أسعار استرشادي بالرياض"
        title="أسعار المظلات والسواتر والبرجولات والساندوتش بانل"
        description="دليل استرشادي منظم لمتوسط أسعار المتر المربع بالريال السعودي لمساعدتك على التخطيط المبدئي لميزانية مشروعك قبل المعاينة الميدانية."
        onNavigatePath={onNavigatePath}
      />

      <section className="section-gold-wash-light py-section-sm lg:py-section-lg border-b border-gold-accent/25">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-8">
          <div className="p-5 sm:p-6 rounded-lg border-2 border-gold-accent bg-[#FFF9EC] font-body text-body-md text-light-on-surface leading-relaxed">
            <strong className="font-headline text-light-secondary">تنبيه مهم: </strong>
            {PRICE_TABLE_DISCLAIMER}
          </div>

          <div className="overflow-x-auto card-gold-frame rounded-lg bg-[#FFFDF8]">
            <table className="w-full min-w-[700px] border-collapse text-right">
              <thead className="bg-obsidian text-on-obsidian">
                <tr>
                  <th scope="col" className="px-5 py-4 font-headline text-label-lg border-b border-gold-accent/40">
                    القسم
                  </th>
                  <th scope="col" className="px-5 py-4 font-headline text-label-lg border-b border-gold-accent/40">
                    النوع / الخامة
                  </th>
                  <th scope="col" className="px-5 py-4 font-headline text-label-lg border-b border-gold-accent/40">
                    السعر الاسترشادي للمتر المربع
                  </th>
                  <th scope="col" className="px-5 py-4 font-headline text-label-lg border-b border-gold-accent/40">
                    ملاحظات ومحددات السعر
                  </th>
                  <th scope="col" className="px-5 py-4 font-headline text-label-lg border-b border-gold-accent/40">
                    التفاصيل
                  </th>
                </tr>
              </thead>
              <tbody>
                {PRICE_TABLE_ROWS.map((row) => (
                  <tr
                    key={row.item}
                    className="border-b border-gold-accent/30 last:border-b-0 hover:bg-light-surface-container-low/60 transition-colors"
                  >
                    <td className="px-5 py-4 font-label text-label-sm text-light-secondary whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className="px-5 py-4 font-headline text-body-md text-light-on-surface">
                      {row.item}
                    </td>
                    <td className="px-5 py-4 font-headline text-body-md font-semibold text-light-on-surface whitespace-nowrap tabular-nums">
                      {row.rangeSar}
                    </td>
                    <td className="px-5 py-4 font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                      {row.notes}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <a
                        href={ensureTrailingSlashPath(row.linkPath)}
                        onClick={(e) => handleLink(e, ensureTrailingSlashPath(row.linkPath))}
                        className="font-label text-label-sm text-light-secondary hover:underline"
                      >
                        عرض القسم
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card-gold-frame-dark text-on-obsidian rounded-lg p-7 lg:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-headline-md text-on-obsidian">
                احصل على عرض سعر دقيق ومفصل لمشروعك
              </h2>
              <p className="font-body text-body-sm text-obsidian-muted leading-relaxed">
                لأن المساحة الفعلية وسماكات الحديد والتثبيت تؤثر مباشرة في التكلفة، أرسل مقاساتك أو صور الموقع عبر واتساب أو اطلب معاينة ميدانية.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                id="btn-whatsapp-prices"
                data-event="click_whatsapp"
                data-location="prices_page"
                href={buildGeneralWhatsAppUrl(CONTACT_INFO.phoneDisplay)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-whatsapp text-on-whatsapp rounded-sm font-label text-label-md hover:bg-whatsapp-hover transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>استعلام عبر واتساب</span>
              </a>
              <a
                href="/contact/"
                onClick={(e) => handleLink(e, '/contact/')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-gold-bright text-on-gold-bright rounded-sm font-label text-label-md hover:bg-gold-accent transition-colors"
              >
                <span>طلب معاينة</span>
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================== /balady-car-shade-rules =========================== */
export function BaladyRulesPage({ onNavigatePath }: NavProps) {
  return (
    <div className="flex flex-col">
      <PageHeroHeader
        breadcrumbLabel="دليل تصاريح مظلات السيارات (بلدي)"
        eyebrow="دليل إرشادي وتنظيمي"
        title="اشتراطات تصاريح مظلات السيارات عبر منصة بلدي"
        description={BALADY_GUIDE_DATA.intro}
        onNavigatePath={onNavigatePath}
      />

      <section className="section-gold-wash-light py-section-sm lg:py-section-lg border-b border-gold-accent/25">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-10">
          <div className="flex flex-col gap-5">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              خطوات استخراج تصريح مظلة السيارة عبر منصة بلدي
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {BALADY_GUIDE_DATA.steps.map((step) => (
                <article
                  key={step.number}
                  className="relative overflow-hidden card-gold-frame rounded-lg p-6 flex flex-col gap-2.5"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-gold-accent via-gold-bright to-gold-accent"
                  />
                  <span className="font-label text-label-sm text-light-secondary tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-surface">{step.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            <article className="lg:col-span-5 card-gold-frame rounded-lg p-7 flex flex-col gap-4">
              <h2 className="font-headline text-title-lg text-light-on-surface">المستندات والمتطلبات الأساسية</h2>
              <ul className="flex flex-col gap-3">
                {BALADY_GUIDE_DATA.documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5 font-body text-body-sm text-light-on-surface leading-relaxed">
                    <Check className="w-4 h-4 text-light-secondary shrink-0 mt-1" aria-hidden="true" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </article>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {BALADY_GUIDE_DATA.rules.map((rule) => (
                <article key={rule.title} className="card-gold-frame rounded-lg p-6 flex flex-col gap-2">
                  <h3 className="font-headline text-label-lg text-light-on-surface">{rule.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                    {rule.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="card-gold-frame rounded-lg p-7 flex flex-col gap-4">
            <h2 className="font-headline text-title-lg text-light-on-surface">المراجع الرسمية</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              للتأكد من آخر التحديثات والاشتراطات البلدية المعمول بها في منطقتك، يرجى مراجعة الجهات الرسمية مباشرة:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BALADY_GUIDE_DATA.references.map((ref) => (
                <a
                  key={ref.url}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 p-5 rounded-md border border-gold-accent/60 bg-[#FFFDF8] hover:border-light-secondary transition-all"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-headline text-label-lg text-light-on-surface">{ref.label}</span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">{ref.note}</span>
                  </div>
                  <ExternalLink className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
