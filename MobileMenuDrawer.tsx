import { useEffect, useRef } from 'react';
import { SITE_TITLE } from '../data/portfolioContent';
import type { PortfolioSection, PortfolioSectionId } from '../types/portfolio';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  sections: readonly PortfolioSection[];
  activeSectionId: PortfolioSectionId;
  onNavigate: (sectionId: PortfolioSectionId) => void;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileMenuDrawer({
  isOpen,
  sections,
  activeSectionId,
  onNavigate,
  onClose,
  triggerRef,
}: MobileMenuDrawerProps) {
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const timer = window.setTimeout(() => {
        firstLinkRef.current?.focus();
      }, 60);

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
          return;
        }

        if (event.key === 'Tab' && drawerRef.current) {
          const focusable: HTMLElement[] = [];
          if (triggerRef.current) {
            focusable.push(triggerRef.current);
          }
          drawerRef.current
            .querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            )
            .forEach((node) => focusable.push(node));

          if (focusable.length === 0) return;

          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          const current = document.activeElement as HTMLElement | null;

          if (event.shiftKey) {
            if (current === first || !focusable.includes(current as HTMLElement)) {
              event.preventDefault();
              last.focus();
            }
          } else if (current === last || !focusable.includes(current as HTMLElement)) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = previousOverflow;
        document.removeEventListener('keydown', handleKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
    return undefined;
  }, [isOpen, onClose, triggerRef]);

  return (
    <div
      className={`fixed inset-0 top-14 z-40 lg:hidden ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      <div
        onClick={onClose}
        className={`drawer-backdrop absolute inset-0 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div
        ref={drawerRef}
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={`${SITE_TITLE} sections`}
        className={`drawer-panel theme-surface-transition relative flex h-full w-full max-w-[22rem] flex-col border-r border-hairline bg-canvas ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-hairline px-5 py-3.5">
          <p className="text-xs font-medium text-ink-muted">
            Sections
          </p>
        </div>

        <nav
          aria-label="Mobile section navigation"
          className="flex-1 overflow-y-auto px-3 py-3"
        >
          <ol className="divide-y divide-hairline">
            {sections.map((section, index) => {
              const isActive = section.id === activeSectionId;
              return (
                <li key={section.id}>
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={`#${section.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      onClose();
                      onNavigate(section.id);
                    }}
                    className={`flex min-h-[48px] items-start gap-3.5 px-2.5 py-3 text-[15px] leading-snug transition-colors duration-150 ${
                      isActive
                        ? 'bg-accent-subtle font-medium text-accent'
                        : 'text-ink hover:bg-surface-subtle'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0 font-mono text-xs text-ink-muted tabular-nums">
                      {section.index}
                    </span>
                    <span className="flex-1">{section.title}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="border-t border-hairline px-5 py-4">
          <p className="font-serif text-sm font-semibold text-ink">
            {SITE_TITLE}
          </p>
        </div>
      </div>
    </div>
  );
}
