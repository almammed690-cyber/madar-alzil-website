export type ServiceId = 'car-shades' | 'pergolas' | 'fences' | 'seating';
export type ProjectCategory = 'all' | 'shades' | 'pergolas' | 'commercial';

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export interface TrustStat {
  value: string;
  label: string;
  tabular?: boolean;
}

export interface ServiceItem {
  id: ServiceId;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  specs: string[];
  warranty: string;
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
  details: {
    area: string;
    material: string;
    coating: string;
    duration: string;
  };
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export const HERO_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrC6C3DRUjDkvvSxLPB8NdLwcNQryKmP76jKUUsM1y4qatnsnLSoJcIMc0GDXljCeBu4mHGpFKh6cxTrae6hMIrB8NNL6-LZ_rbBqLCN6hxGqlaaPQtVNX0BCunEnWk7SYQEKurL9ccNb9e1e4D547k2YmpI3eKeiOJXCDT1PMTtVj6TnhjCrYKkMZVoGOUlbRe-Tg96vlmSar4oQ7pazHev_Knx9qvTVGcnF7v1akD2-IDO8eEfHsH1',
  alt: 'مظلة سيارات حديثة بهيكل حديدي أسود وإضاءة معمارية دافئة',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', href: '#hero', label: 'الرئيسية' },
  { id: 'services', href: '#services', label: 'خدماتنا' },
  { id: 'projects', href: '#projects', label: 'مشاريعنا' },
  { id: 'why-us', href: '#why-us', label: 'لماذا نحن' },
  { id: 'contact', href: '#contact', label: 'تواصل معنا' },
];

