import { WHY_US_FEATURES } from '../data/siteData';

export function WhyUsSection() {
  return (
    <section id="why-us" className="bg-obsidian text-on-obsidian py-section-sm lg:py-section-lg scroll-mt-20">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs max-w-2xl">
          <span className="font-label text-label-lg text-gold-bright">معايير التميز</span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-obsidian text-balance">
            لماذا يختارنا أصحاب الذوق الرفيع؟
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {WHY_US_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="bg-obsidian-elevated border border-gold-accent/30 rounded-md p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="w-12 h-12 rounded bg-obsidian border border-gold-accent/40 flex items-center justify-center text-gold-bright">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {feature.icon}
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-obsidian">
                {feature.title}
              </h3>
              <p className="font-body text-body-md text-on-obsidian-elevated">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
