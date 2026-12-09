import { useState } from 'react';
import { ArrowUpLeft } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/siteData';
import { filterProjectsByCategory } from '../utils/quoteUtils';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects = filterProjectsByCategory(PROJECTS, activeFilter);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const delta = e.key === 'ArrowLeft' ? 1 : -1;
    const nextIndex = (currentIndex + delta + PROJECT_FILTERS.length) % PROJECT_FILTERS.length;
    setActiveFilter(PROJECT_FILTERS[nextIndex].id);
  };

  return (
    <section
      id="projects"
      className="bg-light-surface-container-low py-section-sm lg:py-section-lg border-y border-light-outline-variant scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-md text-light-secondary">معرض الأعمال</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              نماذج مختارة من الأعمال المنفذة
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-light-surface-container rounded-sm border border-light-outline-variant self-start lg:self-auto"
            role="tablist"
            aria-label="تصفية معرض الأعمال"
          >
            {PROJECT_FILTERS.map((filter, index) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  id={`project-tab-${filter.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="projects-panel"
                  onClick={() => setActiveFilter(filter.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`px-4 py-2.5 rounded-sm font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary cursor-pointer ${
                    isSelected
                      ? 'bg-obsidian text-on-obsidian'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="projects-panel"
          role="tabpanel"
          aria-labelledby={`project-tab-${activeFilter}`}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
        >
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col transition-colors duration-state-change hover:border-gold-accent"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-right flex flex-col flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-secondary cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian">
                  <ResilientImage
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 lg:p-7 flex flex-col gap-2.5 flex-1 w-full">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-label text-label-md text-light-secondary">
                      {project.categoryLabel}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant group-hover:text-light-secondary transition-colors whitespace-nowrap shrink-0"
                      aria-hidden="true"
                    >
                      <span>التفاصيل</span>
                      <ArrowUpLeft className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <h3 className="font-headline text-headline-sm lg:text-headline-md text-light-on-surface group-hover:text-light-secondary transition-colors">
                    {project.title}
                  </h3>

                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {project.description}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
