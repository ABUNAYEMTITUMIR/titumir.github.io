import { ArrowDownRight } from 'lucide-react';
import { SITE_TITLE } from '../data/portfolioContent';
import type { PortfolioSection, PortfolioSectionId } from '../types/portfolio';

interface HeroSectionProps {
  section: PortfolioSection;
  allSections: readonly PortfolioSection[];
  isHighlighted: boolean;
  onNavigate: (sectionId: PortfolioSectionId) => void;
}

export function HeroSection({
  section,
  allSections,
  isHighlighted,
  onNavigate,
}: HeroSectionProps) {
  const followingSections = allSections.filter((item) => item.id !== 'hero');

  return (
    <section
      id={section.id}
      aria-labelledby="hero-section-heading"
      className={`theme-surface-transition flex flex-col justify-center border-b border-hairline bg-canvas lg:min-h-[calc(100svh-7.85rem)] ${
        isHighlighted ? 'section-anchor-highlight' : ''
      }`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-12 pb-14 sm:px-8 md:pt-16 md:pb-16 lg:py-20 xl:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Primary Identity Area */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex items-center gap-3 text-xs text-ink-muted">
                <span className="font-mono tabular-nums">{section.index}</span>
                <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
                <span>{section.title}</span>
              </div>

              <h1
                id="hero-section-heading"
                className="mt-6 font-serif text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.03] font-semibold tracking-[-0.025em] text-ink lg:mt-7"
              >
                {SITE_TITLE}
              </h1>
            </div>

            <div
              data-section-content={section.id}
              data-empty={section.entries.length === 0 ? 'true' : 'false'}
              className={
                section.entries.length === 0
                  ? 'mt-16 hidden min-h-[3.5rem] border-t border-hairline pt-6 lg:block'
                  : 'mt-10 border-t border-hairline pt-6 lg:mt-16'
              }
            >
              {section.entries.length > 0 && (
                <div className="space-y-4">
                  {section.entries.map((entry) => (
                    <article key={entry.id}>
                      <h2 className="font-serif text-xl font-semibold text-ink">
                        {entry.title}
                      </h2>
                      <p className="mt-1 max-w-prose text-[15px] leading-relaxed text-ink-secondary">
                        {entry.summary}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Architectural Contents Index */}
          <div className="lg:col-span-5 lg:border-l lg:border-hairline lg:pl-10">
            <nav aria-label="Portfolio contents index">
              <div className="border-b border-hairline pb-3">
                <span className="font-mono text-[11px] tracking-[0.06em] text-ink-muted uppercase">
                  02–09
                </span>
              </div>

              <ol className="divide-y divide-hairline">
                {followingSections.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate(item.id);
                      }}
                      className="group flex items-center justify-between gap-4 py-3.5 text-sm text-ink-secondary transition-colors duration-150 hover:text-accent"
                    >
                      <span className="flex min-w-0 items-baseline gap-3.5">
                        <span className="shrink-0 font-mono text-[11.5px] text-ink-muted tabular-nums transition-colors group-hover:text-accent">
                          {item.index}
                        </span>
                        <span className="text-[14.5px] leading-snug text-ink transition-colors group-hover:text-accent">
                          {item.title}
                        </span>
                      </span>
                      <ArrowDownRight
                        className="h-3.5 w-3.5 shrink-0 text-ink-muted opacity-40 transition-all duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-accent group-hover:opacity-100"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
