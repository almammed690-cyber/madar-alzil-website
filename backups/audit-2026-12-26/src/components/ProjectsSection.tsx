import { Expand } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/siteData';
import { filterProjectsByCategory, getProjectImagePositionClass } from '../utils/quoteUtils';
import { ResilientImage } from './ResilientImage';
import { ShowcaseImageFrame } from './ShowcaseImageFrame';

interface ProjectsSectionProps {
  activeFilter: ProjectCategory;
  onFilterChange: (category: ProjectCategory) => void;
  onSelectProject: (project: ProjectItem, list: ProjectItem[], index: number) => void;
}

const BATCH_EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectsSection({
  activeFilter,
  onFilterChange,
  onSelectProject,
}: ProjectsSectionProps) {
  const filteredProjects = filterProjectsByCategory(PROJECTS, activeFilter);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const delta = e.key === 'ArrowLeft' ? 1 : -1;
    const nextIndex = (currentIndex + delta + PROJECT_FILTERS.length) % PROJECT_FILTERS.length;
    const nextId = PROJECT_FILTERS[nextIndex].id;
    onFilterChange(nextId);
    document.getElementById(`project-tab-${nextId}`)?.focus();
  };

  return (
    <section
      id="projects"
      className="section-gold-wash-warm py-section-sm lg:py-section-lg border-y border-gold-accent/25 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-10">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="inline-flex items-center gap-2.5 font-label text-label-md text-light-secondary">
                <span
                  aria-hidden="true"
                  className="w-6 h-[1.5px] bg-gradient-to-l from-gold-accent to-gold-accent/20"
                />
                <span>معرض الأعمال</span>
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                نماذج من التصاميم والأعمال
              </h2>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              اضغط على أي مشروع لاستعراض تفاصيل الخامات والتنفيذ وتكبير الصور.
            </p>
          </div>

          <div
            className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 p-1.5 bg-[#FFFDF8] rounded-lg border-2 border-[#B48936] self-start max-w-full overflow-x-auto no-scrollbar shadow-[inset_0_1px_0_rgba(255,255,252,0.98),0_10px_24px_-8px_rgba(14,16,18,0.28),0_16px_32px_-12px_rgba(112,82,24,0.30)]"
            role="tablist"
            aria-label="تصفية معرض الأعمال حسب القسم"
          >
            {PROJECT_FILTERS.map((filter, index) => {
              const isSelected = activeFilter === filter.id;
              const count = filterProjectsByCategory(PROJECTS, filter.id).length;
              return (
                <button
                  key={filter.id}
                  id={`project-tab-${filter.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="projects-panel"
                  onClick={() => onFilterChange(filter.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-md font-label text-label-md whitespace-nowrap shrink-0 transition-all duration-state-change active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary cursor-pointer ${
                    isSelected
                      ? 'bg-obsidian text-on-obsidian shadow-xs'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  <span className="relative z-10">{filter.label}</span>
                  <span
                    className={`relative z-10 font-mono text-[12px] tabular-nums ${
                      isSelected ? 'text-gold-bright' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={activeFilter}
            id="projects-panel"
            role="tabpanel"
            aria-labelledby={`project-tab-${activeFilter}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: BATCH_EASE }}
            className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8"
          >
            {filteredProjects.map((project, index) => {
              const delayMs = (index % 2) * 75;

              return (
                <ShowcaseImageFrame
                  key={project.id}
                  delayMs={delayMs}
                  className="h-full"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project, filteredProjects, index)}
                    className="group relative text-right card-project-chocolate overflow-hidden flex flex-col flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#4B3022] cursor-pointer"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-obsidian border-b border-[#4B3022]/20">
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
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-obsidian/40 via-obsidian/10 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3.5 left-3.5 w-10 h-10 rounded-md glass-pill-control text-on-obsidian flex items-center justify-center opacity-85 lg:opacity-0 lg:scale-90 lg:group-hover:opacity-100 lg:group-hover:scale-100 group-hover:border-gold-bright group-hover:text-gold-bright transition-all duration-300"
                      >
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="p-5 lg:p-6 flex flex-col gap-2 flex-1 w-full">
                      <span className="font-label text-label-sm text-light-secondary">
                        {project.categoryLabel}
                      </span>
                      <h3 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-secondary transition-colors">
                        {project.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </button>
                </ShowcaseImageFrame>
              );
            })}
          </m.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
