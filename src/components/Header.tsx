import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/siteData';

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
    <header className="sticky top-0 z-50 bg-obsidian text-on-obsidian border-b border-gold-accent/30">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin h-20 flex items-center justify-between gap-gutter-md">
        <a
          href="#hero"
          className="flex items-center gap-gutter-sm min-w-0 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright rounded"
        >
          <div
            className="w-10 h-10 rounded bg-obsidian-elevated border border-gold-accent flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 32 32"
              className="w-6 h-6 text-gold-bright"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 22L16 8L28 22" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 22H24" strokeLinecap="round" />
              <path d="M16 8V26" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-title-lg text-on-obsidian leading-none whitespace-nowrap">
              مدار الظل
            </span>
            <span className="font-body text-label-sm text-gold-bright whitespace-nowrap truncate">
              نصنع الظل.. ونرتقي بالجمال
            </span>
          </div>
        </a>

        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright rounded px-1 py-0.5 ${
                  isActive
                    ? 'text-gold-bright'
                    : 'text-on-obsidian-elevated hover:text-gold-bright'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#quote-form"
            onClick={handleQuoteCta}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-gold-bright text-on-gold-bright border border-gold-bright rounded font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-gold-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
          >
            <span>اطلب عرض سعر</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-obsidian-elevated text-on-obsidian border border-gold-accent/40 transition-colors duration-state-change ease-state-change hover:border-gold-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-bright"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-obsidian-elevated border-t border-gold-accent/20 px-gutter-md py-gutter-lg"
        >
          <nav aria-label="قائمة الجوال" className="flex flex-col gap-gutter-md">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`font-label text-label-lg py-1.5 transition-colors ${
                    isActive ? 'text-gold-bright' : 'text-on-obsidian-elevated hover:text-gold-bright'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#quote-form"
              onClick={handleQuoteCta}
              className="mt-2 inline-flex items-center justify-center px-gutter-lg py-3 bg-gold-bright text-on-gold-bright rounded font-label text-label-lg whitespace-nowrap"
            >
              <span>اطلب عرض سعر</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
