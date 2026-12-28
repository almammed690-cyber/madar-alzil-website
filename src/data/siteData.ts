export type ServiceId = 'car-shades' | 'outdoor-shades' | 'fences' | 'pergolas' | 'misc';
export type ProjectCategory = 'all' | ServiceId;

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export interface HeroHighlight {
  label: string;
  sublabel: string;
  targetHref: string;
}

export interface ServiceShowcaseImage {
  projectId: string;
  url: string;
  alt: string;
  caption: string;
}

export interface ServiceMaterialOption {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: ServiceId;
  sectionId: string;
  order: string;
  title: string;
  subtitle: string;
  description: string;
  primaryImage: ServiceShowcaseImage;
  secondaryImages: [ServiceShowcaseImage, ServiceShowcaseImage];
  specs: string[];
  materialOptions: ServiceMaterialOption[];
  executionNote: string;
  faqs: FaqItem[];
}

export type ProjectImageCropFocus = 'upper' | 'canopy' | 'center';

export interface ProjectItem {
  id: string;
  category: ServiceId;
  categoryLabel: string;
  serviceId: ServiceId;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  imageCropFocus: ProjectImageCropFocus;
  details: {
    scope: string;
    material: string;
    finish: string;
  };
}

export type FeatureIconId = 'shield' | 'ruler' | 'clock' | 'file-check' | 'headphones';

export interface CompanyFeature {
  id: string;
  number: string;
  icon: FeatureIconId;
  title: string;
  description: string;
}

/**
 * مساحة جاهزة لعرض إحصائيات وأرقام الشركة الحقيقية (مثل عدد المشاريع، سنوات الخبرة، العملاء).
 * تُبقى مخفية تلقائياً ما دامت الحقول غير مفعّلة أو فارغة حتى يؤكد صاحب الشركة الأرقام الرسمية.
 */
export interface CompanyStatItem {
  id: string;
  label: string;
  value: string;
  confirmed: boolean;
}

export interface GuideCard {
  id: string;
  order: string;
  title: string;
  summary: string;
  points: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND_INFO = {
  shortName: 'وارف',
  subName: 'للمظلات والسواتر',
  fullName: 'وارف للمظلات والسواتر',
  contractingTitle: 'وارف للمظلات والسواتر والمقاولات',
} as const;

export interface HeroPromoOffer {
  /**
   * لا يُعرض الخصم كعرض دائم — اجعل القيمة true فقط عندما يكون العرض التجاري معتمداً وسارياً.
   */
  readonly isActive: boolean;
  readonly prefix: string;
  readonly highlight: string;
  readonly suffix: string;
  /**
   * تاريخ انتهاء اختياري بصيغة ISO (مثال: '2026-12-31T23:59:59+03:00'). عند انتهائه يُخفى العرض تلقائياً.
   */
  readonly expiresAt: string | null;
}

export const HERO_PROMO_OFFER: HeroPromoOffer = {
  isActive: true,
  prefix: 'خصم',
  highlight: '30%',
  suffix: '',
  expiresAt: null,
};

export function isPromoOfferActive(offer: HeroPromoOffer, now: Date = new Date()): boolean {
  if (!offer.isActive) return false;
  if (!offer.expiresAt) return true;
  const expiryMs = Date.parse(offer.expiresAt);
  if (Number.isNaN(expiryMs)) return false;
  return now.getTime() <= expiryMs;
}

export interface WorkingHoursEntry {
  label: string;
  hoursLabel: string;
  opens: string | null;
  closes: string | null;
  dayOfWeek: readonly string[];
}

export const WORKING_HOURS_SCHEDULE: readonly WorkingHoursEntry[] = [
  {
    label: 'السبت إلى الخميس',
    hoursLabel: '08:00 صباحاً - 10:00 مساءً',
    opens: '08:00',
    closes: '22:00',
    dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
  },
] as const;

export const CONTACT_INFO = {
  phoneDisplay: '0559688954',
  phoneE164: '+966559688954',
  phoneHref: 'tel:+966559688954',
  whatsappHref: 'https://wa.me/966559688954',
  email: 'info@warifmazalat.com',
  emailHref: 'mailto:info@warifmazalat.com',
  commercialRegistration: '',
  workingHours: 'السبت إلى الخميس: 08:00 صباحاً - 10:00 مساءً',
  serviceArea: 'الرياض وأحياؤها — المملكة العربية السعودية',
} as const;

export interface SocialLinkItem {
  id: 'whatsapp' | 'instagram' | 'x' | 'tiktok' | 'snapchat';
  label: string;
  href: string;
}

/**
 * روابط حسابات التواصل الاجتماعي الفعّالة فقط.
 */
export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  { id: 'whatsapp', label: 'واتساب', href: 'https://wa.me/966559688954' },
] as const;

export const DEVELOPER_CREDIT = {
  label: 'تصميم وتطوير الموقع:',
  handle: '@alm_92_y',
  instagramUrl: 'https://www.instagram.com/alm_92_y/',
} as const;

