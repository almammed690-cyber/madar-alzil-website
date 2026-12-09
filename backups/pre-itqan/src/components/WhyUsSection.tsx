import { COMPANY_OVERVIEW, COMPANY_STANDARDS } from '../data/siteData';

export function WhyUsSection() {
  return (
    <section
      id="why-us"
      className="bg-obsidian text-on-obsidian py-section-sm lg:py-section-lg scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-label text-label-md text-gold-bright">
              {COMPANY_OVERVIEW.eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-obsidian text-balance">
              {COMPANY_OVERVIEW.heading}
            </h2>
            <p className="font-body text-body-md lg:text-body-lg text-on-obsidian-elevated text-pretty leading-relaxed">
              {COMPANY_OVERVIEW.summary}
            </p>
            <div className="pt-4 border-t border-gold-accent/25 flex items-center gap-3 text-label-md font-label text-obsidian-muted">
              <span>مظلات سيارات</span>
              <span aria-hidden="true" className="text-gold-accent">·</span>
              <span>سواتر</span>
              <span aria-hidden="true" className="text-gold-accent">·</span>
              <span>برجولات وجلسات</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {COMPANY_STANDARDS.map((item) => (
              <div
                key={item.number}
                className="flex flex-col gap-3 pt-6 border-t border-gold-accent/25"
              >
                <span className="font-headline text-label-lg text-gold-bright tabular-nums">
                  {item.number}
                </span>
                <h3 className="font-headline text-headline-sm text-on-obsidian">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-on-obsidian-elevated/90 text-pretty">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
