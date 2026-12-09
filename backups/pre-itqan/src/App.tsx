import { useEffect, useRef, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { DetailModal, type ModalSelection } from './components/DetailModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';
import { NAV_ITEMS, SERVICES, type ServiceId } from './data/siteData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [modalSelection, setModalSelection] = useState<ModalSelection>(null);
  const [selectedService, setSelectedService] = useState<ServiceId>('car-shades');
  const [prefillDetails, setPrefillDetails] = useState<{ text: string; key: number }>({
    text: '',
    key: 0,
  });
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToQuoteForm = (serviceId?: ServiceId, note?: string) => {
    if (serviceId) {
      setSelectedService(serviceId);
    }
    if (note) {
      setPrefillDetails((prev) => ({ text: note, key: prev.key + 1 }));
    }
    const formContainer = document.getElementById('quote-form');
    if (formContainer) {
      formContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleFooterServiceSelect = (serviceId: ServiceId) => {
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const found = SERVICES.find((service) => service.id === serviceId);
    if (found) {
      setModalSelection({ type: 'service', item: found });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeSection={activeSection}
        onQuoteClick={() => scrollToQuoteForm()}
      />

      <main className="flex-1">
        <HeroSection onQuoteClick={() => scrollToQuoteForm()} />

        <ServicesSection
          onSelectService={(service) => setModalSelection({ type: 'service', item: service })}
        />

        <ProjectsSection
          onSelectProject={(project) => setModalSelection({ type: 'project', item: project })}
        />

        <WhyUsSection />

        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          prefill={prefillDetails}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer onSelectServiceId={handleFooterServiceSelect} />

      <FloatingWhatsApp />

      <DetailModal
        selection={modalSelection}
        onClose={() => setModalSelection(null)}
        onRequestQuote={(serviceId, note) => scrollToQuoteForm(serviceId, note)}
      />
    </div>
  );
}
