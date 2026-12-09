import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';
import { BrandMark } from './Icons';

interface HeaderProps {
  activeSection: string;
  onQuoteClick: () => void;
}

export function Header({ activeSection, onQuoteClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleQuoteCta = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onQuoteClick();
  };

  return (
    <header className="sticky top-0 z-50 bg-obsidian/95 backdrop-blur-md text-on-obsidian border-b border-gold-accent/20">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin h-16 lg:h-20 flex items-center justify-between gap-8">
        <a
          href="#hero"
          className="inline-flex items-center gap-3 shrink-0 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-bright rounded-sm"
        >
          <span className="w-9 h-9 rounded-sm bg-obsidian-elevated border border-gold-accent/50 flex items-center justify-center text-gold-bright shrink-0">
            <BrandMark className="w-5 h-5" />
          </span>
          <span className="font-headline text-title-lg tracking-tight text-on-obsidian whitespace-nowrap shrink-0">
            مدار الظل
          </span>
        </a>

        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-2 font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-bright rounded-sm ${
                  isActive
                    ? 'text-gold-bright'
                    : 'text-on-obsidian-elevated/90 hover:text-on-obsidian'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-gold-bright transition-opacity duration-state-change ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#quote-form"
            onClick={handleQuoteCta}
            className="hidden lg:inline-flex items-center justify-center px-6 py-2.5 bg-gold-bright text-on-gold-bright rounded-sm font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change hover:bg-gold-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
          >
            اطلب عرض سعر
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm bg-obsidian-elevated text-on-obsidian border border-gold-accent/35 transition-colors duration-state-change hover:border-gold-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-obsidian-elevated border-t border-gold-accent/20 px-gutter-md py-6"
        >
          <nav aria-label="قائمة الجوال" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`font-label text-label-lg py-3 px-3 rounded-sm transition-colors ${
                    isActive
                      ? 'text-gold-bright bg-obsidian/60'
                      : 'text-on-obsidian-elevated hover:text-gold-bright'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#quote-form"
              onClick={handleQuoteCta}
              className="mt-4 inline-flex items-center justify-center px-6 py-3.5 bg-gold-bright text-on-gold-bright rounded-sm font-label text-label-lg whitespace-nowrap"
            >
              اطلب عرض سعر
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
