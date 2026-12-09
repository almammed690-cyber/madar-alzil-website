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
} as const;

export const CONTACT_INFO = {
  phoneDisplay: '+966559688954',
  phoneHref: 'tel:+966559688954',
  whatsappHref: 'https://wa.me/966559688954',
} as const;

export const DEVELOPER_CREDIT = {
  label: 'تصميم وتطوير الموقع:',
  handle: '@alm_92_y',
  instagramUrl: 'https://www.instagram.com/alm_92_y/',
} as const;

export const HERO_IMAGE = {
  url: '/images/enhanced/waref-riyadh-shades-pergolas-hero.jpg',
  alt: 'برجولة ومجلس زجاجي حديث لعمل جلسات خارجية بالرياض بإطارات معدنية داكنة وإضاءة دافئة وسواتر جانبية من تنفيذ وارف للمظلات والسواتر',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', href: '/#hero', label: 'الرئيسية' },
  { id: 'services', href: '/#services', label: 'خدماتنا' },
  { id: 'projects', href: '/#projects', label: 'معرض الأعمال' },
  { id: 'why-us', href: '/#why-us', label: 'مميزاتنا' },
  { id: 'faq', href: '/#faq', label: 'الأسئلة الشائعة' },
  { id: 'contact', href: '/#contact', label: 'تواصل معنا' },
];

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  {
    label: 'مظلات سيارات الرياض والمنازل',
    sublabel: 'تركيب مظلات كابولي وشد إنشائي ومظلات منازل ومداخل',
    targetHref: '#service-car-shades',
  },
  {
    label: 'سواتر الرياض والخصوصية',
    sublabel: 'تركيب سواتر منازل بشرائح حديد وقص ليزر متناسقة مع السور',
    targetHref: '#service-fences',
  },
  {
    label: 'برجولات الرياض وجلسات خارجية',
    sublabel: 'برجولات حدائق ومجالس زجاجية وأعمال ساندوتش بانل متنوعة',
    targetHref: '#service-pergolas',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'car-shades',
    sectionId: 'service-car-shades',
    order: '٠١',
    title: 'مظلات السيارات',
    subtitle: 'مظلات سيارات الرياض ومواقف المنازل والفلل',
    description:
      'نقدم في وارف للمظلات والسواتر خدمات تركيب مظلات سيارات الرياض ومظلات منازل ومواقف متعددة بهياكل حديدية متينة وأقمشة مشدودة تحمي المركبات من حرارة الشمس بتشطيب متناسق مع الواجهة.',
    primaryImage: {
      projectId: 'car-shade-night-cantilever',
      url: '/images/enhanced/riyadh-car-shade-cantilever-night.jpg',
      alt: 'مظلة سيارات كابولي مقوسة مضاءة ليلاً بزخرفة قص ليزر من أعمال تركيب مظلات سيارات الرياض لدى وارف للمظلات والسواتر',
      caption: 'مظلة سيارات كابولي بإضاءة سفلية وزخرفة قص ليزر',
    },
    secondaryImages: [
      {
        projectId: 'car-shade-laser-truss',
        url: '/images/enhanced/riyadh-car-shade-laser-cantilever.jpg',
        alt: 'تركيب مظلة سيارات كابولي بهيكل حديدي داكن وزخرفة هندسية في الرياض من تنفيذ وارف',
        caption: 'مظلة كابولي بعمود جانبي وزخرفة هندسية',
      },
      {
        projectId: 'car-shade-multi-bay',
        url: '/images/enhanced/riyadh-residential-parking-shades.jpg',
        alt: 'مظلات مواقف سيارات متعددة بنظام الشد الإنشائي لمجمع سكني في الرياض من أعمال وارف للمظلات والسواتر',
        caption: 'تغطية مواقف متعددة بنظام الشد الإنشائي',
      },
    ],
    specs: [
      'خيارات كابولي بدون أعمدة أمامية، أو أنظمة هرمية وقوسية لمواقف الفلل والمنازل',
      'أقمشة شد إنشائي مهيأة لتحمل حرارة الصيف وأشعة الشمس المباشرة في الرياض',
      'هياكل حديدية مطلية بدهانات مقاومة للعوامل الجوية وبألوان متناسقة مع واجهة المبنى',
    ],
    materialOptions: [
      {
        title: 'أنظمة الكابولي بدون أعمدة أمامية',
        description: 'تعتمد على أعمدة جانبية لتوفير حركة مريحة لدخول وخروج السيارات في الفلل والمنازل مع إمكانية إضافة زخارف قص ليزر.',
      },
      {
        title: 'مظلات الشد الإنشائي الهرمية والقوسية',
        description: 'أقمشة مشدودة عالية التحمل بتصاميم هرمية أو مقوسة لمظلات المنازل ومواقف المجمعات السكنية والتجارية في الرياض.',
      },
      {
        title: 'الهياكل الحديدية والدهانات الخارجية',
        description: 'تجهيز الهيكل بسماكات مناسبة مع طلاء خارجي بألوان متناسقة مع السور والواجهة.',
      },
    ],
    executionNote: 'تُنفّذ مقاسات مظلات السيارات وتوزيع الأعمدة وفق مخطط الموقف ومدخل المركبات في موقعك بالرياض.',
  },
  {
    id: 'outdoor-shades',
    sectionId: 'service-outdoor-shades',
    order: '٠٢',
    title: 'المظلات الخارجية',
    subtitle: 'مظلات منازل وممرات وواجهات قابلة للسحب بالرياض',
    description:
      'حلول تركيب مظلات خارجية ومظلات منازل في الرياض للواجهات والممرات الجانبية والأحواش والجلسات المفتوحة، وتشمل المظلات الثابتة والقابلة للسحب ومظلات قص الليزر بتصاميم متناسقة.',
    primaryImage: {
      projectId: 'outdoor-shade-gold-canopy',
      url: '/images/enhanced/riyadh-outdoor-gold-canopy-shade.jpg',
      alt: 'مظلة خارجية واسعة بهيكل معدني ذهبي وإضاءة خطية مدمجة من أعمال مظلات الرياض لدى وارف للمظلات والسواتر',
      caption: 'مظلة واجهة خارجية بهيكل معدني ذهبي وإضاءة خطية',
    },
    secondaryImages: [
      {
        projectId: 'outdoor-shade-retractable',
        url: '/images/enhanced/riyadh-retractable-outdoor-shade.jpg',
        alt: 'مظلة خارجية قابلة للسحب لتظليل الجلسات المفتوحة والأحواش بالرياض من تنفيذ وارف',
        caption: 'مظلة خارجية قابلة للسحب للجلسات والواجهات',
      },
      {
        projectId: 'outdoor-shade-laser-corridor',
        url: '/images/enhanced/riyadh-laser-cut-corridor-shade.jpg',
        alt: 'تركيب مظلة ممر جانبي للمنازل بقص ليزر هندسي داكن في الرياض من أعمال وارف للمظلات والسواتر',
        caption: 'مظلة ممر جانبي بنقش ليزر هندسي',
      },
    ],
    specs: [
      'مظلات واجهات وممرات بهياكل معدنية مع إمكانية دمج الإضاءة الخطية',
      'أنظمة مظلات خارجية قابلة للسحب للتحكم المرن بالظل والتهوية فوق الجلسات',
      'تصاميم قص ليزر أو قماش مشدود تتكامل مع تفاصيل الجدران ومداخل المنازل',
    ],
    materialOptions: [
      {
        title: 'مظلات الواجهات والساحات المعدنية',
        description: 'هياكل معدنية واسعة للواجهات والمداخل في الرياض مع إمكانية دمج الإضاءة الخطية وتنسيق لون الهيكل.',
      },
      {
        title: 'المظلات الخارجية القابلة للسحب',
        description: 'أقمشة خارجية مهيأة للفتح والإغلاق عبر مجارٍ معدنية تتيح التحكم بالظل فوق الجلسات الخارجية والممرات.',
      },
      {
        title: 'مظلات قص الليزر ومظلات مداخل المنازل',
        description: 'ألواح حديد مقصوصة بالليزر CNC أو تغطيات قماشية مشدودة لتظليل الممرات الجانبية وأحواش المنازل.',
      },
    ],
    executionNote: 'يُختار نظام التثبيت والتغطية للمظلات الخارجية بما يناسب اتجاه الشمس وطبيعة الاستخدام في موقعك.',
  },
  {
    id: 'fences',
    sectionId: 'service-fences',
    order: '٠٣',
    title: 'السواتر',
    subtitle: 'سواتر الرياض وسواتر منازل بشرائح حديد وقص ليزر',
    description:
      'متخصصون في تركيب سواتر الرياض وسواتر منازل للأسوار والأسطح بشرائح الحديد المجدول والأفقي وألواح قص الليزر، مع تثبيت متين ونظيف يحقق الخصوصية ويراعي استقامة السور وتناسق لونه.',
    primaryImage: {
      projectId: 'screen-black-louvers',
      url: '/images/enhanced/riyadh-black-louver-privacy-screen.jpg',
      alt: 'تركيب ساتر شرائح حديد أفقية أسود مطفي أعلى سور منزل ضمن أعمال سواتر الرياض لدى وارف للمظلات والسواتر',
      caption: 'ساتر شرائح حديد أفقية بلون أسود مطفي',
    },
    secondaryImages: [
      {
        projectId: 'screen-warm-slats',
        url: '/images/enhanced/riyadh-wood-tone-home-screen.jpg',
        alt: 'ساتر منازل شرائح بلون خشبي هادئ مثبت أعلى سور أبيض في الرياض من تنفيذ وارف',
        caption: 'ساتر شرائح بلون خشبي متناسق مع الواجهة',
      },
      {
        projectId: 'screen-cnc-laser',
        url: '/images/enhanced/riyadh-cnc-laser-privacy-screen.jpg',
        alt: 'ساتر حديد مقصوص بالليزر CNC بنقش هندسي داكن لأسوار الفلل بالرياض من أعمال وارف للمظلات والسواتر',
        caption: 'ساتر قص ليزر بنقش هندسي عصري',
      },
    ],
    specs: [
      'شرائح حديد أفقية أو مجدولة تحجب الرؤية وتوفر الخصوصية مع السماح بمرور الهواء',
      'ألواح قص ليزر CNC بنقوش هندسية حديثة ومقاسات مخصصة لأسوار الفلل والمنازل',
      'دهانات مقاومة للشمس والعوامل الجوية بدرجات مطابقة للون السور والواجهة',
    ],
    materialOptions: [
      {
        title: 'سواتر شرائح الحديد الأفقية',
        description: 'شرائح حديد متراصة توفر خصوصية عالية ومظهراً مستقيماً لسواتر المنازل بدرجات الأسود المطفي أو الألوان الخشبية.',
      },
      {
        title: 'سواتر الشرائح المجدولة',
        description: 'تصميم مجدول يوازن بين حجب الرؤية وتمرير الهواء بتثبيت متين أعلى الأسوار والأسطح في الرياض.',
      },
      {
        title: 'سواتر قص الليزر CNC',
        description: 'ألواح حديد مقصوصة بنقوش هندسية حديثة تمنح سور المنزل لمسة معمارية متناسقة مع الواجهة.',
      },
    ],
    executionNote: 'تُضبط ارتفاعات سواتر المنازل وطريقة التثبيت بدقة دون التأثير على تشطيب السور القائم.',
  },
  {
    id: 'pergolas',
    sectionId: 'service-pergolas',
    order: '٠٤',
    title: 'البرجولات والجلسات',
    subtitle: 'برجولات الرياض وجلسات خارجية ومجالس زجاجية',
    description:
      'نصمم وننفذ برجولات الرياض وجلسات خارجية ومجالس زجاجية للحدائق والأحواش والأسطح بتفاصيل معمارية نظيفة تجمع بين متانة الهيكل وتوازن الظل والإضاءة المريحة.',
    primaryImage: {
      projectId: 'pergola-glass-majlis-night',
      url: '/images/enhanced/riyadh-glass-majlis-outdoor-seating.jpg',
      alt: 'جلسة خارجية ومجلس زجاجي بإطار ألمنيوم أسود مطفي وإضاءة دافئة ضمن أعمال برجولات الرياض لدى وارف للمظلات والسواتر',
      caption: 'مجلس خارجي زجاجي بإطار أسود وإضاءة دافئة',
    },
    secondaryImages: [
      {
        projectId: 'pergola-poolside-laser',
        url: '/images/enhanced/riyadh-poolside-laser-pergola.jpg',
        alt: 'برجولة جلسة خارجية بسقف قص ليزر هندسي مطلة على الحديقة والمسبح في الرياض من تنفيذ وارف',
        caption: 'برجولة حديقة بسقف قص ليزر هندسي',
      },
      {
        projectId: 'pergola-lawn-steel',
        url: '/images/enhanced/riyadh-modern-garden-steel-pergola.jpg',
        alt: 'برجولة حديقة حديثة بهيكل معدني رمادي داكن لجلسة خارجية بالرياض من أعمال وارف للمظلات والسواتر',
        caption: 'برجولة معدنية حديثة للحدائق والمساحات المفتوحة',
      },
    ],
    specs: [
      'برجولات حديد وألمنيوم بأسقف شرائح أو قص ليزر هندسي لحدائق وأسطح الرياض',
      'مجالس وجلسات خارجية بواجهات زجاجية سحاب وتجهيزات إضاءة مدمجة',
      'تنسيق متكامل لهيكل البرجولة مع الأرضيات والتكسيات الجانبية للجلسة',
    ],
    materialOptions: [
      {
        title: 'المجالس الخارجية الزجاجية',
        description: 'قطاعات ألمنيوم وحديد بواجهات زجاجية سحاب وإضاءات داخلية ومحيطية دافئة للحدائق والأحواش.',
      },
      {
        title: 'برجولات الأسقف الليزر والشرائح',
        description: 'هياكل حديدية بأسقف قص ليزر هندسي أو شرائح معدنية توفر تظليلاً متوازناً حول الحدائق والمسابح.',
      },
      {
        title: 'الجلسات الخارجية المفتوحة',
        description: 'تصميم جلسات خارجية للزوايا والأفنية مع الأعمدة الشرائحية والتكسيات والإضاءات الجدارية.',
      },
    ],
    executionNote: 'تُصمّم كل برجولة وجلسة خارجية وفق مساحة الحديقة أو الفناء لتوفير استخدام عملي مريح.',
  },
  {
    id: 'misc',
    sectionId: 'service-misc',
    order: '٠٥',
    title: 'أعمال متنوعة',
    subtitle: 'غرف الساندوتش بانل ومظلات الأبواب وتغطية الأحواش بالرياض',
    description:
      'تنفيذ غرف وملحقات الساندوتش بانل المعزولة، ومظلات الأبواب والمداخل البولي كربونيت، والأسقف القماشية المتداخلة لتغطية واستثمار المساحات الجانبية في المنازل والاستراحات بالرياض.',
    primaryImage: {
      projectId: 'misc-door-polycarbonate',
      url: '/images/enhanced/riyadh-polycarbonate-door-canopy.jpg',
      alt: 'مظلة باب ومدخل منزل من البولي كربونيت المقوس بهيكل حديدي أسود في الرياض من أعمال وارف للمظلات والسواتر',
      caption: 'مظلة مدخل بولي كربونيت بهيكل حديدي مقوس',
    },
    secondaryImages: [
      {
        projectId: 'misc-sandwich-panel-room',
        url: '/images/enhanced/riyadh-sandwich-panel-room.jpg',
        alt: 'غرفة وملحق خارجي من ألواح الساندوتش بانل المعزولة بنوافذ ألمنيوم في الرياض من تنفيذ وارف',
        caption: 'غرفة خارجية بألواح الساندوتش بانل المعزولة',
      },
      {
        projectId: 'misc-woven-fabric-roof',
        url: '/images/enhanced/riyadh-woven-fabric-courtyard-shade.jpg',
        alt: 'مظلة فناء منزلي من شرائح القماش المتداخلة لتخفيف الشمس في الرياض من أعمال وارف للمظلات والسواتر',
        caption: 'تغطية فناء بنمط شرائح القماش المتداخلة',
      },
    ],
    specs: [
      'توريد وتركيب غرف وملحقات الساندوتش بانل بنوافذ وأبواب ألمنيوم متناسقة',
      'مظلات أبواب ومداخل منازل من ألواح البولي كربونيت المقاومة للشمس والأمطار',
      'تغطيات قماشية متداخلة للأحواش والممرات بتوزيع ظل متوازن وتهوية مريحة',
    ],
    materialOptions: [
      {
        title: 'غرف وملحقات الساندوتش بانل',
        description: 'ألواح معزولة لتنفيذ الغرف والملحقات الخارجية في الأسطح والأحواش مع أبواب ونوافذ ألمنيوم.',
      },
      {
        title: 'مظلات الأبواب والمداخل (بولي كربونيت)',
        description: 'ألواح بولي كربونيت مقوسة بهياكل حديدية تحمي أبواب المنازل والنوافذ من الشمس والأمطار.',
      },
      {
        title: 'الأسقف القماشية المتداخلة',
        description: 'شرائح قماش خارجي متقاطعة فوق هيكل حديدي لتخفيف أشعة الشمس مع السماح بمرور الهواء.',
      },
    ],
    executionNote: 'حلول عملية تُفصّل حسب متطلبات الموقع للاستفادة القصوى من الأسطح والأحواش والمساحات الجانبية.',
  },
];

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'car-shades', label: 'مظلات السيارات' },
  { id: 'outdoor-shades', label: 'المظلات الخارجية' },
  { id: 'fences', label: 'السواتر' },
  { id: 'pergolas', label: 'البرجولات والجلسات' },
  { id: 'misc', label: 'أعمال متنوعة' },
];