export const HERO_IMAGE = {
  url: '/images/enhanced/waref-riyadh-shades-pergolas-hero.jpg',
  alt: 'برجولة ومجلس زجاجي بإطارات معدنية داكنة وإضاءة مسائية دافئة',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', href: '/#hero', label: 'الرئيسية' },
  { id: 'services', href: '/#services', label: 'خدماتنا' },
  { id: 'projects', href: '/#projects', label: 'معرض الأعمال' },
  { id: 'why-us', href: '/#why-us', label: 'من نحن' },
  { id: 'articles', href: '/articles/', label: 'المقالات والنصائح' },
  { id: 'faq', href: '/#faq', label: 'الأسئلة الشائعة' },
  { id: 'contact', href: '/#contact', label: 'تواصل معنا' },
];

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  {
    label: 'أعمال المظلات والسواتر',
    sublabel: 'مظلات السيارات والمظلات الخارجية وسواتر الأسوار بمختلف الأنظمة',
    targetHref: '#service-car-shades',
  },
  {
    label: 'البرجولات والجلسات الخارجية',
    sublabel: 'تصميم وتنفيذ البرجولات المعدنية والمجالس الزجاجية والجلسات المفتوحة',
    targetHref: '#service-pergolas',
  },
  {
    label: 'المقاولات والإنشاءات والهناجر',
    sublabel: 'الهناجر والمنشآت، إنشاء وتجهيز محطات الوقود، وغرف الساندوتش بانل',
    targetHref: '#service-misc',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'car-shades',
    sectionId: 'service-car-shades',
    order: '01',
    title: 'مظلات السيارات',
    subtitle: 'أنظمة الكابولي والشد الإنشائي والمواقف',
    description:
      'تنفيذ مظلات المواقف الخاصة والمجمعات بأنظمة الكابولي والشد الإنشائي الهرمي والقوسي، بهياكل حديدية متينة وأغطية تتحمل الظروف المناخية وتنسجم مع الواجهة.',
    primaryImage: {
      projectId: 'car-shade-night-cantilever',
      url: '/images/enhanced/riyadh-car-shade-cantilever-night.jpg',
      alt: 'مظلة سيارات كابولي مقوسة بإضاءة سفلية وزخرفة قص ليزر',
      caption: 'مظلة سيارات كابولي بإضاءة سفلية وزخرفة قص ليزر',
    },
    secondaryImages: [
      {
        projectId: 'car-shade-laser-truss',
        url: '/images/enhanced/riyadh-car-shade-laser-cantilever.jpg',
        alt: 'مظلة سيارات بعمود جانبي وهيكل حديدي داكن مزخرف بقص الليزر',
        caption: 'مظلة كابولي بعمود جانبي وزخرفة هندسية',
      },
      {
        projectId: 'car-shade-multi-bay',
        url: '/images/enhanced/riyadh-residential-parking-shades.jpg',
        alt: 'مظلات مواقف سيارات متعددة بنظام الشد الإنشائي لمجمع سكني',
        caption: 'تغطية مواقف متعددة بنظام الشد الإنشائي',
      },
    ],
    specs: [
      'أنظمة كابولي بأعمدة جانبية توفر سهولة كاملة في دخول وخروج المركبات',
      'تغطيات شد إنشائي هرمية وقوسية لمواقف الفلل والمشاريع والمجمعات',
      'هياكل حديدية بسماكات مدروسة ودهانات خارجية متوافقة مع لون المبنى',
    ],
    materialOptions: [
      {
        title: 'مظلات الكابولي',
        description:
          'نظام تثبيت جانبي دون أعمدة أمامية، يتيح مساحة حركة واسعة للسيارات مع إمكانية دمج تفاصيل قص الليزر والإضاءة.',
      },
      {
        title: 'مظلات الشد الإنشائي',
        description:
          'أقمشة مشدودة عالية التحمل بتصاميم هرمية أو مقوسة لتغطية المواقف الفردية وصفوف المواقف المتعددة.',
      },
      {
        title: 'الهياكل والدهانات الخارجية',
        description:
          'تجهيز الهيكل المعدني بسماكات مناسبة للأبعاد الفعلية مع دهانات خارجية تقاوم الحرارة والعوامل الجوية.',
      },
    ],
    executionNote: 'تُحدَّد المقاسات ونقاط التثبيت وفق مخطط الموقف ومسار المركبات في الموقع.',
    faqs: [
      {
        id: 'car-shades-faq-system',
        question: 'ما الفرق بين مظلات الكابولي ومظلات الشد الإنشائي للسيارات؟',
        answer:
          'تعتمد مظلات الكابولي على أعمدة تثبيت جانبية تترك واجهة الموقف مفتوحة تماماً لتسهيل دخول وخروج المركبات، بينما تُصمم مظلات الشد الإنشائي الهرمية أو القوسية لتغطية المواقف الفردية وصفوف المواقف المتعددة بتوزيع متناظر للأعمدة.',
      },
      {
        id: 'car-shades-faq-materials',
        question: 'ما أبرز خيارات تغطية مظلات السيارات المتوفرة؟',
        answer:
          'نوفر تغطيات أقمشة الشد الإنشائي PVC عالية التحمل، وألواح البولي كربونيت، إضافةً إلى التغطيات المعدنية والهياكل المزودة بتفاصيل قص الليزر وفق طبيعة المبنى واتجاه الشمس في الرياض.',
      },
      {
        id: 'car-shades-faq-pricing',
        question: 'ما العوامل التي تحدد تكلفة تنفيذ مظلة السيارة؟',
        answer:
          'يتحدد السعر النهائي بناءً على مساحة الموقف وعدد المركبات، والنظام الإنشائي المختار (كابولي أو شد إنشائي)، وسماكات الحديد المطلوبة للأحمال، ونوع التغطية والدهانات وتجهيزات الإضاءة.',
      },
      {
        id: 'car-shades-faq-site-check',
        question: 'هل تتوفر معاينة للموقف ورفع المقاسات في الرياض قبل التنفيذ؟',
        answer:
          `نعم، يمكن تنسيق معاينة ميدانية لموقع الموقف ومراجعة نقاط التثبيت ومسار المركبات قبل تقديم العرض النهائي عبر الاتصال أو واتساب على الرقم ${CONTACT_INFO.phoneDisplay}.`,
      },
    ],
  },
  {
    id: 'outdoor-shades',
    sectionId: 'service-outdoor-shades',
    order: '02',
    title: 'المظلات الخارجية',
    subtitle: 'مظلات الواجهات والممرات والأنظمة المتحركة',
    description:
      'أعمال التظليل للواجهات والمداخل والممرات والأفنية بأنظمة معدنية ثابتة، ومظلات قابلة للسحب، وتغطيات قص ليزر مصممة وفق طبيعة المساحة واتجاه الشمس.',
    primaryImage: {
      projectId: 'outdoor-shade-gold-canopy',
      url: '/images/enhanced/riyadh-outdoor-gold-canopy-shade.jpg',
      alt: 'مظلة خارجية واسعة بهيكل معدني ذهبي وإضاءة خطية مدمجة',
      caption: 'مظلة واجهة بهيكل معدني وإضاءة خطية مدمجة',
    },
    secondaryImages: [
      {
        projectId: 'outdoor-shade-retractable',
        url: '/images/enhanced/riyadh-retractable-outdoor-shade.jpg',
        alt: 'مظلة خارجية قابلة للسحب فوق جلسة مفتوحة',
        caption: 'مظلة قابلة للسحب للجلسات والواجهات',
      },
      {
        projectId: 'outdoor-shade-laser-corridor',
        url: '/images/enhanced/riyadh-laser-cut-corridor-shade.jpg',
        alt: 'مظلة ممر جانبي بألواح حديد مقصوصة بالليزر بنقش هندسي داكن',
        caption: 'تغطية ممر جانبي بألواح قص ليزر',
      },
    ],
    specs: [
      'مظلات واجهات ومداخل بهياكل معدنية وتجهيزات إضاءة خطية مدمجة',
      'أنظمة تظليل قابلة للسحب تمنح مرونة في التحكم بالظل والتهوية',
      'تغطيات قص ليزر أو قماش مشدود تُنفذ وفق تفاصيل الممر والواجهة',
    ],
    materialOptions: [
      {
        title: 'مظلات الواجهات والساحات',
        description:
          'هياكل معدنية واسعة للواجهات التجارية والمداخل مع إمكانية دمج الإنارة الخطية وتنسيق التشطيب الخارجي.',
      },
      {
        title: 'المظلات القابلة للسحب',
        description:
          'أغطية خارجية تعمل على مجارٍ معدنية تتيح الفتح والإغلاق السلس فوق الجلسات والممرات المفتوحة.',
      },
      {
        title: 'تغطيات قص الليزر والمداخل',
        description:
          'ألواح حديد مقصوصة بالليزر CNC أو شد قماشي منظم لتظليل الممرات الجانبية والأفنية.',
      },
    ],
    executionNote: 'يُعتمد نظام التثبيت والتغطية بما يتلاءم مع حركة الهواء وزاوية التعرض للشمس.',
    faqs: [
      {
        id: 'outdoor-shades-faq-fixed-vs-retractable',
        question: 'متى يُفضّل اختيار المظلات الثابتة ومتى تناسب المظلات القابلة للسحب؟',
        answer:
          'تناسب المظلات المعدنية الثابتة الواجهات والمداخل التي تحتاج إلى تظليل دائم وتمديدات إنارة خطية، بينما تمنح المظلات القابلة للسحب مرونة في فتح السقف وإغلاقه فوق الجلسات المفتوحة والأفنية حسب وقت اليوم.',
      },
      {
        id: 'outdoor-shades-faq-laser',
        question: 'هل يمكن تنفيذ مظلات الممرات والواجهات بألواح قص الليزر CNC؟',
        answer:
          'نعم، ننفذ تغطيات الممرات الجانبية والمداخل بألواح حديد مقصوصة بالليزر بنقوش هندسية مدروسة توفر ظلاً متوازناً وتسمح بمرور الهواء الطبيعي.',
      },
      {
        id: 'outdoor-shades-faq-mounting',
        question: 'كيف يتم تثبيت المظلات الخارجية دون الإضرار بتشطيب الواجهة؟',
        answer:
          'تُدرس نقاط التثبيت الجدارية أو الأرضية أثناء المعاينة بحيث تتحمل حركة الهواء وتُنفذ بقواعد وبراغٍ مخفية تحافظ على نظافة تشطيب الواجهة.',
      },
      {
        id: 'outdoor-shades-faq-quote',
        question: 'ما البيانات المطلوبة لطلب عرض سعر للمظلات الخارجية؟',
        answer:
          `يكفي تحديد موقع التركيب (مدخل، ممر، واجهة، أو جلسة) والأبعاد التقريبية مع إرسال صورة للموقع عبر واتساب على الرقم ${CONTACT_INFO.phoneDisplay}.`,
      },
    ],
  },
  {
    id: 'fences',
    sectionId: 'service-fences',
    order: '03',
    title: 'أعمال السواتر',
    subtitle: 'شرائح الحديد وقص الليزر للأسوار والأسطح',
    description:
      'توريد وتركيب السواتر للأسوار والأسطح بشرائح الحديد الأفقية والمجدولة وألواح قص الليزر، بتثبيت محكم يحقق الخصوصية ويحافظ على استقامة السور وتناسق الواجهة.',
    primaryImage: {
      projectId: 'screen-black-louvers',
      url: '/images/enhanced/riyadh-black-louver-privacy-screen.jpg',
      alt: 'ساتر شرائح حديد أفقية بلون أسود مطفي أعلى السور',
      caption: 'ساتر شرائح حديد أفقية بلون أسود مطفي',
    },
    secondaryImages: [
      {
        projectId: 'screen-warm-slats',
        url: '/images/enhanced/riyadh-wood-tone-home-screen.jpg',
        alt: 'ساتر شرائح معدنية بدرجة خشبية هادئة أعلى سور أبيض',
        caption: 'ساتر شرائح بدرجة خشبية متناسقة مع السور',
      },
      {
        projectId: 'screen-cnc-laser',
        url: '/images/enhanced/riyadh-cnc-laser-privacy-screen.jpg',
        alt: 'ساتر حديد مقصوص بالليزر CNC بنقش هندسي داكن',
        caption: 'ساتر قص ليزر بنقش هندسي منتظم',
      },
    ],
    specs: [
      'شرائح حديد أفقية ومجدولة تحقق الخصوصية مع مرور الهواء',
      'ألواح قص ليزر CNC بنقوش هندسية ومقاسات مفصلة لكل سور',
      'تثبيت نظيف ودهانات مقاومة للعوامل الجوية بدرجات مطابقة للواجهة',
    ],
    materialOptions: [
      {
        title: 'سواتر الشرائح الأفقية',
        description:
          'شرائح معدنية متراصة توفر حجباً فعالاً للرؤية وخطوطاً مستقيمة باللون الأسود المطفي أو الدرجات الخشبية.',
      },
      {
        title: 'سواتر الشرائح المجدولة',
        description:
          'تداخل معدني منظم يوازن بين الخصوصية والتهوية، مع ثبات عالٍ على الأسوار والأسطح.',
      },
      {
        title: 'سواتر قص الليزر CNC',
        description:
          'ألواح حديدية مفرغة بنقوش هندسية متقنة تمنح الأسوار والفواصل الخارجية حضوراً معمارياً متناسقاً.',
      },
    ],
    executionNote: 'تُضبط ارتفاعات السواتر ونقاط التثبيت بدقة دون الإضرار بتشطيب السور القائم.',
    faqs: [
      {
        id: 'fences-faq-types',
        question: 'ما الفرق بين سواتر الشرائح الأفقية والسواتر المجدولة؟',
        answer:
          'توفر الشرائح الأفقية المائلة حجباً كاملاً للرؤية مع السماح بمرور الهواء عبر فتحات مائلة، بينما تعتمد السواتر المجدولة على تداخل شرائح معدنية تمنح توازناً عالياً بين الخصوصية وتخفيف ضغط الرياح على السور.',
      },
      {
        id: 'fences-faq-laser',
        question: 'هل تناسب سواتر قص الليزر CNC الأسوار السكنية والفلل؟',
        answer:
          'نعم، تمنح ألواح قص الليزر حضورًا معمارياً مميزاً أعلى الأسوار والفواصل، ويمكن اختيار نسبة التفريغ وحجم النقش الهندسي بما يحقق الخصوصية المطلوبة وتناسق الواجهة.',
      },
      {
        id: 'fences-faq-color',
        question: 'هل يمكن مطابقة لون الساتر مع لون السور أو الواجهة؟',
        answer:
          'نعم، تتوفر دهانات خارجية مقاومة للعوامل الجوية بدرجات الأسود المطفي والأبيض والبيج والرمادي، إضافةً إلى التشطيب الخشبي الهادئ المتناسق مع الواجهات.',
      },
      {
        id: 'fences-faq-measurement',
        question: 'كيف يتم تحديد الارتفاع والتثبيت الآمن للساتر؟',
        answer:
          `تُرفع مقاسات امتداد السور ويُفحص وضع الجدار خلال المعاينة لضبط ارتفاع الساتر وتوزيع الأعمدة الداعمة بصورة تحافظ على استقامة السور، وللتنسيق تواصل على ${CONTACT_INFO.phoneDisplay}.`,
      },
    ],
  },
  {
    id: 'pergolas',
    sectionId: 'service-pergolas',
    order: '04',
    title: 'البرجولات والجلسات الخارجية',
    subtitle: 'البرجولات المعدنية والمجالس الزجاجية',
    description:
      'تصميم وتنفيذ البرجولات والمجالس الزجاجية والجلسات الخارجية للحدائق والأفنية والأسطح، بتفاصيل معمارية متوازنة تجمع بين متانة الهيكل والإنارة وتوزيع الظل.',
    primaryImage: {
      projectId: 'pergola-glass-majlis-night',
      url: '/images/enhanced/riyadh-glass-majlis-outdoor-seating.jpg',
      alt: 'مجلس خارجي زجاجي بإطار ألمنيوم أسود مطفي وإضاءة مسائية دافئة',
      caption: 'مجلس زجاجي خارجي بإطار أسود وإضاءة دافئة',
    },
    secondaryImages: [
      {
        projectId: 'pergola-poolside-laser',
        url: '/images/enhanced/riyadh-poolside-laser-pergola.jpg',
        alt: 'برجولة جلسة خارجية بسقف قص ليزر هندسي بجوار الحديقة والمسبح',
        caption: 'برجولة حديقة بسقف قص ليزر هندسي',
      },
      {
        projectId: 'pergola-lawn-steel',
        url: '/images/enhanced/riyadh-modern-garden-steel-pergola.jpg',
        alt: 'برجولة حديقة بهيكل معدني رمادي داكن وسط مسطح أخضر',
        caption: 'برجولة معدنية للحدائق والمساحات المفتوحة',
      },
    ],
    specs: [
      'برجولات حديد وألمنيوم بأسقف شرائح أو قص ليزر هندسي',
      'مجالس خارجية بواجهات زجاجية سحاب وتجهيزات إنارة مدمجة',
      'تنسيق متكامل بين الهيكل المعدني والتكسيات الجانبية والأرضيات',
    ],
    materialOptions: [
      {
        title: 'المجالس الخارجية الزجاجية',
        description:
          'هياكل ألمنيوم وحديد مع واجهات زجاجية سحاب وإضاءة داخلية ومحيطية للحدائق والأفنية.',
      },
      {
        title: 'برجولات قص الليزر والشرائح',
        description:
          'أسقف معدنية مفرغة بالليزر أو شرائح متوازية تمنح تظليلاً متدرجاً حول الحدائق والمسابح.',
      },
      {
        title: 'الجلسات الخارجية المفتوحة',
        description:
          'تنفيذ جلسات الزوايا والأفنية بالأعمدة الشرائحية والتكسيات الجدارية وتمديدات الإضاءة.',
      },
    ],
    executionNote: 'تُفصّل أبعاد البرجولة وتوزيع الإنارة والزجاج بما يلائم طبيعة المساحة واستخدامها.',
    faqs: [
      {
        id: 'pergolas-faq-open-vs-glass',
        question: 'ما الفرق بين البرجولات المفتوحة والمجالس الخارجية الزجاجية؟',
        answer:
          'تُركّز البرجولات المفتوحة على تظليل جلسات الحدائق والمسابح عبر أسقف الشرائح أو قص الليزر مع تهوية مفتوحة، بينما تُجهز المجالس الزجاجية بواجهات زجاجية سحاب وعزل حراري يتيح الاستفادة من الجلسة في مختلف الأجواء.',
      },
      {
        id: 'pergolas-faq-roof',
        question: 'ما خيارات السقف المتاحة للبرجولات والجلسات الخارجية؟',
        answer:
          'تتنوع أسقف البرجولات بين شرائح الحديد أو الألمنيوم المتوازية، وألواح قص الليزر الهندسي، والأسقف المغلقة أو المزودة بألواح التظليل والإنارة المخفية حسب رغبة العميل.',
      },
      {
        id: 'pergolas-faq-lighting',
        question: 'هل تشمل أعمال البرجولات تمديدات الإضاءة والتكسيات الجانبية؟',
        answer:
          'نعم، يمكن تجهيز البرجولة أو المجلس الزجاجي بوحدات إضاءة جدارية وخطية مدمجة، مع تكسيات جانبية شرائحية تضيف خصوصية وهدوءاً بصرياً للمكان.',
      },
      {
        id: 'pergolas-faq-planning',
        question: 'هل يمكن تنفيذ البرجولة على السطح أو في فناء محدود المساحة؟',
        answer:
          `نعم، تُفصّل جميع مقاسات البرجولات والجلسات بدقة لتتناسب مع الأحواش وزوايا الحدائق والأسطح، ويمكنك طلب معاينة واستشارة مباشرة على ${CONTACT_INFO.phoneDisplay}.`,
      },
    ],
  },
  {
    id: 'misc',
    sectionId: 'service-misc',
    order: '05',
    title: 'أعمال المقاولات والإنشاءات',
    subtitle: 'الهناجر والمنشآت · محطات الوقود · غرف الساندوتش بانل',
    description:
      'تنفيذ مشاريع المقاولات والإنشاءات المعدنية، وتشمل بناء الهناجر والمستودعات والمنشآت، وإنشاء وتجهيز محطات الوقود، وتوريد وتركيب غرف الساندوتش بانل المعزولة والأعمال الإنشائية المساندة وفق المواصفات الفنية.',
    primaryImage: {
      projectId: 'misc-sandwich-panel-room',
      url: '/images/enhanced/riyadh-sandwich-panel-room.jpg',
      alt: 'غرفة وملحق إنشائي بألواح الساندوتش بانل المعزولة ونوافذ الألمنيوم',
      caption: 'تنفيذ غرف وملحقات الساندوتش بانل المعزولة',
    },
    secondaryImages: [
      {
        projectId: 'misc-sandwich-annex',
        url: '/images/enhanced/riyadh-sandwich-panel-annex.jpg',
        alt: 'ملحق خارجي من ألواح الساندوتش بانل بتشطيب متناسق وسقف مائل',
        caption: 'ملحق ساندوتش بانل بنوافذ ألمنيوم وتشطيب متكامل',
      },
      {
        projectId: 'misc-door-polycarbonate',
        url: '/images/enhanced/riyadh-polycarbonate-door-canopy.jpg',
        alt: 'مظلة مدخل من البولي كربونيت المقوس بهيكل حديدي أسود',
        caption: 'أعمال التغطيات المساندة ومظلات المداخل',
      },
    ],
    specs: [
      'تنفيذ الهناجر والمستودعات والمنشآت الحديدية بهياكل مصممة للأحمال والاستخدام التجاري والصناعي',
      'إنشاء وتجهيز محطات الوقود بما يشمل المظلات المعدنية والتكسيات والأعمال الإنشائية بالموقع',
      'تركيب غرف وملحقات الساندوتش بانل المعزولة وأعمال المقاولات والتغطيات المساندة',
    ],
    materialOptions: [
      {
        title: 'الهناجر والمنشآت المعدنية',
        description:
          'تصميم وتنفيذ الهياكل الحديدية للهناجر والمستودعات والمنشآت التجارية والصناعية مع التغطية والعزل والتشطيبات اللازمة.',
      },
      {
        title: 'إنشاء وتجهيز محطات الوقود',
        description:
          'تنفيذ الأعمال الإنشائية ومظلات المحطات المعدنية والتكسيات الخارجية وتجهيز مرافق الخدمة وفق اشتراطات الموقع.',
      },
      {
        title: 'غرف الساندوتش بانل وأعمال المقاولات',
        description:
          'بناء الغرف والملحقات المعزولة بألواح الساندوتش بانل مع الأبواب والنوافذ، إلى جانب أعمال المقاولات العامة ومظلات المداخل والتغطيات المساندة.',
      },
    ],
    executionNote: 'تُدار مراحل التنفيذ الإنشائي بدءًا من دراسة المتطلبات والرفع المساحي وحتى التسليم النهائي للمشروع.',
    faqs: [
      {
        id: 'misc-faq-hangars',
        question: 'ما نطاق الأعمال التي تنفذها وارف في الهناجر والمستودعات؟',
        answer:
          'ننفذ الهناجر والمنشآت المعدنية بدايةً من دراسة الأحمال والأبعاد والهيكل الحديدي الرئيسي وحتى تغطية الأسقف والجدران والعزل والتشطيبات المطلوبة للاستخدام التجاري والصناعي.',
      },
      {
        id: 'misc-faq-fuel-stations',
        question: 'ماذا يشمل إنشاء وتجهيز محطات الوقود؟',
        answer:
          'تشمل الأعمال تنفيذ مظلات المحطات المعدنية والواجهات والتكسيات الخارجية ومرافق الخدمة والمساندة الإنشائية في الموقع وفق الاشتراطات والمخططات المعتمدة.',
      },
      {
        id: 'misc-faq-sandwich-panel',
        question: 'لماذا تُستخدم ألواح الساندوتش بانل في الغرف والملحقات الخارجية؟',
        answer:
          'تتميز ألواح الساندوتش بانل بوجود نواة عازلة للحرارة والصوت بين طبقتين معدنيتين، مما يجعلها خياراً عملياً لبناء الغرف الخارجية وملاحق الأسطح ومرافق الخدمة مع إحكام الفواصل والأبواب والنوافذ.',
      },
      {
        id: 'misc-faq-quote',
        question: 'كيف يمكن الحصول على تسعير دقيق لمشروع مقاولات أو إنشاءات في الرياض؟',
        answer:
          `يُفضّل تزويدنا بنطاق العمل والمساحة التقريبية أو المخطط الهندسي إن توفر عبر واتساب أو الاتصال المباشر على ${CONTACT_INFO.phoneDisplay} لتحديد المواصفات وإعداد عرض سعر مفصل.`,
      },
    ],
  },
];

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'car-shades', label: 'مظلات السيارات' },
  { id: 'outdoor-shades', label: 'المظلات الخارجية' },
  { id: 'fences', label: 'أعمال السواتر' },
  { id: 'pergolas', label: 'البرجولات والجلسات' },
  { id: 'misc', label: 'المقاولات والساندوتش بانل' },
];

