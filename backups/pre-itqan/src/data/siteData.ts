export type ServiceId = 'car-shades' | 'pergolas' | 'fences' | 'seating';
export type ProjectCategory = 'all' | 'shades' | 'pergolas' | 'commercial';

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export interface HeroPillar {
  label: string;
  sublabel: string;
  targetHref: string;
}

export interface ServiceItem {
  id: ServiceId;
  order: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  specs: string[];
  executionNote: string;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  serviceId: ServiceId;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
  details: {
    area: string;
    material: string;
    coating: string;
    duration: string;
  };
}

export interface CompanyStandard {
  number: string;
  title: string;
  description: string;
}

/**
 * خريطة صور الموقع المركزية.
 * عند إضافة صور أعمال العميل الحقيقية لاحقاً في مجلد public/images/
 * يمكن استبدال المسار هنا مباشرة (مثال: '/images/hero.jpg').
 */
export const SITE_IMAGES = {
  hero: '/src/assets/images/hero_luxury_car_shade_1796617020308.jpg',
  carShades: '/src/assets/images/service_cantilever_shades_1796617020658.jpg',
  pergolas: '/src/assets/images/service_luxury_pergola_1796617022176.jpg',
  fences: '/src/assets/images/service_laser_screens_1796617022825.jpg',
  seating: '/src/assets/images/service_outdoor_majlis_1796617023404.jpg',
  commercialShades: '/src/assets/images/project_commercial_tensile_1796617025162.jpg',
} as const;

export const HERO_IMAGE = {
  url: SITE_IMAGES.hero,
  alt: 'مظلة سيارات معمارية بهيكل حديدي أسود مطفي ونسيج مشدود في فناء فيلا حديثة',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', href: '#hero', label: 'الرئيسية' },
  { id: 'services', href: '#services', label: 'خدماتنا' },
  { id: 'projects', href: '#projects', label: 'معرض الأعمال' },
  { id: 'why-us', href: '#why-us', label: 'عن الشركة' },
  { id: 'contact', href: '#contact', label: 'تواصل معنا' },
];

