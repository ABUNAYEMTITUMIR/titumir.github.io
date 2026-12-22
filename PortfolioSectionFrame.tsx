import type { PortfolioSection } from '../types/portfolio';

interface PortfolioSectionFrameProps {
  section: PortfolioSection;
  bandIndex: number;
  isHighlighted: boolean;
}

export function PortfolioSectionFrame({
  section,
  bandIndex,
  isHighlighted,
}: PortfolioSectionFrameProps) {
  const isSubtleBand = bandIndex % 2 === 0;
  const headingId = `${section.id}-heading`;

  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className={`theme-surface-transition border-b border-hairline ${
        isSubtleBand ? 'bg-surface-subtle' : 'bg-canvas'
      } ${isHighlighted ? 'section-anchor-highlight' : ''}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-20 lg:py-24 xl:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 text-xs text-ink-muted">
              <span className="font-mono tabular-nums">{section.index}</span>
              <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
            </div>

            <h2
              id={headingId}
              className="mt-4 font-serif text-[clamp(1.75rem,2.8vw,2.45rem)] leading-[1.15] font-semibold tracking-[-0.015em] text-ink"
            >
              {section.title}
            </h2>
          </div>

          <div
            data-section-content={section.id}
            data-empty={section.entries.length === 0 ? 'true' : 'false'}
            className="min-h-[11rem] border-t border-hairline pt-6 sm:min-h-[13rem] lg:col-span-8 lg:min-h-[14rem] lg:border-t lg:pt-8"
          >
            {section.entries.length > 0 && (
              <div className="divide-y divide-hairline">
                {section.entries.map((entry) => (
                  <article key={entry.id} className="py-6 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl font-semibold text-ink">
                        {entry.title}
                      </h3>
                      {(entry.organization || entry.dateLabel) && (
                        <div className="flex items-center gap-2 text-xs text-ink-muted tabular-nums">
                          {entry.organization && <span>{entry.organization}</span>}
                          {entry.organization && entry.dateLabel && (
                            <span aria-hidden="true">·</span>
                          )}
                          {entry.dateLabel && <span>{entry.dateLabel}</span>}
                        </div>
                      )}
                    </div>
                    <p className="mt-2 max-w-[70ch] text-[15px] leading-[1.68] text-ink-secondary">
                      {entry.summary}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