export const PROJECTS: ProjectItem[] = [
  // 1. Car Shades (6)
  {
    id: 'car-shade-night-cantilever',
    category: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    title: 'مظلة كابولي مقوسة بإضاءة ليلية',
    description:
      'هيكل كابولي بعمود جانبي يترك واجهة الموقف مفتوحة تماماً، مع أذرع مقصوصة بالليزر وإنارة سفلية تبرز الخطوط المعدنية مساءً.',
    imageUrl: '/images/enhanced/riyadh-car-shade-cantilever-night.jpg',
    imageAlt: 'مظلة سيارات كابولي مقوسة بإضاءة ليلية وزخرفة قص ليزر',
    imageCropFocus: 'canopy',
    details: {
      scope: 'مواقف جانبية دون أعمدة أمامية',
      material: 'هيكل فولاذي كابولي، قماش شد إنشائي، زخرفة قص ليزر',
      finish: 'طلاء مقاوم للعوامل الجوية وتمديد إضاءة سفلية',
    },
  },
  {
    id: 'car-shade-laser-truss',
    category: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    title: 'مظلة موقف جانبي بزخرفة ليزر',
    description:
      'تغطية مقوسة تستند إلى أذرع حديدية مفرغة بنقش هندسي، صُممت لتوفير ظل مستقر مع حركة مريحة للمركبة داخل الفناء.',
    imageUrl: '/images/enhanced/riyadh-car-shade-laser-cantilever.jpg',
    imageAlt: 'مظلة سيارات مقوسة بهيكل حديدي داكن وزخرفة هندسية فوق موقف سكني',
    imageCropFocus: 'canopy',
    details: {
      scope: 'مواقف سكنية بعمود جانبي',
      material: 'حديد مقصوص بالليزر مع غطاء قماش مشدود',
      finish: 'دهان رمادي داكن متناغم مع الجدار الحجري',
    },
  },
  {
    id: 'car-shade-multi-bay',
    category: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    title: 'مظلات مواقف متعددة لمجمع سكني',
    description:
      'صفوف متصلة من مظلات الشد الإنشائي الهرمي تغطي عدداً كبيراً من المركبات بتنظيم متناظر يراعي مسارات الدخول والالتفاف.',
    imageUrl: '/images/enhanced/riyadh-residential-parking-shades.jpg',
    imageAlt: 'مظلات مواقف سيارات متعددة بنظام الشد الإنشائي الهرمي لمجمع سكني',
    imageCropFocus: 'center',
    details: {
      scope: 'مواقف المجمعات والمباني متعددة الوحدات',
      material: 'أقمشة شد إنشائي رمادية وهياكل حديدية داعمة',
      finish: 'توزيع منتظم للأعمدة يسهل حركة السيارات',
    },
  },
  {
    id: 'car-shade-courtyard-arch',
    category: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    title: 'مظلة فناء قوسية بدرجة بيج رملي',
    description:
      'سقف قوسي مشدود داخل الفناء بدرجة لونية هادئة تندمج مع تشطيب الواجهة، مع تثبيت علوي متين يحمي المساحة من الشمس المباشرة.',
    imageUrl: '/images/enhanced/riyadh-home-car-shade-arch-beige.jpg',
    imageAlt: 'مظلة فناء قوسية بقماش مشدود بلون بيج رملي داخل موقف داخلي',
    imageCropFocus: 'canopy',
    details: {
      scope: 'أفنية ومواقف داخلية',
      material: 'عوارض حديدية مقوسة ونسيج مشدود بلون بيج',
      finish: 'تطابق لوني مع الجدران الخارجية',
    },
  },
  {
    id: 'car-shade-pyramid-beige',
    category: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    title: 'مظلة هرمية عالية الشد',
    description:
      'تغطية هرمية بارتفاع مدروس يحد من احتباس الحرارة أسفل المظلة ويساعد على تصريف مياه الأمطار بكفاءة.',
    imageUrl: '/images/enhanced/riyadh-car-shade-pyramid-tensile.jpg',
    imageAlt: 'مظلة سيارات هرمية بنسيج شد إنشائي بلون بيج دافئ',
    imageCropFocus: 'canopy',
    details: {
      scope: 'مواقف واسعة وساحات خارجية',
      material: 'قماش شد إنشائي هرمي وإطار فولاذي داعم',
      finish: 'شد محكم للأطراف ولون مقاوم للبهتان',
    },
  },
  {
    id: 'car-shade-garage-entry',
    category: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    title: 'مظلة مدخل كراج بتثبيت جانبي',
    description:
      'تغطية مخصصة لمسار مدخل الكراج بهيكل شبكي مثبت على الجدار، تحمي المركبة وتُبقي الممر خالياً من العوائق الأرضية.',
    imageUrl: '/images/enhanced/riyadh-garage-car-shade-entry.jpg',
    imageAlt: 'مظلة مدخل كراج بقماش بيج وهيكل جانبي مثبت على الجدار',
    imageCropFocus: 'canopy',
    details: {
      scope: 'مداخل الكراجات والممرات الجانبية للمركبات',
      material: 'هيكل جانبي حديدي وتغطية شد هرمي',
      finish: 'تثبيت جداري منظم بلون متوافق مع الواجهة',
    },
  },

  // 2. Outdoor Shades (4)
  {
    id: 'outdoor-shade-gold-canopy',
    category: 'outdoor-shades',
    categoryLabel: 'المظلات الخارجية',
    serviceId: 'outdoor-shades',
    title: 'مظلة واجهة معدنية بإضاءة خطية',
    description:
      'مظلة خارجية واسعة بهيكل معدني مطلي باللون الذهبي وسقف مزود بوحدات إضاءة خطية مدمجة، مناسبة للواجهات والساحات المفتوحة.',
    imageUrl: '/images/enhanced/riyadh-outdoor-gold-canopy-shade.jpg',
    imageAlt: 'مظلة واجهة خارجية بهيكل معدني ذهبي وإضاءة خطية مدمجة',
    imageCropFocus: 'canopy',
    details: {
      scope: 'الواجهات التجارية والساحات المفتوحة',
      material: 'أعمدة وعوارض معدنية وسقف مجهز بإنارة خطية',
      finish: 'طلاء ذهبي هادئ وتشطيب دقيق للوصلات',
    },
  },
  {
    id: 'outdoor-shade-retractable',
    category: 'outdoor-shades',
    categoryLabel: 'المظلات الخارجية',
    serviceId: 'outdoor-shades',
    title: 'مظلة متحركة قابلة للسحب للجلسات',
    description:
      'نظام تظليل يعمل على مجارٍ معدنية يسمح بفتح الغطاء وإغلاقه حسب وقت اليوم، لتوفير ظل مرن فوق الجلسات المفتوحة.',
    imageUrl: '/images/enhanced/riyadh-retractable-outdoor-shade.jpg',
    imageAlt: 'مظلة خارجية قابلة للسحب فوق جلسة مفتوحة بهيكل معدني داكن',
    imageCropFocus: 'canopy',
    details: {
      scope: 'الجلسات المفتوحة والحدائق والواجهات',
      material: 'قماش طيّ خارجي ومجرى حركة معدني',
      finish: 'هيكل داكن مع غطاء رملي هادئ',
    },
  },
  {
    id: 'outdoor-shade-entry-passage',
    category: 'outdoor-shades',
    categoryLabel: 'المظلات الخارجية',
    serviceId: 'outdoor-shades',
    title: 'مظلة ممر ومدخل بقماش مشدود',
    description:
      'تغطية علوية لمسار الدخول دون أعمدة معيقة للحركة، نُفذت بدرجة لونية مطابقة لجدران المبنى لانسجام بصري هادئ.',
    imageUrl: '/images/enhanced/riyadh-home-entrance-tensile-shade.jpg',
    imageAlt: 'مظلة ممر ومدخل خارجي بقماش مشدود بلون بيج متناسق مع الجدار',
    imageCropFocus: 'canopy',
    details: {
      scope: 'الممرات والمداخل الخارجية',
      material: 'قماش شد إنشائي بتثبيت علوي',
      finish: 'درجة لونية متناسقة مع دهان المبنى',
    },
  },
  {
    id: 'outdoor-shade-laser-corridor',
    category: 'outdoor-shades',
    categoryLabel: 'المظلات الخارجية',
    serviceId: 'outdoor-shades',
    title: 'تغطية ممر جانبي بألواح قص ليزر',
    description:
      'سقف معدني مفرغ بنقوش هندسية منتظمة يمتد بين الجدار والسور، يوزع الظل بشكل متوازن ويسمح بمرور الهواء الطبيعي.',
    imageUrl: '/images/enhanced/riyadh-laser-cut-corridor-shade.jpg',
    imageAlt: 'تغطية ممر جانبي بألواح حديد مقصوصة بالليزر بنقش هندسي داكن',
    imageCropFocus: 'canopy',
    details: {
      scope: 'الممرات الجانبية والمساحات البينية',
      material: 'ألواح حديد مقصوصة بالليزر CNC',
      finish: 'طلاء أسود مطفي مقاوم للعوامل الجوية',
    },
  },

  // 3. Privacy Screens / Fences (4)
  {
    id: 'screen-black-louvers',
    category: 'fences',
    categoryLabel: 'أعمال السواتر',
    serviceId: 'fences',
    title: 'ساتر شرائح حديد أفقية أسود مطفي',
    description:
      'شرائح معدنية مائلة بزاوية تحجب الرؤية الخارجية وتحافظ على حركة الهواء، بتثبيت مستقيم يوازي امتداد السور.',
    imageUrl: '/images/enhanced/riyadh-black-louver-privacy-screen.jpg',
    imageAlt: 'ساتر شرائح حديد أفقية بلون أسود مطفي مثبت أعلى السور',
    imageCropFocus: 'canopy',
    details: {
      scope: 'الأسوار والأسطح والفواصل الجانبية',
      material: 'شرائح حديد أفقية بإطار تثبيت داعم',
      finish: 'دهان أسود مطفي متجانس',
    },
  },
  {
    id: 'screen-warm-slats',
    category: 'fences',
    categoryLabel: 'أعمال السواتر',
    serviceId: 'fences',
    title: 'ساتر شرائح معدنية بدرجة خشبية',
    description:
      'شرائح أفقية مرتبة أعلى زاوية السور بتشطيب خشبي هادئ يكسر حدة الجدران البيضاء ويحقق خصوصية دائمة.',
    imageUrl: '/images/enhanced/riyadh-wood-tone-home-screen.jpg',
    imageAlt: 'ساتر شرائح معدنية بلون خشبي هادئ أعلى سور أبيض',
    imageCropFocus: 'upper',
    details: {
      scope: 'الأسوار والأسطح العلوية',
      material: 'شرائح معدنية بلمسة خشبية وتثبيت مخفي',
      finish: 'طلاء خارجي ثابت اللون مقاوم للشمس',
    },
  },
  {
    id: 'screen-cnc-laser',
    category: 'fences',
    categoryLabel: 'أعمال السواتر',
    serviceId: 'fences',
    title: 'ساتر قص ليزر بنقش هندسي داكن',
    description:
      'ألواح فولاذية مقصوصة بالليزر بنمط هندسي متماثل، تجمع بين رفع مستوى الخصوصية وإبراز الطابع المعماري للسور.',
    imageUrl: '/images/enhanced/riyadh-cnc-laser-privacy-screen.jpg',
    imageAlt: 'ساتر قص ليزر بنقش هندسي بلون أسود داكن أعلى السور',
    imageCropFocus: 'canopy',
    details: {
      scope: 'واجهات الأسوار والفواصل الخارجية',
      material: 'ألواح حديد مقصوصة بالليزر CNC',
      finish: 'طلاء أسود مقاوم للصدأ والتآكل',
    },
  },
  {
    id: 'screen-woven-beige',
    category: 'fences',
    categoryLabel: 'أعمال السواتر',
    serviceId: 'fences',
    title: 'ساتر حديد مجدول بدرجة بيج',
    description:
      'شرائح معدنية متداخلة بتثبيت قوي تقلل ضغط الرياح وتمنح حجباً متوازناً للرؤية مع لون منسجم مع واجهة السور.',
    imageUrl: '/images/enhanced/riyadh-woven-steel-home-screen.jpg',
    imageAlt: 'ساتر شرائح حديد مجدولة بلون بيج دافئ أعلى السور',
    imageCropFocus: 'upper',
    details: {
      scope: 'الأسوار الخارجية والاستراحات',
      material: 'شرائح حديد مجدولة بهيكل تثبيت متين',
      finish: 'دهان بيج متوافق مع لون السور',
    },
  },

  // 4. Pergolas & Outdoor Seating (6)
  {
    id: 'pergola-glass-pavilion',
    category: 'pergolas',
    categoryLabel: 'البرجولات والجلسات',
    serviceId: 'pergolas',
    title: 'مجلس خارجي زجاجي بإضاءة محيطية',
    description:
      'بناء مجلس خارجي بواجهات زجاجية سحاب وشرائح جانبية عمودية مع توزيع إضاءة أرضية وجدارية دافئة وسط الحديقة.',
    imageUrl: '/images/enhanced/riyadh-illuminated-glass-pavilion.jpg',
    imageAlt: 'مجلس خارجي زجاجي بإطارات داكنة وإضاءة محيطية دافئة وسط الحديقة',
    imageCropFocus: 'center',
    details: {
      scope: 'مجالس الحدائق والأحواش',
      material: 'هيكل معدني، واجهات زجاج سحاب، شرائح تظليل',
      finish: 'دهان برونزي داكن وتجهيز إنارة مخفية',
    },
  },
  {
    id: 'pergola-glass-majlis-night',
    category: 'pergolas',
    categoryLabel: 'البرجولات والجلسات',
    serviceId: 'pergolas',
    title: 'جلسة زجاجية بإطارات ألمنيوم سوداء',
    description:
      'مجلس زجاجي بقطاعات ألمنيوم سوداء مطفية يتيح إطلالة مفتوحة على الفناء مع عزل مناسب للاستخدام طوال العام.',
    imageUrl: '/images/enhanced/riyadh-glass-majlis-outdoor-seating.jpg',
    imageAlt: 'جلسة خارجية ومجلس زجاجي بإطار ألمنيوم أسود مطفي وإضاءة مسائية',
    imageCropFocus: 'center',
    details: {
      scope: 'المجالس الخارجية والأفنية',
      material: 'قطاعات ألمنيوم وزجاج مزدوج سحاب',
      finish: 'أسود مطفي مع إنارة جدارية دافئة',
    },
  },
  {
    id: 'pergola-poolside-laser',
    category: 'pergolas',
    categoryLabel: 'البرجولات والجلسات',
    serviceId: 'pergolas',
    title: 'برجولة مسبح وحديقة بسقف قص ليزر',
    description:
      'هيكل معدني بغطاء علوي مقصوص بالليزر يرسم ظلالاً هندسية متزنة فوق منطقة الجلوس المجاورة للحديقة والمسبح.',
    imageUrl: '/images/enhanced/riyadh-poolside-laser-pergola.jpg',
    imageAlt: 'برجولة جلسة خارجية بسقف قص ليزر هندسي بجوار الحديقة والمسبح',
    imageCropFocus: 'canopy',
    details: {
      scope: 'جلسات الحدائق ومحيط المسابح',
      material: 'هيكل حديدي وسقف قص ليزر هندسي',
      finish: 'دهان أسود مطفي مقاوم للرطوبة',
    },
  },
  {
    id: 'pergola-lawn-steel',
    category: 'pergolas',
    categoryLabel: 'البرجولات والجلسات',
    serviceId: 'pergolas',
    title: 'برجولة معدنية بخطوط مستقيمة',
    description:
      'تصميم معماري هادئ يعتمد على تيوبات وشرائح عمودية متناسقة، يحدد مساحة الجلوس وسط المسطح الأخضر بوضوح وأناقة.',
    imageUrl: '/images/enhanced/riyadh-modern-garden-steel-pergola.jpg',
    imageAlt: 'برجولة حديقة بهيكل معدني رمادي داكن وسط مسطح أخضر',
    imageCropFocus: 'center',
    details: {
      scope: 'الحدائق والاستراحات المفتوحة',
      material: 'تيوبات وشرائح معدنية بسماكات مناسبة',
      finish: 'طلاء رمادي داكن بتشطيب نظيف',
    },
  },
  {
    id: 'pergola-courtyard-slats',
    category: 'pergolas',
    categoryLabel: 'البرجولات والجلسات',
    serviceId: 'pergolas',
    title: 'برجولة فناء بأعمدة شرائحية وتكسيات',
    description:
      'جلسة فناء تجمع بين السقف المعدني الداكن والفواصل الشرائحية العمودية مع تنسيق جداري يمنح المكان خصوصية وهدوءاً.',
    imageUrl: '/images/enhanced/riyadh-courtyard-slatted-pergola.jpg',
    imageAlt: 'برجولة فناء بشرائح معدنية داكنة وتكسيات جدارية متناسقة',
    imageCropFocus: 'center',
    details: {
      scope: 'الأحواش وممرات الجلسات',
      material: 'هيكل حديدي وشرائح ديكور عمودية',
      finish: 'طلاء أسود مطفي منسجم مع الأرضيات',
    },
  },
  {
    id: 'pergola-corner-seating',
    category: 'pergolas',
    categoryLabel: 'البرجولات والجلسات',
    serviceId: 'pergolas',
    title: 'جلسة زاوية مفتوحة بسقف شرائح',
    description:
      'استثمار زاوية الحديقة بجلسة مرتفعة وسقف برجولة معدني وتكسيات جانبية مجهزة بوحدات إضاءة مسائية هادئة.',
    imageUrl: '/images/enhanced/riyadh-corner-outdoor-seating-pergola.jpg',
    imageAlt: 'جلسة خارجية مفتوحة في زاوية الحديقة بسقف برجولة وإضاءات جدارية',
    imageCropFocus: 'center',
    details: {
      scope: 'زوايا الحدائق والجلسات المسائية',
      material: 'هيكل برجولة حديدي وتكسيات جدارية',
      finish: 'تشطيب متكامل وتوزيع إنارة محيطية',
    },
  },

  // 5. Contracting, Construction & Sandwich Panel (4)
  {
    id: 'misc-sandwich-panel-room',
    category: 'misc',
    categoryLabel: 'المقاولات والساندوتش بانل',
    serviceId: 'misc',
    title: 'غرفة خارجية بألواح الساندوتش بانل',
    description:
      'بناء وحدة خارجية مستقلة من ألواح الساندوتش بانل المعزولة حرارياً، مجهزة بأبواب ونوافذ ألمنيوم وإغلاق محكم للفواصل.',
    imageUrl: '/images/enhanced/riyadh-sandwich-panel-room.jpg',
    imageAlt: 'غرفة خارجية مبنية بألواح الساندوتش بانل المعزولة ونوافذ ألمنيوم داكنة',
    imageCropFocus: 'center',
    details: {
      scope: 'الغرف والملحقات الإنشائية للأسطح والأحواش',
      material: 'ألواح ساندوتش بانل معزولة، نوافذ وأبواب ألمنيوم',
      finish: 'عزل وإغلاق محكم للفواصل ومظهر خارجي منتظم',
    },
  },
  {
    id: 'misc-sandwich-annex',
    category: 'misc',
    categoryLabel: 'المقاولات والساندوتش بانل',
    serviceId: 'misc',
    title: 'ملحق ساندوتش بانل بسقف مائل',
    description:
      'تنفيذ ملحق خارجي عملي بتوزيع متناظر للنوافذ والباب الرئيسي مع ميلان مدروس للسقف لتصريف مياه الأمطار.',
    imageUrl: '/images/enhanced/riyadh-sandwich-panel-annex.jpg',
    imageAlt: 'ملحق خارجي بألواح الساندوتش بانل بباب أوسط ونافذتين ألمنيوم',
    imageCropFocus: 'center',
    details: {
      scope: 'الملحقات الجاهزة ومرافق التخزين والخدمة',
      material: 'ألواح ساندوتش بانل معزولة وهيكل داعم',
      finish: 'إطارات بيضاء وتشطيب خارجي متناسق',
    },
  },
  {
    id: 'misc-door-polycarbonate',
    category: 'misc',
    categoryLabel: 'المقاولات والساندوتش بانل',
    serviceId: 'misc',
    title: 'مظلة مدخل بولي كربونيت مقوسة',
    description:
      'تغطية مخصصة لحماية المداخل والأبواب من الشمس والأمطار بألواح بولي كربونيت عالية التحمل وهيكل حديدي مقوس.',
    imageUrl: '/images/enhanced/riyadh-polycarbonate-door-canopy.jpg',
    imageAlt: 'مظلة باب ومدخل من ألواح البولي كربونيت المقوس بهيكل حديدي أسود',
    imageCropFocus: 'canopy',
    details: {
      scope: 'أبواب المداخل والنوافذ الخارجية',
      material: 'ألواح بولي كربونيت وهيكل حديدي مقوس',
      finish: 'طلاء أسود مطفي وتثبيت جداري محكم',
    },
  },
  {
    id: 'misc-woven-fabric-roof',
    category: 'misc',
    categoryLabel: 'المقاولات والساندوتش بانل',
    serviceId: 'misc',
    title: 'تغطية فناء بشرائح قماش متداخلة',
    description:
      'سقف قماشي متقاطع فوق هيكل حديدي لتلطيف أشعة الشمس داخل الأحواش والممرات المفتوحة مع الإبقاء على التهوية المستمرة.',
    imageUrl: '/images/enhanced/riyadh-woven-fabric-courtyard-shade.jpg',
    imageAlt: 'تغطية فناء بشرائح قماش متداخلة فوق هيكل حديدي',
    imageCropFocus: 'upper',
    details: {
      scope: 'تغطية الأفنية والممرات الداخلية المفتوحة',
      material: 'هيكل حديدي وشرائح قماش خارجي متداخلة',
      finish: 'توزيع منتظم يحقق ظلاً هادئاً وتهوية طبيعية',
    },
  },
];