export const HERO_PILLARS: HeroPillar[] = [
  {
    label: 'مظلات السيارات',
    sublabel: 'تصاميم كابولي وشد إنشائي للفلل والمشاريع',
    targetHref: '#services',
  },
  {
    label: 'السواتر المعمارية',
    sublabel: 'سواتر قص ليزر وشرائح حديد متناسقة مع السور',
    targetHref: '#services',
  },
  {
    label: 'البرجولات والجلسات',
    sublabel: 'برجولات حدائق وأسطح وجلسات خارجية متكاملة',
    targetHref: '#services',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'car-shades',
    order: '٠١',
    title: 'مظلات السيارات',
    subtitle: 'أنظمة الكابولي والشد الإنشائي',
    description:
      'تصميم وتنفيذ مظلات السيارات للفلل والمجمعات بهياكل حديدية قوية وأقمشة معمارية توفر الظل وتنسجم مع واجهة المبنى دون أعمدة أمامية تعيق الحركة.',
    imageUrl: SITE_IMAGES.carShades,
    imageAlt: 'مظلة سيارات كابولي حديثة بهيكل حديدي داكن ونسيج مشدود',
    specs: [
      'أقمشة PVC وPVDF مقاومة للحرارة والأشعة الشمسية',
      'هياكل حديدية بسماكات مناسبة لثبات أعلى أمام الرياح',
      'دهانات فرن حرارية مقاومة للعوامل الجوية والصدأ',
    ],
    executionNote: 'تُفصّل الأبعاد والألوان وفق مساحة الموقف وواجهة المبنى.',
  },
  {
    id: 'fences',
    order: '٠٢',
    title: 'السواتر المعمارية',
    subtitle: 'سواتر قص ليزر وشرائح حديد',
    description:
      'سواتر خصوصية للأسوار والواجهات بنقوش ليزر حديثة أو شرائح معدنية مرتبة تجمع بين حجب الرؤية وتمرير الهواء وتكامل الشكل الخارجي.',
    imageUrl: SITE_IMAGES.fences,
    imageAlt: 'سواتر قص ليزر معمارية بلون برونزي داكن أعلى سور حجري حديث',
    specs: [
      'ألواح حديد مقصوصة بالليزر CNC بنقوش هندسية متنوعة',
      'خيارات شرائح معدنية مائلة لحجب الرؤية مع تهوية طبيعية',
      'تثبيت متقن على الأسوار يحافظ على نظافة الواجهة',
    ],
    executionNote: 'تُختار سماكة الألواح ودرجة الطلاء بما يتوافق مع لون السور.',
  },
  {
    id: 'pergolas',
    order: '٠٣',
    title: 'البرجولات',
    subtitle: 'ألمنيوم وحديد وخشب معالج',
    description:
      'برجولات للحدائق والأسطح والتراسات بتفاصيل هندسية نظيفة مع إمكانية تأسيس الإضاءة الخطية المخفية وتصريف مياه الأمطار.',
    imageUrl: SITE_IMAGES.pergolas,
    imageAlt: 'برجولة ألمنيوم وخشب معالج بإضاءة مخفية في تراس فيلا حديثة',
    specs: [
      'هياكل ألمنيوم أو حديد مع شرائح خشب WPC معالج',
      'تمديدات مخفية للإضاءة الخطية وتصريف المياه',
      'خيارات سقف ثابت أو شرائح قابلة للتوجيه حسب الحاجة',
    ],
    executionNote: 'تصميم يراعي اتجاه الشمس واستغلال مساحة الحديقة أو السطح.',
  },
  {
    id: 'seating',
    order: '٠٤',
    title: 'الجلسات الخارجية',
    subtitle: 'مجالس حدائق وتراسات متكاملة',
    description:
      'تنفيذ الجلسات الخارجية والمجالس الزجاجية بتكسيات خشبية وواجهات ألمنيوم سحاب تمنح المساحة الخارجية راحة واستخداماً عملياً طوال العام.',
    imageUrl: SITE_IMAGES.seating,
    imageAlt: 'مجلس خارجي وجلسة حديقة حديثة بواجهات زجاجية وإضاءة دافئة',
    specs: [
      'واجهات زجاجية وأنظمة ألمنيوم سحاب بعزل حراري مناسب',
      'تكسيات أسقف خشبية وتجهيزات إضاءة خارجية متناسقة',
      'تخطيط عملي ينسجم مع الممرات والحديقة المحيطة',
    ],
    executionNote: 'تنفيذ مخصص بالكامل بحسب مساحة الموقع ومخطط الجلسة.',
  },
];

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'shades', label: 'مظلات سيارات' },
  { id: 'pergolas', label: 'برجولات وجلسات' },
  { id: 'commercial', label: 'مشاريع تجارية' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'villa-cantilever-shade',
    category: 'shades',
    categoryLabel: 'مظلات سيارات',
    serviceId: 'car-shades',
    featured: true,
    title: 'مظلة فيلا كابولي حديثة',
    description: 'مظلة سيارات بهيكل حديدي أسود مطفي وإضاءة خطية مدمجة في فناء سكني.',
    imageUrl: SITE_IMAGES.hero,
    imageAlt: 'مظلة فيلا كابولي حديثة بهيكل حديدي أسود مطفي وإضاءة خطية',
    details: {
      area: 'تصميم لمواقف متعددة',
      material: 'هيكل فولاذي كابولي + نسيج PVDF مشدود',
      coating: 'دهان فرن حراري أسود مطفي',
      duration: 'وفق جدول التنفيذ المتفق عليه',
    },
  },
  {
    id: 'terrace-pergola',
    category: 'pergolas',
    categoryLabel: 'برجولات وجلسات',
    serviceId: 'pergolas',
    featured: true,
    title: 'برجولة تراس بإضاءة مخفية',
    description: 'برجولة حديثة لتراس خارجي تجمع بين الألمنيوم الداكن وشرائح الخشب المعالج.',
    imageUrl: SITE_IMAGES.pergolas,
    imageAlt: 'برجولة تراس حديثة بإضاءة خطية مخفية',
    details: {
      area: 'حسب مساحة السطح أو الحديقة',
      material: 'ألمنيوم معماري + شرائح خشب معالج',
      coating: 'طلاء بودرة إلكتروستاتيك مقاوم للعوامل الجوية',
      duration: 'وفق جدول التنفيذ المتفق عليه',
    },
  },
  {
    id: 'commercial-parking-shades',
    category: 'commercial',
    categoryLabel: 'مشاريع تجارية',
    serviceId: 'car-shades',
    title: 'مظلات مواقف مجمع أعمال',
    description: 'تغطية مواقف سيارات بنظام الشد الإنشائي والأقواس الفولاذية للمشاريع التجارية.',
    imageUrl: SITE_IMAGES.commercialShades,
    imageAlt: 'مظلات مواقف مجمع أعمال بنظام الشد الإنشائي',
    details: {
      area: 'مشاريع ومجمعات تجارية متعددة المواقف',
      material: 'نظام شد إنشائي وهياكل فولاذية مقوسة',
      coating: 'جلفنة ودهان صناعي مقاوم للعوامل الجوية',
      duration: 'وفق جدول التنفيذ المتفق عليه',
    },
  },
  {
    id: 'residential-shades',
    category: 'shades',
    categoryLabel: 'مظلات سيارات',
    serviceId: 'car-shades',
    title: 'مظلة مواقف فيلا سكنية',
    description: 'تصميم كابولي بعمود جانبي يتيح حركة سلسة للسيارات مع نسيج عازل للحرارة.',
    imageUrl: SITE_IMAGES.carShades,
    imageAlt: 'مظلة مواقف فيلا سكنية بنظام كابولي',
    details: {
      area: 'تصميم مخصص حسب الواجهة',
      material: 'هيكل فولاذي جانبي + نسيج عازل للحرارة',
      coating: 'دهان حراري رمادي فحمي متوافق مع الواجهة',
      duration: 'وفق جدول التنفيذ المتفق عليه',
    },
  },
  {
    id: 'facade-laser-fences',
    category: 'commercial',
    categoryLabel: 'مشاريع تجارية',
    serviceId: 'fences',
    title: 'سواتر قص ليزر للأسوار والواجهات',
    description: 'ألواح حديد مقصوصة بالليزر بنمط هندسي متوازن لتوفير الخصوصية وتجميل السور.',
    imageUrl: SITE_IMAGES.fences,
    imageAlt: 'سواتر قص ليزر معمارية بلون برونزي على سور حجري',
    details: {
      area: 'حسب أطوال الواجهات والأسوار',
      material: 'ألواح حديد مجلفن مقصوصة بالليزر CNC',
      coating: 'طلاء حراري برونزي داكن مقاوم للصدأ',
      duration: 'وفق جدول التنفيذ المتفق عليه',
    },
  },
  {
    id: 'garden-majlis',
    category: 'pergolas',
    categoryLabel: 'برجولات وجلسات',
    serviceId: 'seating',
    title: 'مجلس خارجي وجلسة حديقة',
    description: 'تنفيذ مجلس خارجي بواجهات زجاجية وسقف خشبي وإضاءة محيطية للحديقة.',
    imageUrl: SITE_IMAGES.seating,
    imageAlt: 'مجلس خارجي وجلسة حديقة بواجهات زجاجية وإضاءة دافئة',
    details: {
      area: 'تصميم مخصص حسب مساحة الحديقة',
      material: 'هيكل معماري + زجاج مزدوج + تكسية خشبية',
      coating: 'طلاء إلكتروستاتيك مقاوم للعوامل الجوية',
      duration: 'وفق جدول التنفيذ المتفق عليه',
    },
  },
];