export const TRUST_STATS: TrustStat[] = [
  {
    value: 'تصميم هندسي',
    label: 'تنفيذ دقيق وفق أعلى المعايير',
  },
  {
    value: 'جودة عالية',
    label: 'خامات مقاومة للعوامل الجوية',
  },
  {
    value: 'معاينة واستشارة',
    label: 'رفع مقاسات وتصميم هندسي دقيق',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'car-shades',
    title: 'مظلات السيارات',
    subtitle: 'نظام الكابولي والشد الإنشائي المقاوم للحرارة',
    description:
      'حماية فائقة من الأشعة فوق البنفسجية بتصاميم معلقة بدون أعمدة أمامية تعيق حركة السيارات.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBJ9elqld4axcno1Cvtjz29Wc0xjdPA8UFCWWo-lXrR8e9JHO_gc3T-SEIFtUgf0p2TDJoniIScKtCN8NFncYZmUxLE29I6M56HVgCwDVRrmAn2rn4QpAhKrqg2eHPC6Kv84eA8uVus3hQQBtEhIpAhDcAbDl6aAKtXH-KY-X4ZK6kQqkTkqjrLX-f90SS5wxJLl1ZjRB3CqqM1UuHqF7_dvKSsAXI2dssEDbzuRX9v4ZsOmkQNn6-fgy5Sng',
    imageAlt: 'مظلات سيارات حديثة بهيكل كابولي',
    specs: [
      'أنسجة PVC وPVDF ألمانية وكورية بعزل حراري عالٍ',
      'هيكل فولاذي مجلفن بسماكات عالية مقاوم للرياح الشديدة',
      'دهانات فرن حرارية مقاومة للصدأ والخدش',
    ],
    warranty: 'ضمان معتمد على الهيكل والخامات',
  },
  {
    id: 'pergolas',
    title: 'البرجولات الفاخرة',
    subtitle: 'ألمنيوم، حديد، وخشب معالج',
    description:
      'تصاميم عصرية للحدائق والأسطح مع إمكانية دمج الإضاءة المخفية والشرائح المتحركة.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAlCdksfx93WZPbXA7IMOQ2mlf3aGYtEsId0Prj52F_OHrq1r2JdoU0IwXKZctdRf-SJQ0M2E25SScBuPmQDgHNbPgeQt1OMW00vJS0NIxm21Heh-XdjPGD6ScBWmfHqnA-QShYZhrUNoy28YCayQdNrM4S57LuTizUfutVAYkopp89201we9a6ZuxbEIIcTujzJLhfCiAMPhZLWDzMdYrActQEU772Z3KGjaCGJl-h3O1LM322-iXGcA',
    imageAlt: 'برجولات حدائق حديثة بإضاءة مخفية',
    specs: [
      'ألواح ألمنيوم أو خشب WPC معالج ضد الرطوبة والشمس',
      'تأسيس مخفي لإضاءة LED وخطوط تصريف مياه الأمطار',
      'خيارات سقف ثابت أو شرائح متحركة',
    ],
    warranty: 'ضمان معتمد على الثبات والدهان',
  },
  {
    id: 'fences',
    title: 'سواتر الخصوصية',
    subtitle: 'قص ليزر وشرائح حديد',
    description:
      'سواتر متينة تمنح منزلك الخصوصية التامة مع نقوش هندسية أنيقة تسمح بتدفق الهواء.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBEHFnPovpWIyBjqngG-0hUFmYwArsBdgTY3oY0ciq2sXQMSejFUIMoLLROmXu5FZmhWj-opeoUlwAt2X2HqsDlqw-WhSVPQIiAvxjoOEj8vU-B4LU55FH7FHCT-ig6DIp0RMbo-9eeIkCcSoK5YkZ-asM-6OOyjXq8Hi2Hrx9kXQ7QfT4ODeM5vLlaL9TRF3_uMhsdiKSqnHP9ByedZPCvM7zknx5iTTb8GfvUTFpt8fo2QOCkQRS9',
    imageAlt: 'سواتر قص ليزر للخصوصية',
    specs: [
      'ألواح حديد مقصوصة بالليزر CNC بسماكات متعددة',
      'تصاميم شرائح أفقية مائلة تحجب الرؤية وتسمح بمرور الهواء',
      'تثبيت هندسي محكم على الأسوار دون تشويه',
    ],
    warranty: 'ضمان معتمد ضد الصدأ وتغير اللون',
  },
  {
    id: 'seating',
    title: 'الجلسات الخارجية',
    subtitle: 'مجالس حدائق وتراسات',
    description:
      'تنفيذ متكامل للجلسات الخارجية والمجالس الزجاجية بتفاصيل تجمع بين الراحة والفخامة.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBeIE-PwgoKQIImAmJRkBHfkbv2qM6axlrOHAVbGqp1vB4O20hjFxV--Bm234KFDjwCmovbuqOC1sIY_d874F9-QaRgNXN2J40Wf82N0cGEDEE2HK9KEoje069Y0gIbxEFToKoclpzU5v47fdWaCjn_RimdQPhBKY9wROdTeJD8iKp2RYDzrczqNQHi6huHrTeKwY55I2cilXu1Clb3tPlRu0inqF8VAiFPecmyJxr_VcouKNaS_u80Lw',
    imageAlt: 'جلسات خارجية ومجالس حدائق فاخرة',
    specs: [
      'مجالس زجاجية معزولة حرارياً مع واجهات ألمنيوم سحاب',
      'تكسيات خشبية وحجرية وتمديدات كهرباء متكاملة',
      'تصميم يراعي حركة الشمس وإطلالة الحديقة',
    ],
    warranty: 'ضمان معتمد على الإنشاءات والعزل',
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
    title: 'مظلة فيلا كابولي حديثة',
    description: 'تنفيذ مظلة سيارات بهيكل حديدي معالج بدهان حراري أسود مطفي.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB8q5xH7gwJYeotgA73NQJnc_hkewSbppJjlOazV_scbOcIlqTgxEyfexOtF1DXsJy2rw932wxLpRAZSBgOEchZ7R9WI69dBVS5SaJemRvvmw_ZptpSwHL0SfgHFo5jpUfVv6NkwjCZUCdb7MUndqXxRDIGtWb78KafftJ9hV2VtNM7_QcldWQRgp8fT1nzpe4VixDdZv1JVZxvhadrmwrUR_YEQLA_Pn-17VefwvzP8DAKlTRoXwjmSgn2X38',
    imageAlt: 'مظلة فيلا كابولي حديثة بهيكل حديدي',
    details: {
      area: 'تصميم لمواقف متعددة',
      material: 'هيكل فولاذي كابولي + نسيج PVDF ألماني',
      coating: 'دهان فرن حراري أسود مطفي',
      duration: 'وفق جدول التنفيذ المتفق عليه',
    },
  },
  {
    id: 'terrace-pergola',
    category: 'pergolas',
    categoryLabel: 'برجولات وجلسات',
    serviceId: 'pergolas',
    title: 'برجولة تراس بإضاءة مخفية',
    description: 'تصميم وتنفيذ جلسة سطح متكاملة بألمنيوم مقاوم للعوامل الجوية.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBL1TXnSjHlbXu1rwrpHpOZSLGWzVzv08gMsaymF4i3QvED-R-3rzRU4NPl4r1gwQ1af4NrcWwxg7xc8It2YC0q2O55FG6_qxM3NdRtxoluJGbJbxNwbTnxQDRNsGhYNB9Jy11WmsO43cutmlp1VijJ4RBX03fKTzF-Jm5b5uRP0Y04tcrtCLveDOM-QcQY4aR5TtxHaD5bvvM5D43dITD11OcrP1o6ZLmDHfqC6VImtEKkxot7lQ-TkK0iGNUILD8',
    imageAlt: 'برجولة تراس بإضاءة مخفية',
    details: {
      area: 'حسب مساحة السطح أو الحديقة',
      material: 'ألمنيوم معماري مقوى + شرائح خشب معالج',
      coating: 'طلاء بودرة إلكتروستاتيك مقاوم للأشعة',
      duration: 'وفق جدول التنفيذ المتفق عليه',
    },
  },
  {
    id: 'commercial-parking-shades',
    category: 'commercial',
    categoryLabel: 'مشاريع تجارية',
    serviceId: 'car-shades',
    title: 'مظلات مواقف مجمع أعمال',
    description: 'تغطية مواقف السيارات بنظام الشد الإنشائي عالي التحمل.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCgwETjKCE0jJoO-uiFh4zJowYBLAdLLdzr2C5mPTFsLI50ouarQyYMI8TsFvpsRMmDndN0aHISKqP4GeMFlMxH_dNzK08mF3xr6V9M-B-o90zLIAGmewyJPJkv8uldRKE2Kb-KHFWJAqfJdBmSoqy7l7C27hD7DfwYGWpg4wBDYj8XUmx6CMKqzYJmqTfoVeGzv7IfhUfSB1sqLirbD2wbgtAccXUVyK50SXI7j-nYzw_-G89jbw9sDA4B64Smcq9jmrUY',
    imageAlt: 'مظلات مواقف مجمع أعمال تجاري',
    details: {
      area: 'مشاريع ومجمعات تجارية متعددة المواقف',
      material: 'نظام شد إنشائي عالي التحمل',
      coating: 'جلفنة على الساخن + دهان صناعي مقاوم',
      duration: 'وفق جدول التنفيذ المتفق عليه',
    },
  },
  {
    id: 'residential-shades',
    category: 'shades',
    categoryLabel: 'مظلات سيارات',
    serviceId: 'car-shades',
    title: 'مظلات قصر سكني خاصة',
    description: 'نسيج معماري ألماني عازل للحرارة مع أعمدة جانبية مخفية.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBJ9elqld4axcno1Cvtjz29Wc0xjdPA8UFCWWo-lXrR8e9JHO_gc3T-SEIFtUgf0p2TDJoniIScKtCN8NFncYZmUxLE29I6M56HVgCwDVRrmAn2rn4QpAhKrqg2eHPC6Kv84eA8uVus3hQQBtEhIpAhDcAbDl6aAKtXH-KY-X4ZK6kQqkTkqjrLX-f90SS5wxJLl1ZjRB3CqqM1UuHqF7_dvKSsAXI2dssEDbzuRX9v4ZsOmkQNn6-fgy5Sng',
    imageAlt: 'مظلات فناء سكني خاصة',
    details: {
      area: 'تصميم مخصص حسب الواجهة',
      material: 'أعمدة مدمجة بالسور + نسيج عازل للحرارة',
      coating: 'دهان حراري برونزي داكن متوافق مع الواجهة',
      duration: 'وفق جدول التنفيذ المتفق عليه',
    },
  },
  {
    id: 'facade-laser-fences',
    category: 'commercial',
    categoryLabel: 'مشاريع تجارية',
    serviceId: 'fences',
    title: 'سواتر ليزر للواجهات',
    description: 'ألواح حديد مقصوصة بالليزر مقاومة للرطوبة والصدأ.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBEHFnPovpWIyBjqngG-0hUFmYwArsBdgTY3oY0ciq2sXQMSejFUIMoLLROmXu5FZmhWj-opeoUlwAt2X2HqsDlqw-WhSVPQIiAvxjoOEj8vU-B4LU55FH7FHCT-ig6DIp0RMbo-9eeIkCcSoK5YkZ-asM-6OOyjXq8Hi2Hrx9kXQ7QfT4ODeM5vLlaL9TRF3_uMhsdiKSqnHP9ByedZPCvM7zknx5iTTb8GfvUTFpt8fo2QOCkQRS9',
    imageAlt: 'سواتر ليزر معمارية للواجهات',
    details: {
      area: 'حسب أطوال الواجهات والأسوار',
      material: 'ألواح حديد مجلفن مقصوصة بالليزر CNC',
      coating: 'معالجة مضادة للرطوبة والصدأ',
      duration: 'وفق جدول التنفيذ المتفق عليه',
    },
  },
  {
    id: 'garden-majlis',
    category: 'pergolas',
    categoryLabel: 'برجولات وجلسات',
    serviceId: 'seating',
    title: 'جلسة حديقة ومجلس خارجي',
    description: 'برجولة حديد وخشب معالج مع تجهيز كامل للإضاءة والمجالس.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBeIE-PwgoKQIImAmJRkBHfkbv2qM6axlrOHAVbGqp1vB4O20hjFxV--Bm234KFDjwCmovbuqOC1sIY_d874F9-QaRgNXN2J40Wf82N0cGEDEE2HK9KEoje069Y0gIbxEFToKoclpzU5v47fdWaCjn_RimdQPhBKY9wROdTeJD8iKp2RYDzrczqNQHi6huHrTeKwY55I2cilXu1Clb3tPlRu0inqF8VAiFPecmyJxr_VcouKNaS_u80Lw',
    imageAlt: 'مجلس خارجي وجلسة حديقة متكاملة',
    details: {
      area: 'تصميم مخصص حسب مساحة الحديقة',
      material: 'هيكل حديد معماري + خشب WPC + زجاج مزدوج',
      coating: 'طلاء إلكتروستاتيك مقاوم للعوامل الجوية',
      duration: 'وفق جدول التنفيذ المتفق عليه',
    },
  },
];

export const WHY_US_FEATURES: FeatureItem[] = [
  {
    icon: 'verified_user',
    title: 'خامات أوروبية معتمدة',
    description: 'نستخدم أنسجة معمارية ألمانية وكورية وأخشاباً معالجة تتحمل حرارة الصيف العالية.',
  },
  {
    icon: 'architecture',
    title: 'تصميم هندسي مخصص',
    description: 'دراسة معمارية لواجهة المبنى وتقديم مقترحات ثلاثية الأبعاد قبل بدء التنفيذ.',
  },
  {
    icon: 'schedule',
    title: 'دقة في المواعيد',
    description: 'فرق تركيب هندسية متخصصة تلتزم بجدول زمني محدد وإنجاز سريع ونظيف.',
  },
  {
    icon: 'workspace_premium',
    title: 'ضمان معتمد',
    description: 'شهادة ضمان معتمدة ضد عيوب التصنيع والتركيب وتغير الألوان.',
  },
];

export const CONTACT_INFO = {
  phoneDisplay: '779260048',
  phoneHref: 'tel:779260048',
};