export const COMPANY_OVERVIEW = {
  eyebrow: 'من نحن',
  heading: 'وارف للمظلات والسواتر والمقاولات',
  summary:
    'نعمل في تنفيذ مشاريع المظلات والسواتر وأعمال المقاولات والإنشاءات، ونحرص على تقديم أعمال منظمة تجمع بين جودة التنفيذ والاهتمام بالتفاصيل، بدءًا من فهم متطلبات المشروع وحتى اكتمال العمل.',
};

export const COMPANY_FEATURES: CompanyFeature[] = [
  {
    id: 'materials',
    number: '01',
    icon: 'shield',
    title: 'خامات مطابقة لطبيعة المشروع',
    description:
      'اعتماد قطاعات حديدية وألواح معزولة وأقمشة شد إنشائي ودهانات مهيأة للاستخدام الخارجي وتحمل الظروف المناخية.',
  },
  {
    id: 'precision',
    number: '02',
    icon: 'ruler',
    title: 'دقة التنفيذ والاهتمام بالتفاصيل',
    description:
      'ضبط المقاسات والاستقامة وجودة اللحام ونقاط التثبيت بما يتوافق مع المواصفات الفنية وطبيعة كل موقع.',
  },
  {
    id: 'speed',
    number: '03',
    icon: 'clock',
    title: 'تنظيم مراحل العمل والالتزام بالجدول',
    description:
      'إدارة خطوات التوريد والتصنيع والتركيب الميداني بصورة مرتبة لإنجاز المشروع وفق المدة المتفق عليها.',
  },
  {
    id: 'pricing',
    number: '04',
    icon: 'file-check',
    title: 'وضوح المواصفات وعروض الأسعار',
    description:
      'بيان نوع الخامات والسماكات ونطاق التنفيذ والتكلفة الإجمالية بشفافية كاملة قبل بدء العمل.',
  },
  {
    id: 'follow-up',
    number: '05',
    icon: 'headphones',
    title: 'المتابعة والتواصل المباشر',
    description:
      'تواصل مستمر مع العميل أثناء مراحل المشروع وبعد التسليم للتحقق من اكتمال التفاصيل ومعالجة أي ملاحظات.',
  },
];