export const COMPANY_OVERVIEW = {
  eyebrow: 'عن مدار الظل',
  heading: 'تخصص معماري في أعمال الظل والمساحات الخارجية',
  summary:
    'تعمل مدار الظل على تصميم وتنفيذ مظلات السيارات والسواتر والبرجولات والجلسات الخارجية بأسلوب يجمع بين متانة الهيكل ونظافة التشطيب، مع مراعاة تناسق كل مشروع مع واجهة المبنى وطبيعة استخدامه اليومي.',
};

export const COMPANY_STANDARDS: CompanyStandard[] = [
  {
    number: '٠١',
    title: 'تصميم منسجم مع الواجهة',
    description:
      'اختيار خطوط وألوان تتكامل مع الطابع المعماري للمنزل أو المنشأة دون تشويه بصري.',
  },
  {
    number: '٠٢',
    title: 'خامات مهيأة للطقس',
    description:
      'استخدام هياكل معدنية بسماكات مدروسة وأقمشة ودهانات مصممة لتحمل الشمس والرياح.',
  },
  {
    number: '٠٣',
    title: 'دقة المقاسات والتركيب',
    description:
      'الاعتماد على مقاسات ميدانية دقيقة وتثبيت محكم يراعي التفاصيل المخفية ونظافة الموقع.',
  },
  {
    number: '٠٤',
    title: 'وضوح في المواصفات والتنفيذ',
    description:
      'تحديد المواد والسماكات والألوان بوضوح قبل البدء والالتزام بما تم الاتفاق عليه.',
  },
];

export const CONTACT_INFO = {
  phoneDisplay: '779260048',
  phoneHref: 'tel:779260048',
  whatsappHref: 'https://wa.me/779260048',
};