export const PROJECTS: ProjectItem[] = [
  // 1. Car Shades (6)
  {
    id: 'car-shade-night-cantilever',
    category: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    title: 'مظلة سيارات كابولي بإضاءة ليلية',
    description: 'مظلة سيارات مقوسة بعمود جانبي وزخرفة قص ليزر مع إضاءة سفلية تبرز تفاصيل الهيكل ليلاً وتوفر حركة مريحة بدون أعمدة أمامية.',
    imageUrl: '/images/enhanced/riyadh-car-shade-cantilever-night.jpg',
    imageAlt: 'تركيب مظلة سيارات كابولي مقوسة مضاءة ليلاً بزخرفة قص ليزر بالرياض من أعمال وارف للمظلات والسواتر',
    imageCropFocus: 'canopy',
    details: {
      scope: 'مواقف سيارات جانبية بدون أعمدة أمامية',
      material: 'هيكل فولاذي كابولي + قماش مشدود + زخرفة قص ليزر',
      finish: 'دهان مقاوم للعوامل الجوية وتمديد إضاءة خارجية',
    },
  },
  {
    id: 'car-shade-laser-truss',
    category: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    title: 'مظلة سيارات كابولي بزخرفة هندسية',
    description: 'تصميم قوسي حديث لمظلات سيارات المنازل يوفر مساحة حركة مريحة للسيارات مع أذرع جانبية مزخرفة بقص الليزر.',
    imageUrl: '/images/enhanced/riyadh-car-shade-laser-cantilever.jpg',
    imageAlt: 'مظلة سيارات مقوسة بهيكل حديدي داكن وزخرفة هندسية فوق سيارة بيضاء ضمن مظلات سيارات الرياض من وارف',
    imageCropFocus: 'canopy',
    details: {
      scope: 'موقف سيارات سكني للفلل والمنازل',
      material: 'حديد مفرغ بقص الليزر + قماش مشدود عازل للشمس',
      finish: 'طلاء رمادي داكن متناسق مع السور الحجري',
    },
  },
  {
    id: 'car-shade-multi-bay',
    category: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    title: 'مظلات مواقف سيارات لمجمع سكني',
    description: 'تغطية منظمة لصفوف مواقف سيارات متعددة بنظام الشد الإنشائي الهرمي لتوفير ظل شامل للمركبات في المجمعات.',
    imageUrl: '/images/enhanced/riyadh-residential-parking-shades.jpg',
    imageAlt: 'لقطة علوية لتركيب مظلات مواقف سيارات متعددة بنظام الشد الإنشائي الهرمي في الرياض من أعمال وارف للمظلات والسواتر',
    imageCropFocus: 'center',
    details: {
      scope: 'مواقف مجمعات ومبانٍ متعددة السيارات',
      material: 'أقمشة شد إنشائي رمادية وهياكل حديدية داعمة',
      finish: 'توزيع متناظر يسهل دخول وخروج المركبات',
    },
  },
  {
    id: 'car-shade-courtyard-arch',
    category: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    title: 'مظلة فناء قوسية بلون بيج رملي',
    description: 'مظلة سيارات داخل فناء المنزل بتقوس متوازن ولون بيج هادئ منسجم مع ألوان الواجهة الخارجية.',
    imageUrl: '/images/enhanced/riyadh-home-car-shade-arch-beige.jpg',
    imageAlt: 'مظلة سيارات قوسية بلون بيج رملي مشدود داخل فناء منزل ضمن مظلات منازل الرياض من وارف',
    imageCropFocus: 'canopy',
    details: {
      scope: 'فناء منزل وموقف سيارات داخلي',
      material: 'قماش مشدود بلون بيج + عوارض حديدية مقوسة',
      finish: 'طلاء مطابق للون الجدران الخارجية',
    },
  },
  {
    id: 'car-shade-pyramid-beige',
    category: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    title: 'مظلة سيارات هرمية بقماش مشدود',
    description: 'مظلة سيارات هرمية مرتفعة تسمح بتصريف الحرارة والمياه بكفاءة وتغطي مساحة الموقف بالكامل.',
    imageUrl: '/images/enhanced/riyadh-car-shade-pyramid-tensile.jpg',
    imageAlt: 'مظلة سيارات هرمية بقماش شد إنشائي بلون بيج دافئ بالرياض من تنفيذ وارف للمظلات والسواتر',
    imageCropFocus: 'canopy',
    details: {
      scope: 'مواقف منازل وأحواش واسعة',
      material: 'نسيج شد إنشائي هرمي + إطار حديدي متين',
      finish: 'حواف منسقة ولون دافئ مقاوم للبهتان',
    },
  },
  {
    id: 'car-shade-garage-entry',
    category: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    title: 'مظلة مدخل كراج وموقف جانبي',
    description: 'تغطية مخصصة لمسار دخول السيارة أمام الكراج بتثبيت جانبي منظم يترك الممر مفتوحاً ويحمي السيارة.',
    imageUrl: '/images/enhanced/riyadh-garage-car-shade-entry.jpg',
    imageAlt: 'تركيب مظلة مدخل كراج وموقف سيارة منزلي بقماش بيج وهيكل جانبي حديدي في الرياض من وارف',
    imageCropFocus: 'canopy',
    details: {
      scope: 'مداخل الكراج والممرات الضيقة للسيارات',
      material: 'هيكل شبكي جانبي + قماش شد هرمي بيج',
      finish: 'تثبيت جداري محكم متطابق مع لون المبنى',
    },
  },

  // 2. Outdoor Shades (4)
  {
    id: 'outdoor-shade-gold-canopy',
    category: 'outdoor-shades',
    categoryLabel: 'المظلات الخارجية',
    serviceId: 'outdoor-shades',
    title: 'مظلة واجهة خارجية بإضاءة خطية',
    description: 'مظلة خارجية واسعة بهيكل معدني باللون الذهبي وسقف مجهز بوحدات إضاءة خطية مدمجة للواجهات والساحات.',
    imageUrl: '/images/enhanced/riyadh-outdoor-gold-canopy-shade.jpg',
    imageAlt: 'مظلة خارجية تجارية بهيكل معدني ذهبي وإضاءة خطية مدمجة ضمن أعمال مظلات الرياض من وارف للمظلات والسواتر',
    imageCropFocus: 'canopy',
    details: {
      scope: 'واجهات تجارية وساحات خارجية واسعة',
      material: 'أعمدة وعوارض معدنية + سقف مظلة وإضاءة خطية',
      finish: 'طلاء ذهبي هادئ وتشطيب نظيف للوصلات',
    },
  },
  {
    id: 'outdoor-shade-retractable',
    category: 'outdoor-shades',
    categoryLabel: 'المظلات الخارجية',
    serviceId: 'outdoor-shades',
    title: 'مظلة خارجية قابلة للسحب للجلسات',
    description: 'نظام تظليل خارجي قابل للفتح والإغلاق يناسب الجلسات الخارجية المفتوحة والحدائق والواجهات.',
    imageUrl: '/images/enhanced/riyadh-retractable-outdoor-shade.jpg',
    imageAlt: 'تركيب مظلة خارجية قابلة للسحب فوق جلسة مفتوحة في الرياض من تنفيذ وارف للمظلات والسواتر',
    imageCropFocus: 'canopy',
    details: {
      scope: 'جلسات حدائق ومقاهٍ وممرات خارجية',
      material: 'قماش طيّ خارجي مقاوم للشمس ومجرى حركة معدني',
      finish: 'هيكل داكن وقماش بلون رملي هادئ',
    },
  },
  {
    id: 'outdoor-shade-entry-passage',
    category: 'outdoor-shades',
    categoryLabel: 'المظلات الخارجية',
    serviceId: 'outdoor-shades',
    title: 'مظلة ممر ومدخل خارجي مشدود',
    description: 'تظليل متكامل لممر المدخل الخارجي للمنزل بقماش مشدود بلون متناسق تماماً مع جدران الفيلا.',
    imageUrl: '/images/enhanced/riyadh-home-entrance-tensile-shade.jpg',
    imageAlt: 'مظلة ممر ومدخل منزل خارجي بقماش مشدود بلون بيج متناسق مع الواجهة بالرياض من وارف',
    imageCropFocus: 'canopy',
    details: {
      scope: 'مداخل وممرات المنازل والأحواش',
      material: 'قماش مشدود بهيكل علوي بدون أعمدة معيقة',
      finish: 'تطابق لوني مع دهان الواجهة',
    },
  },
  {
    id: 'outdoor-shade-laser-corridor',
    category: 'outdoor-shades',
    categoryLabel: 'المظلات الخارجية',
    serviceId: 'outdoor-shades',
    title: 'مظلة ممر جانبي قص ليزر',
    description: 'ألواح حديد مقصوصة بالليزر بنقوش هندسية تمنح الممر الجانبي للمنزل ظلاً متوازناً وتهوية طبيعية.',
    imageUrl: '/images/enhanced/riyadh-laser-cut-corridor-shade.jpg',
    imageAlt: 'مظلة ممر منزلي خارجي بقص ليزر هندسي داكن بين الجدار والسور في الرياض من وارف للمظلات والسواتر',
    imageCropFocus: 'canopy',
    details: {
      scope: 'الممرات الجانبية وأسقف الأحواش',
      material: 'ألواح حديد مقصوصة بالليزر CNC',
      finish: 'طلاء أسود مطفي مقاوم للعوامل الجوية',
    },
  },

  // 3. Privacy Screens / Fences (4)
  {
    id: 'screen-black-louvers',
    category: 'fences',
    categoryLabel: 'السواتر',
    serviceId: 'fences',
    title: 'ساتر شرائح حديد أفقية أسود مطفي',
    description: 'ساتر شرائح معدنية مائلة يوفر خصوصية عالية لأسوار المنازل مع مظهر حديث ومستقيم.',
    imageUrl: '/images/enhanced/riyadh-black-louver-privacy-screen.jpg',
    imageAlt: 'تركيب ساتر شرائح حديد أفقية بلون أسود مطفي أعلى سور منزل ضمن أعمال سواتر الرياض من وارف',
    imageCropFocus: 'canopy',
    details: {
      scope: 'أسوار الفلل والأسطح والمداخل الجانبية',
      material: 'شرائح حديد أفقية متراصة بإطار داعم',
      finish: 'دهان أسود مطفي متجانس',
    },
  },
  {
    id: 'screen-warm-slats',
    category: 'fences',
    categoryLabel: 'السواتر',
    serviceId: 'fences',
    title: 'ساتر شرائح بلون خشبي هادئ',
    description: 'شرائح أفقية مرتبة أعلى زاوية السور بلون خشبي دافئ يتناغم مع واجهات المنازل البيضاء.',
    imageUrl: '/images/enhanced/riyadh-wood-tone-home-screen.jpg',
    imageAlt: 'ساتر منازل شرائح بلون خشبي هادئ أعلى سور أبيض في الرياض من تنفيذ وارف للمظلات والسواتر',
    imageCropFocus: 'upper',
    details: {
      scope: 'الأسوار والأسطح العلوية للمنازل',
      material: 'شرائح معدنية بلمسة خشبية وتثبيت مخفي',
      finish: 'طلاء بلون خشبي مقاوم للشمس',
    },
  },
  {
    id: 'screen-cnc-laser',
    category: 'fences',
    categoryLabel: 'السواتر',
    serviceId: 'fences',
    title: 'ساتر قص ليزر بنقش هندسي',
    description: 'ألواح حديد مقصوصة بالليزر بتصميم هندسي متكرر يجمع بين الخصوصية واللمسة المعمارية للأسوار.',
    imageUrl: '/images/enhanced/riyadh-cnc-laser-privacy-screen.jpg',
    imageAlt: 'تركيب ساتر قص ليزر هندسي بلون أسود داكن على سور فيلا ضمن سواتر الرياض لدى وارف',
    imageCropFocus: 'canopy',
    details: {
      scope: 'واجهات الأسوار والفواصل الخارجية',
      material: 'ألواح حديد مقصوصة بالليزر CNC',
      finish: 'دهان أسود داكن مقاوم للصدأ',
    },
  },
  {
    id: 'screen-woven-beige',
    category: 'fences',
    categoryLabel: 'السواتر',
    serviceId: 'fences',
    title: 'ساتر شرائح مجدولة بلون بيج',
    description: 'ساتر حديد مجدول يسمح بتمرير الهواء ويحقق حجباً مناسباً للرؤية بلون متناسق مع سور المنزل.',
    imageUrl: '/images/enhanced/riyadh-woven-steel-home-screen.jpg',
    imageAlt: 'ساتر شرائح حديد مجدولة بلون بيج دافئ أعلى سور منزل في الرياض من أعمال وارف للمظلات والسواتر',
    imageCropFocus: 'upper',
    details: {
      scope: 'أسوار المنازل والاستراحات',
      material: 'شرائح حديد مجدول بتثبيت قوي',
      finish: 'طلاء بيج متناسق مع الواجهة',
    },
  },

  // 4. Pergolas & Outdoor Seating (6)
  {
    id: 'pergola-glass-pavilion',
    category: 'pergolas',
    categoryLabel: 'البرجولات والجلسات',
    serviceId: 'pergolas',
    title: 'مجلس خارجي زجاجي بإضاءة محيطية',
    description: 'جلسة ومجلس خارجي بواجهات زجاجية سحاب وشرائح ديكور عمودية وإضاءة أرضية وجدارية دافئة للحدائق.',
    imageUrl: '/images/enhanced/riyadh-illuminated-glass-pavilion.jpg',
    imageAlt: 'مجلس خارجي زجاجي حديث بإطارات داكنة وإضاءة دافئة على عشب أخضر ضمن جلسات خارجية بالرياض من وارف',
    imageCropFocus: 'center',
    details: {
      scope: 'حدائق وأحواش الفلل والمجالس الخارجية',
      material: 'هيكل معدني + واجهات زجاج سحاب + شرائح تظليل',
      finish: 'دهان برونزي داكن وتجهيز إضاءة مخفية',
    },
  },
  {
    id: 'pergola-glass-majlis-night',
    category: 'pergolas',
    categoryLabel: 'البرجولات والجلسات',
    serviceId: 'pergolas',
    title: 'جلسة خارجية زجاجية بإطار أسود',
    description: 'مجلس خارجي حديث بواجهات زجاجية كاملة وإطارات سوداء مطفية توفر إطلالة مفتوحة على الفناء.',
    imageUrl: '/images/enhanced/riyadh-glass-majlis-outdoor-seating.jpg',
    imageAlt: 'جلسة خارجية ومجلس زجاجي بإطار ألمنيوم أسود مطفي وإضاءة ليلية دافئة في الرياض من وارف للمظلات والسواتر',
    imageCropFocus: 'center',
    details: {
      scope: 'مجالس الحدائق والفناء المنزلي',
      material: 'قطاعات ألمنيوم وزجاج مزدوج سحاب',
      finish: 'أسود مطفي وإضاءة جدارية دافئة',
    },
  },
  {
    id: 'pergola-poolside-laser',
    category: 'pergolas',
    categoryLabel: 'البرجولات والجلسات',
    serviceId: 'pergolas',
    title: 'برجولة جلسة حديقة بقص ليزر',
    description: 'برجولة خارجية بسقف قص ليزر هندسي تخلق تداخلاً لطيفاً للضوء والظل فوق جلسة الحديقة والمسبح.',
    imageUrl: '/images/enhanced/riyadh-poolside-laser-pergola.jpg',
    imageAlt: 'برجولة جلسة خارجية بسقف قص ليزر هندسي بجوار الحديقة والمسبح ضمن برجولات الرياض من وارف',
    imageCropFocus: 'canopy',
    details: {
      scope: 'جلسات الحدائق وحول المسابح',
      material: 'هيكل حديدي + سقف قص ليزر هندسي',
      finish: 'طلاء أسود مطفي مقاوم للرطوبة',
    },
  },
  {
    id: 'pergola-lawn-steel',
    category: 'pergolas',
    categoryLabel: 'البرجولات والجلسات',
    serviceId: 'pergolas',
    title: 'برجولة معدنية حديثة للحديقة',
    description: 'برجولة بخطوط مستقيمة وأعمدة شرائحية عمودية تمنح الحديقة جلسة خارجية مظللة ومرتبة.',
    imageUrl: '/images/enhanced/riyadh-modern-garden-steel-pergola.jpg',
    imageAlt: 'برجولة حديقة حديثة بهيكل معدني رمادي داكن وسط مسطح أخضر في الرياض من أعمال وارف للمظلات والسواتر',
    imageCropFocus: 'center',
    details: {
      scope: 'حدائق المنازل والاستراحات',
      material: 'تيوبات وشرائح معدنية بسماكات مناسبة',
      finish: 'دهان رمادي داكن بتشطيب نظيف',
    },
  },
  {
    id: 'pergola-courtyard-slats',
    category: 'pergolas',
    categoryLabel: 'البرجولات والجلسات',
    serviceId: 'pergolas',
    title: 'برجولة فناء بشرائح وتنسيق جداري',
    description: 'برجولة فناء خارجي تجمع بين السقف المعدني الداكن والأعمدة الشرائحية مع تنسيق جداري أخضر.',
    imageUrl: '/images/enhanced/riyadh-courtyard-slatted-pergola.jpg',
    imageAlt: 'برجولة فناء منزلي بشرائح معدنية داكنة وتنسيق عشب جداري وأرضي ضمن برجولات الرياض من وارف',
    imageCropFocus: 'center',
    details: {
      scope: 'أحواش وممرات الجلسات المنزلية',
      material: 'هيكل حديدي وشرائح ديكور عمودية',
      finish: 'طلاء أسود مطفي متناسق مع الأرضيات',
    },
  },
  {
    id: 'pergola-corner-seating',
    category: 'pergolas',
    categoryLabel: 'البرجولات والجلسات',
    serviceId: 'pergolas',
    title: 'جلسة زاوية مفتوحة بسقف برجولة',
    description: 'جلسة خارجية مرفوعة عن مستوى الحديقة بسقف شرائح وإضاءات جدارية وتكسيات متناسقة.',
    imageUrl: '/images/enhanced/riyadh-corner-outdoor-seating-pergola.jpg',
    imageAlt: 'جلسة خارجية مفتوحة في زاوية الحديقة بسقف برجولة وإضاءات جدارية بالرياض من تنفيذ وارف للمظلات والسواتر',
    imageCropFocus: 'center',
    details: {
      scope: 'زوايا الحدائق والجلسات المسائية',
      material: 'هيكل برجولة حديدي وتكسيات جدارية',
      finish: 'تجهيز إنارة جدارية وتشطيب متكامل',
    },
  },

  // 5. Miscellaneous Works (4)
  {
    id: 'misc-door-polycarbonate',
    category: 'misc',
    categoryLabel: 'أعمال متنوعة',
    serviceId: 'misc',
    title: 'مظلة باب ومدخل بولي كربونيت',
    description: 'مظلة مدخل مقوسة من ألواح البولي كربونيت مع هيكل حديدي أسود تحمي باب المنزل من الشمس والمطر.',
    imageUrl: '/images/enhanced/riyadh-polycarbonate-door-canopy.jpg',
    imageAlt: 'تركيب مظلة باب ومدخل منزل خارجي من البولي كربونيت المقوس بهيكل حديدي أسود بالرياض من وارف',
    imageCropFocus: 'canopy',
    details: {
      scope: 'أبواب المداخل والنوافذ الخارجية',
      material: 'ألواح بولي كربونيت + هيكل حديدي مقوس',
      finish: 'دهان أسود مطفي وتثبيت جداري محكم',
    },
  },
  {
    id: 'misc-sandwich-panel-room',
    category: 'misc',
    categoryLabel: 'أعمال متنوعة',
    serviceId: 'misc',
    title: 'غرفة ساندوتش بانل معزولة',
    description: 'تنفيذ غرفة خارجية بألواح الساندوتش بانل المعزولة مع نوافذ ألمنيوم وباب مستقل بتشطيب نظيف.',
    imageUrl: '/images/enhanced/riyadh-sandwich-panel-room.jpg',
    imageAlt: 'غرفة وملحق خارجي من ألواح الساندوتش بانل المعزولة بلون أبيض ونوافذ داكنة في الرياض من وارف للمظلات والسواتر',
    imageCropFocus: 'center',
    details: {
      scope: 'ملحقات وغرف خارجية للأسطح والأحواش',
      material: 'ألواح ساندوتش بانل معزولة + نوافذ وأبواب ألمنيوم',
      finish: 'إغلاق محكم للفواصل ومظهر خارجي مرتب',
    },
  },
  {
    id: 'misc-sandwich-annex',
    category: 'misc',
    categoryLabel: 'أعمال متنوعة',
    serviceId: 'misc',
    title: 'ملحق ساندوتش بانل بنوافذ ألمنيوم',
    description: 'ملحق خارجي عملي من ألواح الساندوتش بانل بتوزيع نوافذ متناظر وسقف مائل لتصريف المياه.',
    imageUrl: '/images/enhanced/riyadh-sandwich-panel-annex.jpg',
    imageAlt: 'ملحق خارجي من ألواح الساندوتش بانل بباب أوسط ونافذتين ألمنيوم بالرياض من تنفيذ وارف',
    imageCropFocus: 'center',
    details: {
      scope: 'غرف تخزين أو ملحقات خارجية جاهزة',
      material: 'ألواح ساندوتش بانل معزولة حرارياً',
      finish: 'إطارات بيضاء وتشطيب خارجي متناسق',
    },
  },
  {
    id: 'misc-woven-fabric-roof',
    category: 'misc',
    categoryLabel: 'أعمال متنوعة',
    serviceId: 'misc',
    title: 'مظلة فناء بشرائح قماش متداخلة',
    description: 'تغطية علوية للأحواش بشرائح قماش متقاطعة تخفف حدة الشمس وتسمح بمرور الهواء بسلاسة.',
    imageUrl: '/images/enhanced/riyadh-woven-fabric-courtyard-shade.jpg',
    imageAlt: 'مظلة وسقف فناء منزلي من شرائح القماش المتداخلة فوق هيكل حديدي في الرياض من وارف للمظلات والسواتر',
    imageCropFocus: 'upper',
    details: {
      scope: 'الأحواش الداخلية والممرات المفتوحة',
      material: 'هيكل حديدي + شرائح قماش خارجي متداخلة',
      finish: 'ترتيب منتظم يمنح تظليلاً هادئاً وتهوية مستمرة',
    },
  },
];