/**
 * تبقى الأرقام مخفية (confirmed: false) إلى حين تزويدنا بالأرقام الرسمية المؤكدة من صاحب الشركة.
 */
export const COMPANY_STATS: CompanyStatItem[] = [
  { id: 'projects-completed', label: 'مشروعاً منفذاً', value: '', confirmed: false },
  { id: 'years-experience', label: 'سنوات الخبرة', value: '', confirmed: false },
  { id: 'clients-served', label: 'عميلاً تم خدمتهم', value: '', confirmed: false },
];

export const PROJECT_GUIDE_CARDS: GuideCard[] = [
  {
    id: 'available-materials',
    order: '01',
    title: 'نطاقات التنفيذ والخامات',
    summary: 'نحدد النظام الإنشائي والخامات المناسبة بحسب نوع المشروع ومتطلبات الاستخدام:',
    points: [
      'مظلات السيارات والمظلات الخارجية بأقمشة الشد الإنشائي والهياكل الحديدية والأنظمة القابلة للسحب.',
      'سواتر الأسوار بشرائح الحديد الأفقية والمجدولة وألواح قص الليزر CNC.',
      'البرجولات والمجالس الزجاجية والجلسات الخارجية بقطاعات الحديد والألمنيوم والزجاج.',
      'الهناجر والمنشآت، وإنشاء وتجهيز محطات الوقود، وغرف الساندوتش بانل، وأعمال المقاولات والإنشاءات.',
    ],
  },
  {
    id: 'execution-steps',
    order: '02',
    title: 'مراحل تنفيذ المشروع',
    summary: 'خطوات واضحة تبدأ بدراسة الموقع وتنتهي بالتسليم النهائي:',
    points: [
      'استلام متطلبات المشروع ومراجعة المخططات أو صور الموقع وتحديد المقاسات.',
      'تقديم مقترح التنفيذ والخامات المناسبة وإصدار عرض سعر مفصل.',
      'تجهيز الهياكل والألواح والدهانات وفق المواصفات المعتمدة.',
      'التنفيذ والتركيب الميداني ومراجعة التفاصيل قبل تسليم الموقع.',
    ],
  },
  {
    id: 'request-quote-guide',
    order: '03',
    title: 'تجهيز طلب عرض السعر',
    summary: 'للحصول على تسعير دقيق وسريع، يُفضّل تزويدنا بالبيانات التالية:',
    points: [
      'تحديد نوع المشروع (مظلات، سواتر، برجولات، هناجر، محطات وقود، ساندوتش بانل، أو مقاولات).',
      'ذكر المساحة أو الأبعاد التقريبية للموقع إن توفرت.',
      'إرفاق صور للموقع أو المخطط عبر واتساب لتقييم متطلبات التثبيت.',
      `تعبئة نموذج الطلب في الموقع أو التواصل المباشر على ${CONTACT_INFO.phoneDisplay}.`,
    ],
  },
];

