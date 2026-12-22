import { useCallback, useEffect, useRef, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { PortfolioSectionFrame } from './components/PortfolioSectionFrame';
import { SiteHeader } from './components/SiteHeader';
import { PORTFOLIO_SECTIONS } from './data/portfolioContent';
import type { PortfolioSectionId, ThemeMode } from './types/portfolio';
import {
  THEME_STORAGE_KEY,
  getNextTheme,
  resolveInitialTheme,
} from './utils/theme';

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  let saved: string | null = null;
  try {
    saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    saved = null;
  }
  const prefersDark =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  return resolveInitialTheme(saved, prefersDark);
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [activeSectionId, setActiveSectionId] =
    useState<PortfolioSectionId>('hero');
  const [highlightedSectionId, setHighlightedSectionId] =
    useState<PortfolioSectionId | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const handleSystemChange = (event: MediaQueryListEvent) => {
      try {
        const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') return;
      } catch {
        // Ignore storage access errors and follow system setting.
      }
      setTheme(event.matches ? 'dark' : 'light');
    };

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', handleSystemChange);
    return () => media.removeEventListener('change', handleSystemChange);
  }, []);

  useEffect(() => {
    const ids = PORTFOLIO_SECTIONS.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        }

        let bestId: PortfolioSectionId | null = null;
        let bestRatio = 0;

        for (const id of ids) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSectionId(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const initialHash = window.location.hash.replace(/^#/, '');
    if (
      initialHash &&
      PORTFOLIO_SECTIONS.some((section) => section.id === initialHash)
    ) {
      setActiveSectionId(initialHash as PortfolioSectionId);
    }

    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = getNextTheme(current);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Storage may be unavailable; theme still updates in memory.
      }
      return next;
    });
  }, []);

  const handleNavigate = useCallback((sectionId: PortfolioSectionId) => {
    setActiveSectionId(sectionId);
    setHighlightedSectionId(sectionId);

    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedSectionId((current) =>
        current === sectionId ? null : current,
      );
    }, 1700);

    const target = document.getElementById(sectionId);
    if (target) {
      const prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }

    if (window.location.hash !== `#${sectionId}`) {
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  }, []);

  const heroSection = PORTFOLIO_SECTIONS[0];
  const bodySections = PORTFOLIO_SECTIONS.slice(1, 8);
  const footerSection = PORTFOLIO_SECTIONS[8];

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SiteHeader
        sections={PORTFOLIO_SECTIONS}
        activeSectionId={activeSectionId}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
        onMenuOpenChange={setIsMobileMenuOpen}
      />

      <main
        id="main-content"
        inert={isMobileMenuOpen || undefined}
      >
        <HeroSection
          section={heroSection}
          allSections={PORTFOLIO_SECTIONS}
          isHighlighted={highlightedSectionId === heroSection.id}
          onNavigate={handleNavigate}
        />

        {bodySections.map((section, idx) => (
          <PortfolioSectionFrame
            key={section.id}
            section={section}
            bandIndex={idx}
            isHighlighted={highlightedSectionId === section.id}
          />
        ))}
      </main>

      <ContactFooter
        section={footerSection}
        isHighlighted={highlightedSectionId === footerSection.id}
        onNavigate={handleNavigate}
        inert={isMobileMenuOpen}
      />
    </div>
  );
}
