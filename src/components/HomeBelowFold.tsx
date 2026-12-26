import type { RefObject } from 'react';
import type { ProjectCategory, ProjectItem, ServiceId } from '../data/siteData';
import { ArticlesPreviewSection } from './ArticlesPreviewSection';
import { ContactSection } from './ContactSection';
import { FaqSection } from './FaqSection';
import { MotionProvider } from './MotionProvider';
import { ProjectGuideSection } from './ProjectGuideSection';
import { ProjectsSection } from './ProjectsSection';
import { ServicesSection } from './ServicesSection';
import { WhyUsSection } from './WhyUsSection';

interface HomeBelowFoldProps {
  activeProjectFilter: ProjectCategory;
  onFilterChange: (category: ProjectCategory) => void;
  onSelectProject: (project: ProjectItem, list: ProjectItem[], index: number) => void;
  onOpenServicePage: (serviceId: ServiceId) => void;
  onQuoteClick: () => void;
  onOpenArticlesHub: () => void;
  onOpenArticle: (slug: string) => void;
  selectedService: ServiceId;
  onServiceChange: (serviceId: ServiceId) => void;
  prefillDetails: { text: string; key: number };
  nameInputRef: RefObject<HTMLInputElement | null>;
}

export function HomeBelowFold({
  activeProjectFilter,
  onFilterChange,
  onSelectProject,
  onOpenServicePage,
  onQuoteClick,
  onOpenArticlesHub,
  onOpenArticle,
  selectedService,
  onServiceChange,
  prefillDetails,
  nameInputRef,
}: HomeBelowFoldProps) {
  return (
    <MotionProvider>
      <ServicesSection onOpenServicePage={onOpenServicePage} />

      <ProjectsSection
        activeFilter={activeProjectFilter}
        onFilterChange={onFilterChange}
        onSelectProject={onSelectProject}
      />

      <WhyUsSection />

      <ProjectGuideSection
        onQuoteClick={onQuoteClick}
        onOpenServicePage={onOpenServicePage}
      />

      <FaqSection />

      <ArticlesPreviewSection
        onOpenArticlesHub={onOpenArticlesHub}
        onOpenArticle={onOpenArticle}
      />

      <ContactSection
        selectedService={selectedService}
        onServiceChange={onServiceChange}
        prefill={prefillDetails}
        nameInputRef={nameInputRef}
      />
    </MotionProvider>
  );
}
