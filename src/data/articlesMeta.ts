import type { ServiceId } from './siteData';

export type ArticleCategoryId =
  | 'all'
  | 'car-shades'
  | 'shades-materials'
  | 'fences'
  | 'pergolas-guides';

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
  coverImage: {
    url: string;
    alt: string;
  };
  publishedAt: string;
  publishedLabel: string;
  /** يُضاف فقط عند وجود تحديث فعلي وموثق على محتوى المقال */
  updatedAt?: string;
  updatedLabel?: string;
  readingMinutes: number;
  featuredOnHome?: boolean;
  relatedSlugs: [string, string, string];
}

export const ARTICLE_CATEGORIES: ArticleCategoryOption[] = [
  { id: 'all', label: 'الكل' },
  { id: 'car-shades', label: 'مظلات السيارات' },
  { id: 'shades-materials', label: 'أنواع المظلات والخامات' },
  { id: 'fences', label: 'أعمال السواتر' },
  { id: 'pergolas-guides', label: 'البرجولات ونصائح الاختيار' },
];

export const ARTICLES_META: ArticleSummary[] = [
  {
    slug: 'best-car-shades-riyadh',
    order: '٠١',
    title: 'أفضل أنواع مظلات السيارات في الرياض وكيف تختار المظلة المناسبة؟',
    seoTitle: 'أفضل أنواع مظلات السيارات في الرياض وكيف تختار المناسب | وارف',
    metaDescription:
      'دليل عملي يوضح أبرز أنظمة مظلات السيارات في الرياض مثل الكابولي والشد الإنشائي الهرمي والقوسي، وكيفية اختيار النظام الملائم لمساحة الموقف.',
    excerpt:
      'مقارنة عملية بين أنظمة مظلات الكابولي والشد الإنشائي الهرمي والقوسي، مع المعايير الهندسية لاختيار التصميم الأنسب لمدخل الفيلا أو المواقف المتعددة في الرياض.',
    categoryId: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    coverImage: {
      url: '/images/enhanced/riyadh-car-shade-cantilever-night.jpg',
      alt: 'مظلة سيارات بنظام الكابولي المقوس مع أعمدة جانبية وإضاءة مسائية هادئة في الرياض',
    },
    publishedAt: '2026-11-18',
    publishedLabel: '١٨ نوفمبر ٢٠٢٦',
    updatedAt: '2026-12-15',
    updatedLabel: '١٥ ديسمبر ٢٠٢٦',
    readingMinutes: 5,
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
      'مقارنة دقيقة بين تغطيات PVC وألواح البولي كربونيت من حيث نفاذية الضوء، العزل الحراري، الشكل المعماري، والاستخدام المناسب للمواقف والمداخل.',
    excerpt:
      'تعرّف على الفروق الفعلية بين أقمشة الشد الإنشائي PVC وألواح البولي كربونيت الصلبة، ومتى يُنصح بكل خامة في مواقف السيارات أو الممرات والمداخل.',
    categoryId: 'shades-materials',
    categoryLabel: 'أنواع المظلات والخامات',
    serviceId: 'car-shades',
    coverImage: {
      url: '/images/enhanced/riyadh-polycarbonate-door-canopy.jpg',
      alt: 'تغطية مقوسة بألواح البولي كربونيت الشفافة وهيكل حديدي أسود فوق مدخل خارجي',
    },
    publishedAt: '2026-11-22',
    publishedLabel: '٢٢ نوفمبر ٢٠٢٦',
    readingMinutes: 5,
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
      'توضيح موضوعي لأهم العناصر المؤثرة في تسعير مظلات السيارات مثل المساحة، سماكة الحديد، نظام التثبيت، ونوع القماش أو التشطيب قبل طلب عرض السعر.',
    excerpt:
      'لماذا تختلف عروض أسعار مظلات السيارات من موقع لآخر؟ تعرف على المعايير الحقيقية التي تُحتسب بناءً عليها التكلفة عند تقييم المشروع.',
    categoryId: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    coverImage: {
      url: '/images/enhanced/riyadh-residential-parking-shades.jpg',
      alt: 'صفوف مظلات مواقف سيارات بنظام الشد الإنشائي وهياكل حديدية منظمة لمجمع سكني',
    },
    publishedAt: '2026-11-25',
    publishedLabel: '٢٥ نوفمبر ٢٠٢٦',
    updatedAt: '2026-12-14',
    updatedLabel: '١٤ ديسمبر ٢٠٢٦',
    readingMinutes: 4,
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
      'دليل شامل لأنواع سواتر الأسوار والأسطح مثل شرائح الحديد الأفقية، الشرائح المجدولة، وسواتر قص الليزر، ومميزات كل خيار للخصوصية والتهوية.',
    excerpt:
      'استعراض واضح لأبرز أنظمة السواتر المعدنية والخشبية المخصصة للأسوار والأسطح، وكيفية الموازنة بين الخصوصية الكاملة، تمرير الهواء، وثبات الشكل.',
    categoryId: 'fences',
    categoryLabel: 'أعمال السواتر',
    serviceId: 'fences',
    coverImage: {
      url: '/images/enhanced/riyadh-woven-steel-home-screen.jpg',
      alt: 'ساتر شرائح حديد مجدولة بدرجة بيج متناسقة أعلى سور مبنى سكني',
    },
    publishedAt: '2026-11-29',
    publishedLabel: '٢٩ نوفمبر ٢٠٢٦',
    readingMinutes: 5,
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
      'تعرّف على خصائص سواتر شرائح الحديد وألواح قص الليزر CNC من حيث المتانة، مقاومة الرياح، دقة النقوش، وتناسق الدهانات مع واجهة المنزل.',
    excerpt:
      'كيف تجمع سواتر الحديد وشرائح قص الليزر CNC بين صلابة الهيكل ومستوى الخصوصية وتنسيق النقوش المعمارية مع ألوان السور والواجهة.',
    categoryId: 'fences',
    categoryLabel: 'أعمال السواتر',
    serviceId: 'fences',
    coverImage: {
      url: '/images/enhanced/riyadh-cnc-laser-privacy-screen.jpg',
      alt: 'ساتر حديد مقصوص بالليزر CNC بنقش هندسي داكن مثبت باستقامة على السور',
    },
    publishedAt: '2026-12-02',
    publishedLabel: '٢ ديسمبر ٢٠٢٦',
    readingMinutes: 4,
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
      'معايير اختيار برجولات الحدائق والأفنية والأسطح والمجالس الزجاجية من حيث الخامة، اتجاه الظل، الإضاءة، وطبيعة الاستخدام طوال العام.',
    excerpt:
      'نقاط عملية تساعدك على اختيار تصميم البرجولة الملائم لحديقتك أو سطح منزلك، سواء عبر أسقف الشرائح وقص الليزر أو الجلسات والمجالس الزجاجية.',
    categoryId: 'pergolas-guides',
    categoryLabel: 'البرجولات ونصائح الاختيار',
    serviceId: 'pergolas',
    coverImage: {
      url: '/images/enhanced/riyadh-poolside-laser-pergola.jpg',
      alt: 'برجولة جلسة خارجية بهيكل حديدي وسقف قص ليزر هندسي بجوار الحديقة والمسبح',
    },
    publishedAt: '2026-12-05',
    publishedLabel: '٥ ديسمبر ٢٠٢٦',
    readingMinutes: 5,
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
      'إرشادات هندسية وميدانية لتقليل تأثر المركبات بحرارة الشمس والأشعة فوق البنفسجية عبر تصميم التظليل الصحيح وتوجيه المظلة وتهوية الموقف.',
    excerpt:
      'كيف يسهم التصميم السليم للمظلة في خفض الحرارة داخل المقصورة وحماية طلاء السيارة وأجزائها الداخلية من الشمس المباشرة خلال أشهر الصيف.',
    categoryId: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    coverImage: {
      url: '/images/enhanced/riyadh-car-shade-pyramid-tensile.jpg',
      alt: 'مظلة سيارات هرمية بنسيج شد إنشائي مرتفع يساعد على تقليل احتباس الحرارة',
    },
    publishedAt: '2026-12-08',
    publishedLabel: '٨ ديسمبر ٢٠٢٦',
    readingMinutes: 4,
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
      'خطوات تنفيذ وتركيب مظلات السيارات بصورة احترافية: الرفع المساحي، تثبيت القواعد والأعمدة، تصنيع الهيكل واللحام، الدهان، ثم شد التغطية.',
    excerpt:
      'نظرة مرتبة على خطوات تركيب مظلة السيارة في الموقع، وأهمية كل مرحلة في ثبات الهيكل أمام الرياح وتناسق الشكل النهائي.',
    categoryId: 'car-shades',
    categoryLabel: 'مظلات السيارات',
    serviceId: 'car-shades',
    coverImage: {
      url: '/images/enhanced/riyadh-car-shade-laser-cantilever.jpg',
      alt: 'تركيب مظلة سيارات بعمود جانبي وهيكل فولاذي داكن مثبت بإحكام',
    },
    publishedAt: '2026-12-10',
    publishedLabel: '١٠ ديسمبر ٢٠٢٦',
    readingMinutes: 5,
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
      'مقارنة واضحة بين أنظمة التظليل الثابتة والمظلات القابلة للسحب للجلسات والمداخل والواجهات من حيث المرونة، التحمل، وطبيعة المكان.',
    excerpt:
      'هل تحتاج مساحتك الخارجية إلى مظلة معدنية ثابتة أم نظام تظليل قابل للسحب؟ تعرف على الفوارق العملية لاتخاذ القرار الصحيح.',
    categoryId: 'shades-materials',
    categoryLabel: 'أنواع المظلات والخامات',
    serviceId: 'outdoor-shades',
    coverImage: {
      url: '/images/enhanced/riyadh-retractable-outdoor-shade.jpg',
      alt: 'مظلة خارجية قابلة للسحب فوق جلسة مفتوحة بهيكل معدني داكن ومجرى حركة',
    },
    publishedAt: '2026-12-12',
    publishedLabel: '١٢ ديسمبر ٢٠٢٦',
    readingMinutes: 4,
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
      'معايير مهنية لتقييم شركات تنفيذ المظلات والسواتر والإنشاءات: وضوح المواصفات الفنية في عرض السعر، جودة التثبيت، ومراجعة تفاصيل التنفيذ قبل التعاقد.',
    excerpt:
      'قائمة فحص عملية تساعدك على مقارنة العروض الفنية واختيار الجهة التنفيذية الأنسب لمشروع المظلات أو السواتر أو البرجولات دون مفاجآت.',
    categoryId: 'pergolas-guides',
    categoryLabel: 'البرجولات ونصائح الاختيار',
    serviceId: 'misc',
    coverImage: {
      url: '/images/enhanced/riyadh-outdoor-gold-canopy-shade.jpg',
      alt: 'مظلة خارجية واسعة بتشطيب معدني دقيق وإضاءة خطية مدمجة',
    },
    publishedAt: '2026-12-15',
    publishedLabel: '١٥ ديسمبر ٢٠٢٦',
    readingMinutes: 5,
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
