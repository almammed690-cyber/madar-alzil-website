import type { ServiceId } from './siteData';

export type ArticleCategoryId =
  | 'all'
  | 'car-shades'
  | 'fences'
  | 'pergolas'
  | 'tips-prices';

export interface ArticleCategoryOption {
  id: ArticleCategoryId;
  label: string;
}

export interface ArticleSummary {
  slug: string;
  order: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  categoryId: Exclude<ArticleCategoryId, 'all'>;
  categoryLabel: string;
  serviceId: ServiceId;
  /** خدمة إضافية مرتبطة (تُستخدم عند ربط المقال بأكثر من قسم خدمة أساسي) */
  secondaryServiceId?: ServiceId;
  coverImage: {
    url: string;
    alt: string;
  };
  publishedAt: string;
  publishedLabel: string;
  updatedAt: string;
  updatedLabel: string;
  readingMinutes: number;
  featuredOnHome?: boolean;
  relatedSlugs: [string, string, string];
}

export const ARTICLE_CATEGORIES: ArticleCategoryOption[] = [
  { id: 'all', label: 'الكل' },
  { id: 'car-shades', label: 'مظلات سيارات' },
  { id: 'fences', label: 'سواتر' },
  { id: 'pergolas', label: 'برجولات' },
  { id: 'tips-prices', label: 'نصائح وأسعار' },
];

