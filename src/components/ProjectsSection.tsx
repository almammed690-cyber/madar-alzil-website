import { useState } from 'react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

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
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-secondary">معرض الأعمال</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              مشاريعنا السابقة
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="tablist"
            aria-label="تصفية المشاريع"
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
                  className={`px-gutter-lg py-2.5 rounded font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary ${
                    isSelected
                      ? 'bg-obsidian text-on-obsidian border border-obsidian'
                      : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl"
        >
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col hover:border-gold-accent transition-colors duration-state-change"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-right flex flex-col flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-obsidian">
                  <ResilientImage
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1 w-full">
                  <span className="font-label text-label-md text-light-secondary">
                    {project.categoryLabel}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {project.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-balance">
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
