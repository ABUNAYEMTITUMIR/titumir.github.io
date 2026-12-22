import { ArrowUp } from 'lucide-react';
import { SITE_TITLE } from '../data/portfolioContent';
import type { PortfolioSection, PortfolioSectionId } from '../types/portfolio';

interface ContactFooterProps {
  section: PortfolioSection;
  isHighlighted: boolean;
  onNavigate: (sectionId: PortfolioSectionId) => void;
  inert?: boolean;
}

export function ContactFooter({
  section,
  isHighlighted,
  onNavigate,
  inert = false,
}: ContactFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      id={section.id}
      aria-labelledby={`${section.id}-heading`}
      inert={inert || undefined}
      className={`theme-surface-transition bg-canvas ${
        isHighlighted ? 'section-anchor-highlight' : ''
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-12 sm:px-8 md:pt-20 xl:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 text-xs text-ink-muted">
              <span className="font-mono tabular-nums">{section.index}</span>
              <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
            </div>

            <h2
              id={`${section.id}-heading`}
              className="mt-4 font-serif text-[clamp(1.75rem,2.6vw,2.3rem)] leading-[1.15] font-semibold tracking-[-0.015em] text-ink"
            >
              {section.title}
            </h2>
          </div>

          <div
            data-section-content={section.id}
            data-empty={section.entries.length === 0 ? 'true' : 'false'}
            className="min-h-[8rem] border-t border-hairline pt-6 lg:col-span-8 lg:pt-8"
          >
            {section.entries.length > 0 && (
              <div className="space-y-4">
                {section.entries.map((entry) => (
                  <div key={entry.id}>
                    <p className="text-sm font-medium text-ink">{entry.title}</p>
                    <p className="mt-0.5 text-sm text-ink-secondary">{entry.summary}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-muted tabular-nums">
            © {year} {SITE_TITLE}
          </p>

          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