export const ARTICLES_META: ArticleSummary[] = [
  {
    slug: 'best-car-shades-riyadh',
    order: '٠١',
    title: 'أفضل أنواع مظلات السيارات في الرياض وكيف تختار المظلة المناسبة؟',
    seoTitle: 'أفضل أنواع مظلات السيارات في الرياض وكيف تختار المناسب | وارف',
    metaDescription:
      'دليل عملي شامل يوضح أبرز أنظمة مظلات السيارات في الرياض مثل الكابولي والشد الإنشائي الهرمي والقوسي، مع المواصفات الفنية ومعايير اختيار المظلة المناسبة.',
    excerpt:
      'مقارنة هندسية شاملة بين أنظمة مظلات الكابولي والشد الإنشائي الهرمي والقوسي، مع جداول مقارنة للسماكات والأقمشة ومعايير اختيار النظام الأنسب لموقفك في الرياض.',
    categoryId: 'car-shades',
    categoryLabel: 'مظلات سيارات',
    serviceId: 'car-shades',
    coverImage: {
      url: '/images/enhanced/riyadh-car-shade-cantilever-night.jpg',
      alt: 'مظلة سيارات بنظام الكابولي المقوس مع أعمدة جانبية وإضاءة مسائية هادئة في الرياض',
    },
    publishedAt: '2026-11-18',
    publishedLabel: '١٨ نوفمبر ٢٠٢٦',
    updatedAt: '2026-12-21',
    updatedLabel: '٢١ ديسمبر ٢٠٢٦',
    readingMinutes: 7,
    featuredOnHome: true,
    relatedSlugs: [
      'pvc-vs-polycarbonate-shades',
      'car-shade-cost-factors',
      'car-shade-installation-steps',
    ],
  },
  {
    slug: 'pvc-vs-polycarbonate-shades',
    order: '٠٢',
    title: 'الفرق بين مظلات PVC ومظلات البولي كربونيت',
    seoTitle: 'الفرق بين مظلات PVC ومظلات البولي كربونيت وخصائص كل خامة | وارف',
    metaDescription:
      'مقارنة فنية دقيقة بين أقمشة PVC الكوري والألماني وألواح البولي كربونيت (اللكسان) من حيث الوزن والسماكة ونفاذية الضوء والعزل الحراري والاستخدام الأمثل.',
    excerpt:
      'دليل تفصيلي يقارن بين أقمشة الشد الإنشائي PVC وألواح البولي كربونيت الصلبة (اللكسان) بالأرقام والمواصفات، لتختار التغطية الأنسب لمواقف السيارات أو المداخل.',
    categoryId: 'tips-prices',
    categoryLabel: 'نصائح وأسعار',
    serviceId: 'car-shades',
    coverImage: {
      url: '/images/enhanced/riyadh-polycarbonate-door-canopy.jpg',
      alt: 'تغطية مقوسة بألواح البولي كربونيت الشفافة وهيكل حديدي أسود فوق مدخل خارجي',
    },
    publishedAt: '2026-11-22',
    publishedLabel: '٢٢ نوفمبر ٢٠٢٦',
    updatedAt: '2026-12-21',
    updatedLabel: '٢١ ديسمبر ٢٠٢٦',
    readingMinutes: 7,
    relatedSlugs: [
      'best-car-shades-riyadh',
      'fixed-vs-retractable-shades',
      'protect-car-from-sun-heat',
    ],
  },
  {
    slug: 'car-shade-cost-factors',
    order: '٠٣',
    title: 'أسعار مظلات السيارات والعوامل التي تحدد التكلفة',
    seoTitle: 'أسعار مظلات السيارات والعوامل التي تحدد التكلفة | وارف',
    metaDescription:
      'شرح موضوعي شامل لأهم العناصر المؤثرة في تسعير مظلات السيارات مثل المساحة وسماكات الحديد وأوزان PVC ونظام التثبيت وطريقة المقارنة بين عروض الأسعار.',
    excerpt:
      'لماذا تتفاوت عروض أسعار مظلات السيارات رغم تشابه المساحة؟ دليل فني يفكّك بنود التكلفة الحقيقية من سماكات القطاعات حتى التثبيت والتشطيب قبل التعاقد.',
    categoryId: 'tips-prices',
    categoryLabel: 'نصائح وأسعار',
    serviceId: 'car-shades',
    coverImage: {
      url: '/images/enhanced/riyadh-residential-parking-shades.jpg',
      alt: 'صفوف مظلات مواقف سيارات بنظام الشد الإنشائي وهياكل حديدية منظمة لمجمع سكني',
    },
    publishedAt: '2026-11-25',
    publishedLabel: '٢٥ نوفمبر ٢٠٢٦',
    updatedAt: '2026-12-21',
    updatedLabel: '٢١ ديسمبر ٢٠٢٦',
    readingMinutes: 7,
    relatedSlugs: [
      'best-car-shades-riyadh',
      'car-shade-installation-steps',
      'choosing-shades-and-fences-contractor',
    ],
  },
  {
    slug: 'types-of-privacy-fences',
    order: '٠٤',
    title: 'أنواع السواتر ومميزات كل نوع',
    seoTitle: 'أنواع السواتر ومميزات كل نوع للأسوار والأسطح | وارف للمظلات والسواتر',
    metaDescription:
      'دليل شامل لأنواع سواتر الأسوار والأسطح في الرياض: شرائح الحديد الأفقية، الشرائح المجدولة، سواتر قص الليزر، والقماش، مع مقارنة فنية للسماكات والتهوية والخصوصية.',
    excerpt:
      'مقارنة منظمة لأبرز أنظمة السواتر المعدنية والقماشية المخصصة للأسوار والأسطح، تساعدك على الموازنة بين الخصوصية الكاملة وتمرير الهواء ومقاومة الرياح.',
    categoryId: 'fences',
    categoryLabel: 'سواتر',
    serviceId: 'fences',
    coverImage: {
      url: '/images/enhanced/riyadh-woven-steel-home-screen.jpg',
      alt: 'ساتر شرائح حديد مجدولة بدرجة بيج متناسقة أعلى سور مبنى سكني',
    },
    publishedAt: '2026-11-29',
    publishedLabel: '٢٩ نوفمبر ٢٠٢٦',
    updatedAt: '2026-12-21',
    updatedLabel: '٢١ ديسمبر ٢٠٢٦',
    readingMinutes: 7,
    featuredOnHome: true,
    relatedSlugs: [
      'iron-and-laser-cut-fences',
      'choosing-shades-and-fences-contractor',
      'choosing-outdoor-pergolas',
    ],
  },
  {
    slug: 'iron-and-laser-cut-fences',
    order: '٠٥',
    title: 'سواتر الحديد وقص الليزر ومميزاتها',
    seoTitle: 'سواتر الحديد وقص الليزر ومميزاتها للواجهات والأسوار | وارف',
    metaDescription:
      'دليل فني متكامل عن سواتر شرائح الحديد وألواح قص الليزر CNC يشرح سماكات الصاج، معالجة الدهان الحراري، مقاومة الرياح، وخطوات التركيب الاحترافي على الأسوار.',
    excerpt:
      'تفاصيل هندسية حول سواتر الحديد وألواح قص الليزر CNC من حيث سماكة الصاج ونسبة التفريغ وجودة الدهان الحراري وتناسق النقوش مع الواجهات الحديثة.',
    categoryId: 'fences',
    categoryLabel: 'سواتر',
    serviceId: 'fences',
    coverImage: {
      url: '/images/enhanced/riyadh-cnc-laser-privacy-screen.jpg',
      alt: 'ساتر حديد مقصوص بالليزر CNC بنقش هندسي داكن مثبت باستقامة على السور',
    },
    publishedAt: '2026-12-02',
    publishedLabel: '٢ ديسمبر ٢٠٢٦',
    updatedAt: '2026-12-21',
    updatedLabel: '٢١ ديسمبر ٢٠٢٦',
    readingMinutes: 7,
    relatedSlugs: [
      'types-of-privacy-fences',
      'choosing-outdoor-pergolas',
      'choosing-shades-and-fences-contractor',
    ],
  },
  {
    slug: 'choosing-outdoor-pergolas',
    order: '٠٦',
    title: 'كيف تختار البرجولات المناسبة للجلسات الخارجية؟',
    seoTitle: 'كيف تختار البرجولات المناسبة للجلسات الخارجية والحدائق | وارف',
    metaDescription:
      'دليل عملي لاختيار برجولات الحدائق والأفنية والأسطح والمجالس الزجاجية في الرياض، مع مقارنة الحديد والألمنيوم واللكسان وخطوات التصميم والإنارة وتوجيه الظل.',
    excerpt:
      'معايير فنية ومعمارية تساعدك على اختيار تصميم البرجولة الملائم لحديقتك أو سطح منزلك، ومقارنة الخامات وخيارات التغطية والإضاءة والزجاج السحاب.',
    categoryId: 'pergolas',
    categoryLabel: 'برجولات',
    serviceId: 'pergolas',
    coverImage: {
      url: '/images/enhanced/riyadh-poolside-laser-pergola.jpg',
      alt: 'برجولة جلسة خارجية بهيكل حديدي وسقف قص ليزر هندسي بجوار الحديقة والمسبح',
    },
    publishedAt: '2026-12-05',
    publishedLabel: '٥ ديسمبر ٢٠٢٦',
    updatedAt: '2026-12-21',
    updatedLabel: '٢١ ديسمبر ٢٠٢٦',
    readingMinutes: 7,
    featuredOnHome: true,
    relatedSlugs: [
      'fixed-vs-retractable-shades',
      'iron-and-laser-cut-fences',
      'choosing-shades-and-fences-contractor',
    ],
  },
  {
    slug: 'protect-car-from-sun-heat',
    order: '٠٧',
    title: 'أفضل طرق حماية السيارات من حرارة الشمس',
    seoTitle: 'أفضل طرق حماية السيارات من حرارة الشمس في المواقف | وارف',
    metaDescription:
      'إرشادات هندسية وعملية لخفض حرارة مقصورة السيارة وحماية طلائها في الرياض عبر اختيار نسيج التظليل المناسب، ضبط ارتفاع المظلة، وتحسين التهوية الطبيعية للموقف.',
    excerpt:
      'كيف يسهم تصميم المظلة ووزن القماش وارتفاع الذروة واتجاه التثبيت في تقليل الإشعاع الحراري وحماية طلاء السيارة وأجزائها الداخلية في صيف الرياض؟',
    categoryId: 'car-shades',
    categoryLabel: 'مظلات سيارات',
    serviceId: 'car-shades',
    coverImage: {
      url: '/images/enhanced/riyadh-car-shade-pyramid-tensile.jpg',
      alt: 'مظلة سيارات هرمية بنسيج شد إنشائي مرتفع يساعد على تقليل احتباس الحرارة',
    },
    publishedAt: '2026-12-08',
    publishedLabel: '٨ ديسمبر ٢٠٢٦',
    updatedAt: '2026-12-21',
    updatedLabel: '٢١ ديسمبر ٢٠٢٦',
    readingMinutes: 7,
    relatedSlugs: [
      'best-car-shades-riyadh',
      'pvc-vs-polycarbonate-shades',
      'fixed-vs-retractable-shades',
    ],
  },
  {
    slug: 'car-shade-installation-steps',
    order: '٠٨',
    title: 'مراحل تركيب مظلات السيارات',
    seoTitle: 'مراحل تركيب مظلات السيارات من المعاينة حتى التسليم | وارف',
    metaDescription:
      'شرح تفصيلي مرقّم لمراحل تركيب مظلات السيارات من الرفع المساحي وتجهيز القواعد الخرسانية والبيليتات حتى اللحام والدهان الحراري وشد قماش PVC والفحص النهائي.',
    excerpt:
      'دليل ميداني يوضح كل مرحلة من مراحل تصنيع وتركيب مظلة السيارة بالأرقام والسماكات ومعايير الفحص التي ينبغي التحقق منها قبل استلام المشروع.',
    categoryId: 'car-shades',
    categoryLabel: 'مظلات سيارات',
    serviceId: 'car-shades',
    coverImage: {
      url: '/images/enhanced/riyadh-car-shade-laser-cantilever.jpg',
      alt: 'تركيب مظلة سيارات بعمود جانبي وهيكل فولاذي داكن مثبت بإحكام',
    },
    publishedAt: '2026-12-10',
    publishedLabel: '١٠ ديسمبر ٢٠٢٦',
    updatedAt: '2026-12-21',
    updatedLabel: '٢١ ديسمبر ٢٠٢٦',
    readingMinutes: 7,
    relatedSlugs: [
      'best-car-shades-riyadh',
      'car-shade-cost-factors',
      'choosing-shades-and-fences-contractor',
    ],
  },
  {
    slug: 'fixed-vs-retractable-shades',
    order: '٠٩',
    title: 'الفرق بين المظلات الثابتة والمتحركة',
    seoTitle: 'الفرق بين المظلات الثابتة والمتحركة وأيهما يناسب مساحتك | وارف',
    metaDescription:
      'مقارنة فنية شاملة بين أنظمة التظليل الثابتة والمظلات المتحركة الكهربائية بالريموت للجلسات والأفنية والمداخل من حيث التحمل والمرونة والصيانة والتشغيل.',
    excerpt:
      'هل تختار مظلة ثابتة عالية التحمل أم مظلة متحركة كهربائية بالريموت؟ مقارنة عملية توضح مزايا وقيود كل نظام لمساعدتك على قرار يتوافق مع استخدامك اليومي.',
    categoryId: 'pergolas',
    categoryLabel: 'برجولات',
    serviceId: 'outdoor-shades',
    coverImage: {
      url: '/images/enhanced/riyadh-retractable-outdoor-shade.jpg',
      alt: 'مظلة خارجية قابلة للسحب فوق جلسة مفتوحة بهيكل معدني داكن ومجرى حركة',
    },
    publishedAt: '2026-12-12',
    publishedLabel: '١٢ ديسمبر ٢٠٢٦',
    updatedAt: '2026-12-21',
    updatedLabel: '٢١ ديسمبر ٢٠٢٦',
    readingMinutes: 7,
    relatedSlugs: [
      'choosing-outdoor-pergolas',
      'pvc-vs-polycarbonate-shades',
      'protect-car-from-sun-heat',
    ],
  },
  {
    slug: 'choosing-shades-and-fences-contractor',
    order: '١٠',
    title: 'كيف تختار شركة متخصصة في تركيب المظلات والسواتر؟',
    seoTitle: 'كيف تختار شركة متخصصة في تركيب المظلات والسواتر؟ | وارف',
    metaDescription:
      'دليل مهني وقائمة فحص عملية لاختيار شركة تركيب مظلات السيارات والسواتر في الرياض، يشمل مراجعة سماكات الحديد والدهانات وجودة اللحام وبنود العقد والاستلام.',
    excerpt:
      'خطوات فحص واضحة تساعدك على مقارنة العروض الفنية واختيار الجهة التنفيذية الأنسب لمشاريع مظلات السيارات وأعمال السواتر دون أخطاء أو تكاليف مخفية.',
    categoryId: 'tips-prices',
    categoryLabel: 'نصائح وأسعار',
    serviceId: 'car-shades',
    secondaryServiceId: 'fences',
    coverImage: {
      url: '/images/enhanced/riyadh-outdoor-gold-canopy-shade.jpg',
      alt: 'مظلة خارجية واسعة بتشطيب معدني دقيق وإضاءة خطية مدمجة',
    },
    publishedAt: '2026-12-15',
    publishedLabel: '١٥ ديسمبر ٢٠٢٦',
    updatedAt: '2026-12-21',
    updatedLabel: '٢١ ديسمبر ٢٠٢٦',
    readingMinutes: 7,
    relatedSlugs: [
      'car-shade-cost-factors',
      'car-shade-installation-steps',
      'best-car-shades-riyadh',
    ],
  },
];

export const ARTICLE_SLUGS: readonly string[] = ARTICLES_META.map((item) => item.slug);

export function getArticleSummaryBySlug(slug: string): ArticleSummary | null {
  return ARTICLES_META.find((item) => item.slug === slug) ?? null;
}

export function filterArticlesByCategory(
  articles: ArticleSummary[],
  category: ArticleCategoryId
): ArticleSummary[] {
  if (category === 'all') return articles;
  return articles.filter((item) => item.categoryId === category);
}
