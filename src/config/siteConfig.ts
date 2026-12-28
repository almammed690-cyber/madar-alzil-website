export interface SiteWorkingHoursEntry {
  readonly label: string;
  readonly hoursLabel: string;
  readonly opens: string | null;
  readonly closes: string | null;
  readonly dayOfWeek: readonly string[];
}

export interface SiteConfig {
  readonly name: string;
  readonly shortName: string;
  readonly subName: string;
  readonly contractingTitle: string;
  readonly domain: string;
  readonly phoneDisplay: string;
  readonly phoneE164: string;
  readonly phoneHref: string;
  readonly whatsappHref: string;
  readonly email: string;
  readonly emailHref: string;
  readonly workingHoursSummary: string;
  readonly workingHoursDisplay: string;
  readonly workingHoursSchedule: readonly SiteWorkingHoursEntry[];
  /**
   * السجل التجاري غير متوفر حالياً — لا يُعرض للزوار حتى يُعتمد رقم رسمي صحيح.
   */
  readonly commercialRegistration: {
    readonly value: string;
    readonly isAvailable: boolean;
  };
  readonly addressLabel: string;
  readonly serviceArea: string;
  readonly city: string;
  readonly country: string;
}

/**
 * الإعدادات المركزية المعتمدة لموقع «وارف للمظلات والسواتر».
 * يجب تعديل بيانات التواصل أو الدوام أو النطاق من هذا الملف فقط.
 */
export const SITE_CONFIG: SiteConfig = {
  name: 'وارف للمظلات والسواتر',
  shortName: 'وارف',
  subName: 'للمظلات والسواتر',
  contractingTitle: 'وارف للمظلات والسواتر والمقاولات',
  domain: 'https://warifmazalat.com',
  phoneDisplay: '0559688954',
  phoneE164: '+966559688954',
  phoneHref: 'tel:+966559688954',
  whatsappHref: 'https://wa.me/966559688954',
  email: 'info@warifmazalat.com',
  emailHref: 'mailto:info@warifmazalat.com',
  workingHoursSummary: 'السبت إلى الخميس، من 8 صباحًا إلى 10 مساءً',
  workingHoursDisplay: 'السبت إلى الخميس: 08:00 صباحاً - 10:00 مساءً',
  workingHoursSchedule: [
    {
      label: 'السبت إلى الخميس',
      hoursLabel: '08:00 صباحاً - 10:00 مساءً',
      opens: '08:00',
      closes: '22:00',
      dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    },
  ],
  commercialRegistration: {
    value: '',
    isAvailable: false,
  },
  addressLabel: 'الرياض - خدمة المعاينة الميدانية لجميع الأحياء',
  serviceArea: 'الرياض - خدمة المعاينة الميدانية لجميع الأحياء',
  city: 'الرياض وأحياؤها',
  country: 'المملكة العربية السعودية',
};
