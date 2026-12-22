import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SITE_TITLE } from '../data/portfolioContent';
import type { PortfolioSection, PortfolioSectionId, ThemeMode } from '../types/portfolio';
import { MobileMenuDrawer } from './MobileMenuDrawer';
import { SearchBar } from './SearchBar';
import { ThemeToggle } from './ThemeToggle';

interface SiteHeaderProps {
  sections: readonly PortfolioSection[];
  activeSectionId: PortfolioSectionId;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (sectionId: PortfolioSectionId) => void;
  onMenuOpenChange?: (isOpen: boolean) => void;
}

export function SiteHeader({
  sections,
  activeSectionId,
  theme,
  onToggleTheme,
  onNavigate,
  onMenuOpenChange,
}: SiteHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    onMenuOpenChange?.(isMobileMenuOpen);
  }, [isMobileMenuOpen, onMenuOpenChange]);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      const next = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(next);
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const handleResize = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMobileMenuOpen(false);
        setIsMobileSearchOpen(false);
      }
    };
    media.addEventListener('change', handleResize);
    return () => media.removeEventListener('change', handleResize);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileSearchOpen(false);
    setIsMobileMenuOpen((prev) => !prev);
  };

  const toggleMobileSearch = () => {
    setIsMobileMenuOpen(false);
    setIsMobileSearchOpen((prev) => !prev);
  };

  return (
    <>
      <header className="theme-surface-transition sticky top-0 z-50 border-b border-hairline bg-header backdrop-blur-md">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:text-[#111214]"
        >
          Skip to main content
        </a>

        {/* Desktop Header */}
        <div className="hidden lg:block">
          <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-8 px-8 xl:px-12">
            <a
              href="#hero"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('hero');
              }}
              className="whitespace-nowrap shrink-0 font-serif text-[1.375rem] font-semibold tracking-[-0.01em] text-ink transition-colors hover:text-accent"
            >
              {SITE_TITLE}
            </a>

            <div className="flex shrink-0 items-center gap-2.5">
              <SearchBar
                sections={sections}
                onNavigate={onNavigate}
                variant="desktop"
              />
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            </div>
          </div>

          <div className="border-t border-hairline">
            <nav
              aria-label="Primary portfolio sections"
              className="mx-auto max-w-[1440px] px-6 py-2 xl:px-12"
            >
              <ol className="flex flex-wrap items-center gap-x-4 gap-y-1 xl:gap-x-6 xl:gap-y-1.5">
                {sections.map((section) => {
                  const isActive = section.id === activeSectionId;
                  return (
                    <li key={section.id} className="shrink-0">
                      <a
                        href={`#${section.id}`}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={(event) => {
                          event.preventDefault();
                          onNavigate(section.id);
                        }}
                        className={`nav-link-underline inline-flex items-baseline gap-1.5 whitespace-nowrap py-0.5 text-[11px] tracking-[0.005em] transition-colors duration-150 xl:text-[12px] ${
                          isActive
                            ? 'font-semibold text-accent'
                            : 'font-normal text-ink-secondary hover:text-ink'
                        }`}
                      >
                        <span className="font-mono text-[10px] text-ink-muted tabular-nums xl:text-[10.5px]">
                          {section.index}
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>
        </div>

        {/* Smartphone & Tablet Header */}
        <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-1 px-2 min-[390px]:px-3 sm:px-6 lg:hidden">
          <div className="flex items-center justify-start">
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={toggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm text-ink transition-colors hover:bg-surface-subtle min-[390px]:h-11 min-[390px]:w-11"
            >
              <span className="sr-only">
                {isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              </span>
              <span
                aria-hidden="true"
                className="relative block h-4 w-[18px]"
              >
                <span
                  className={`absolute left-0 block h-[1.5px] w-full bg-current transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isMobileMenuOpen ? 'top-[7px] rotate-45' : 'top-[1px] rotate-0'
                  }`}
                />
                <span
                  className={`absolute top-[7px] left-0 block h-[1.5px] w-full bg-current transition-opacity duration-150 ${
                    isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[1.5px] w-full bg-current transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isMobileMenuOpen ? 'top-[7px] -rotate-45' : 'top-[13px] rotate-0'
                  }`}
                />
              </span>
            </button>
          </div>

          <a
            href="#hero"
            onClick={(event) => {
              event.preventDefault();
              setIsMobileMenuOpen(false);
              setIsMobileSearchOpen(false);
              onNavigate('hero');
            }}
            className="whitespace-nowrap text-center font-serif text-[15px] font-semibold tracking-[-0.01em] text-ink min-[360px]:text-[16px] min-[390px]:text-[17.5px] sm:text-[19px]"
          >
            {SITE_TITLE}
          </a>

          <div className="flex items-center justify-end gap-0.5 min-[390px]:gap-1">
            <button
              type="button"
              onClick={toggleMobileSearch}
              aria-expanded={isMobileSearchOpen}
              aria-controls="mobile-search-panel"
              aria-label={isMobileSearchOpen ? 'Close search' : 'Open search'}
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm transition-colors min-[390px]:h-11 min-[390px]:w-11 ${
                isMobileSearchOpen
                  ? 'bg-accent-subtle text-accent'
                  : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink'
              }`}
            >
              {isMobileSearchOpen ? (
                <X className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Search className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>
            <ThemeToggle
              theme={theme}
              onToggle={onToggleTheme}
              className="min-[390px]:h-11 min-[390px]:w-11"
            />
          </div>
        </div>

        {/* Mobile Search Panel */}
        {isMobileSearchOpen && (
          <div
            id="mobile-search-panel"
            className="border-t border-hairline bg-canvas px-4 py-3 lg:hidden"
          >
            <SearchBar
              sections={sections}
              onNavigate={onNavigate}
              variant="mobile"
              isOpen={isMobileSearchOpen}
              onClose={() => setIsMobileSearchOpen(false)}
            />
          </div>
        )}

        {/* Restrained Reading Progress Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 -bottom-[1px] left-0 h-[1.5px] overflow-hidden"
        >
          <div
            className="h-full w-full origin-left bg-accent transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      <MobileMenuDrawer
        isOpen={isMobileMenuOpen}
        sections={sections}
        activeSectionId={activeSectionId}
        onNavigate={onNavigate}
        onClose={() => setIsMobileMenuOpen(false)}
        triggerRef={menuTriggerRef}
      />
    </>
  );
}