/**
 * قائمة الأسئلة الشائعة القابلة للتعديل بسهولة من هذا الملف.
 * جميع الإجابات متزنة وخالية من أي وعود أو أرقام أو تفاصيل غير مؤكدة.
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-types',
    question: 'ما المجالات والخدمات التي تنفذها شركة وارف؟',
    answer:
      'ننفذ أعمال المظلات بمختلف أنواعها، وأعمال السواتر، والبرجولات والجلسات الخارجية والمجالس الزجاجية، إضافةً إلى الهناجر والمنشآت المعدنية، وإنشاء وتجهيز محطات الوقود، وغرف الساندوتش بانل، وأعمال المقاولات والإنشاءات.',
  },
  {
    id: 'faq-pricing',
    question: 'كيف يتم احتساب تكلفة تنفيذ المشروع؟',
    answer:
      'تُحدد التكلفة بناءً على المساحة الفعلية ونطاق الأعمال، والنظام الإنشائي المطلوب، وسماكات الحديد ونوع التغطية أو الألواح المعزولة، إلى جانب متطلبات التجهيز والتثبيت في الموقع.',
  },
  {
    id: 'faq-inspection',
    question: 'هل تتوفر معاينة ميدانية ورفع مقاسات قبل التنفيذ؟',
    answer:
      `نعم، يمكن تنسيق معاينة الموقع ومراجعة المقاسات والمتطلبات الفنية قبل بدء التنفيذ من خلال التواصل المباشر عبر الاتصال أو واتساب على الرقم ${CONTACT_INFO.phoneDisplay}.`,
  },
  {
    id: 'faq-customization',
    question: 'هل تُنفَّذ الأعمال بمقاسات وتصاميم مخصصة لكل موقع؟',
    answer:
      'نعم، يتم تفصيل جميع الأعمال سواء كانت مظلات أو سواتر أو برجولات أو هناجر ومرافق إنشائية وفق أبعاد الموقع ومتطلبات المشروع ودرجات الألوان والتشطيبات المطلوبة.',
  },
  {
    id: 'faq-quote',
    question: 'ما أسرع طريقة لطلب عرض سعر؟',
    answer:
      `يمكنك تعبئة نموذج طلب عرض السعر في قسم التواصل لإعداد ملخص واضح وإرساله مباشرة عبر واتساب، أو الاتصال المباشر على الرقم ${CONTACT_INFO.phoneDisplay} مع توضيح نوع العمل والأبعاد التقريبية.`,
  },
  {
    id: 'faq-maintenance',
    question: 'هل تتوفر متابعة بعد تسليم المشروع؟',
    answer:
      `نحرص على التواصل مع العميل بعد اكتمال التنفيذ، ويمكن التواصل معنا على الرقم ${CONTACT_INFO.phoneDisplay} لأي استفسارات تتعلق بالمتابعة أو الصيانة بحسب طبيعة المشروع.`,
  },
];