export const COMPANY_OVERVIEW = {
  eyebrow: 'مميزات وارف للمظلات والسواتر',
  heading: 'معايير واضحة في تركيب المظلات والسواتر والبرجولات بالرياض',
  summary:
    'نركز في وارف للمظلات والسواتر على تنفيذ مظلات الرياض وسواتر المنازل والبرجولات والجلسات الخارجية بأسلوب عملي منظم، يجمع بين متانة الهيكل ونظافة التشطيب ووضوح المواصفات قبل بدء العمل.',
};

export const COMPANY_FEATURES: CompanyFeature[] = [
  {
    id: 'materials',
    number: '٠١',
    icon: 'shield',
    title: 'جودة الخامات',
    description:
      'اختيار سماكات حديد وأقمشة شد إنشائي وألواح ودهانات مهيأة للاستخدام الخارجي وتحمل حرارة الشمس والرياح في أجواء الرياض.',
  },
  {
    id: 'precision',
    number: '٠٢',
    icon: 'ruler',
    title: 'دقة التنفيذ والتشطيب',
    description:
      'ضبط المقاسات والاستقامة ونظافة اللحام والتثبيت بما ينسجم مع واجهة المبنى وتفاصيل السور.',
  },
  {
    id: 'speed',
    number: '٠٣',
    icon: 'clock',
    title: 'الالتزام بمواعيد الإنجاز',
    description:
      'تنظيم مراحل التجهيز والتركيب وإنجاز العمل وفق الجدول الزمني المتفق عليه مع العميل.',
  },
  {
    id: 'pricing',
    number: '٠٤',
    icon: 'file-check',
    title: 'وضوح الأسعار والمواصفات',
    description:
      'توضيح نوع الخامات والسماكات والتكلفة الإجمالية بشكل شفاف قبل البدء دون بنود غير واضحة.',
  },
  {
    id: 'follow-up',
    number: '٠٥',
    icon: 'headphones',
    title: 'المتابعة وخدمة ما بعد التنفيذ',
    description:
      'التواصل المباشر بعد تسليم العمل لمتابعة ملاحظات العميل وتوضيح إجراءات العناية والاستخدام.',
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
    order: '٠١',
    title: 'الخامات والخيارات المتاحة',
    summary: 'نختار معك النظام والغطاء المناسب لطبيعة الاستخدام واتجاه الشمس في موقعك بالرياض:',
    points: [
      'أقمشة شد إنشائي مشدودة لتركيب مظلات سيارات الرياض ومظلات المنازل والممرات.',
      'ألواح حديد مقصوصة بالليزر CNC وشرائح حديد أفقية ومجدولة لتركيب سواتر المنازل.',
      'هياكل حديد وألمنيوم وواجهات زجاجية لتنفيذ برجولات الرياض والجلسات الخارجية.',
      'ألواح البولي كربونيت لمظلات الأبواب وألواح الساندوتش بانل المعزولة للملحقات.',
    ],
  },
  {
    id: 'execution-steps',
    order: '٠٢',
    title: 'خطوات تنفيذ مشروعك',
    summary: 'مسار عمل واضح ومختصر من أول تواصل مع فريق وارف وحتى تسليم الموقع:',
    points: [
      'التواصل لتحديد نوع العمل المطلوب وأخذ المقاسات أو مراجعة صور الموقع.',
      'توضيح الخيارات المناسبة من حيث التصميم والخامات وتقديم عرض سعر واضح.',
      'تجهيز الهيكل المعدني والدهان والتغطية وفق المواصفات المتفق عليها.',
      'التركيب الميداني الدقيق وتسليم الموقع نظيفاً وجاهزاً للاستخدام.',
    ],
  },
  {
    id: 'request-quote-guide',
    order: '٠٣',
    title: 'كيف تطلب عرض سعر بسهولة؟',
    summary: 'لتزويدك بتقدير واضح وسريع، يكفي تجهيز النقاط التالية عند التواصل:',
    points: [
      'تحديد القسم المطلوب (مظلة سيارة، ساتر منزل، برجولة أو جلسة خارجية، أو ساندوتش بانل).',
      'ذكر المقاس التقريبي للمساحة أو عدد المواقف إن توفر لديك.',
      'إرسال صورة للموقع أو السور عبر واتساب أو اختيار نموذج مشابه من معرض أعمالنا.',
      `استخدام نموذج طلب عرض السعر في الموقع أو الاتصال المباشر على ${CONTACT_INFO.phoneDisplay}.`,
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
    question: 'ما أنواع المظلات والسواتر والبرجولات المتوفرة لدى وارف؟',
    answer:
      'ننفذ في وارف للمظلات والسواتر مظلات سيارات الرياض (الكابولي والهرمية والقوسية ومواقف المجمعات)، ومظلات المنازل والمظلات الخارجية الثابتة والقابلة للسحب ومظلات قص الليزر، وتركيب سواتر الرياض الحديدية والليزر، وبرجولات الرياض والجلسات الخارجية والمجالس الزجاجية، إضافة إلى غرف الساندوتش بانل ومظلات الأبواب البولي كربونيت.',
  },
  {
    id: 'faq-pricing',
    question: 'ما العوامل التي تحدد سعر تركيب المظلات أو السواتر؟',
    answer:
      'تعتمد التكلفة على المساحة والمقاسات الفعلية، ونوع التصميم والنظام الإنشائي (مثل الكابولي أو الشد الإنشائي)، وسماكة الحديد ونوع التغطية (قماش مشدود، قص ليزر، بولي كربونيت، أو ساندوتش بانل)، بالإضافة إلى تفاصيل التثبيت في الموقع.',
  },
  {
    id: 'faq-inspection',
    question: 'هل تتوفر معاينة للموقع في الرياض قبل التنفيذ؟',
    answer:
      `يمكن التنسيق لمراجعة تفاصيل الموقع والمقاسات في الرياض وترتيب المعاينة المتاحة قبل التنفيذ عند التواصل المباشر مع وارف للمظلات والسواتر عبر الاتصال أو واتساب على الرقم ${CONTACT_INFO.phoneDisplay}.`,
  },
  {
    id: 'faq-customization',
    question: 'هل يمكن اختيار مقاسات وألوان المظلات والسواتر حسب واجهة المنزل؟',
    answer:
      'نعم، يتم تفصيل مقاسات مظلات المنازل وسواتر الأسوار والبرجولات واختيار شكل التصميم ودرجات ألوان الهيكل والقماش أو الشرائح بما ينسجم مع واجهة المبنى والسور المحيط.',
  },
  {
    id: 'faq-quote',
    question: 'كيف أطلب عرض سعر من وارف للمظلات والسواتر؟',
    answer:
      `يمكنك تعبئة نموذج طلب عرض السعر أسفل الصفحة لتجهيز ملخص واضح وإرساله مباشرة عبر واتساب، أو الاتصال المباشر ومراسلتنا على الرقم ${CONTACT_INFO.phoneDisplay} مع ذكر نوع العمل والمقاس التقريبي.`,
  },
  {
    id: 'faq-maintenance',
    question: 'هل تقدمون خدمات المتابعة والصيانة بعد التركيب؟',
    answer:
      `يمكنك التواصل معنا مباشرة على الرقم ${CONTACT_INFO.phoneDisplay} للاستفسار عن تفاصيل المتابعة أو خدمات الصيانة المتوفرة حسب نوع العمل والخامة المنفذة.`,
  },
];
