import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { CornerDownLeft, Search, X } from 'lucide-react';
import type { PortfolioSection, PortfolioSectionId, SearchResultItem } from '../types/portfolio';
import { searchPortfolio } from '../utils/search';

interface SearchBarProps {
  sections: readonly PortfolioSection[];
  onNavigate: (sectionId: PortfolioSectionId) => void;
  variant: 'desktop' | 'mobile';
  isOpen?: boolean;
  onClose?: () => void;
}

export function SearchBar({
  sections,
  onNavigate,
  variant,
  isOpen = true,
  onClose,
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const inputId = useId();

  const results = useMemo(
    () => searchPortfolio(sections, query),
    [sections, query],
  );

  const hasQuery = query.trim().length > 0;
  const showResults = variant === 'mobile' ? hasQuery : hasQuery && isFocused;

  useEffect(() => {
    setActiveIndex(results.length > 0 ? 0 : -1);
  }, [results]);

  useEffect(() => {
    if (variant === 'mobile' && isOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [variant, isOpen]);

  useEffect(() => {
    if (variant !== 'desktop') return undefined;

    const handleGlobalKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
        setIsFocused(true);
        return;
      }

      if (event.key === '/' && !isTextEditingElement(document.activeElement)) {
        const desktopContainer = containerRef.current;
        if (desktopContainer && desktopContainer.offsetParent !== null) {
          event.preventDefault();
          inputRef.current?.focus();
          setIsFocused(true);
        }
      }
    };

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsFocused(false);
      }
    };

    document.addEventListener('keydown', handleGlobalKeyDown);
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('keydown', handleGlobalKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [variant]);

  const handleSelect = (item: SearchResultItem) => {
    onNavigate(item.sectionId);
    setQuery('');
    setIsFocused(false);
    setActiveIndex(-1);
    inputRef.current?.blur();
    onClose?.();
  };

  const handleClear = () => {
    setQuery('');
    setActiveIndex(-1);
    inputRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      if (hasQuery) {
        event.preventDefault();
        setQuery('');
        setActiveIndex(-1);
      } else {
        setIsFocused(false);
        inputRef.current?.blur();
        onClose?.();
      }
      return;
    }

    if (!showResults || results.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (event.key === 'Enter' && activeIndex >= 0 && results[activeIndex]) {
      event.preventDefault();
      handleSelect(results[activeIndex]);
    }
  };

  const renderResults = () => (
    <div
      id={listboxId}
      role="listbox"
      aria-label="Search results"
      className={
        variant === 'desktop'
          ? 'popover-panel absolute top-full right-0 z-50 mt-2 w-[26rem] max-w-[90vw] overflow-hidden rounded-sm border border-hairline-strong bg-surface'
          : 'mt-2 overflow-hidden rounded-sm border border-hairline-strong bg-surface'
      }
    >
      {results.length > 0 ? (
        <ul className="max-h-80 divide-y divide-hairline overflow-y-auto" role="presentation">
          {results.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li key={item.id} role="presentation">
                <button
                  type="button"
                  role="option"
                  id={`${listboxId}-option-${idx}`}
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => handleSelect(item)}
                  className={`flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors duration-150 ${
                    isActive
                      ? 'bg-accent-subtle text-ink'
                      : 'text-ink hover:bg-surface-subtle'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2.5">
                      <span className="shrink-0 font-mono text-[11px] text-ink-muted tabular-nums">
                        {item.sectionIndex}
                      </span>
                      <span className="text-[13.5px] leading-snug font-medium text-ink">
                        {item.title}
                      </span>
                    </div>
                    <p className="mt-1 pl-[1.65rem] text-xs leading-relaxed text-ink-muted">
                      {item.kind === 'section'
                        ? item.excerpt
                        : `${item.sectionTitle} — ${item.excerpt}`}
                    </p>
                  </div>
                  <CornerDownLeft
                    className={`mt-1 h-3.5 w-3.5 shrink-0 text-accent transition-opacity ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="px-4 py-5 text-sm text-ink-secondary" role="status">
          No matching sections or published entries for{' '}
          <span className="font-medium text-ink">“{query.trim()}”</span>.
        </div>
      )}
    </div>
  );

  return (
    <div ref={containerRef} className={variant === 'desktop' ? 'relative w-56 xl:w-64' : 'w-full'}>
      <label htmlFor={inputId} className="sr-only">
        Search portfolio
      </label>
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3 h-4 w-4 text-ink-muted"
          strokeWidth={1.6}
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search portfolio"
          autoComplete="off"
          spellCheck={false}
          role="combobox"
          aria-expanded={showResults}
          aria-controls={showResults ? listboxId : undefined}
          aria-activedescendant={
            showResults && activeIndex >= 0
              ? `${listboxId}-option-${activeIndex}`
              : undefined
          }
          className={`w-full rounded-sm border border-hairline bg-surface pl-9 text-ink placeholder:text-ink-muted transition-colors duration-150 focus:border-accent focus:outline-none [&::-webkit-search-cancel-button]:hidden ${
            variant === 'desktop'
              ? 'h-9 pr-8 text-[13px]'
              : 'h-11 pr-10 text-base'
          }`}
        />
        {hasQuery && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className={`absolute right-1 inline-flex items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink ${
              variant === 'desktop' ? 'h-7 w-7' : 'h-9 w-9'
            }`}
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          </button>
        )}
      </div>

      {showResults && renderResults()}
    </div>
  );
}

function isTextEditingElement(element: Element | null): boolean {
  if (!element) return false;
  const tag = element.tagName.toLowerCase();
  return (
    tag === 'input' ||
    tag === 'textarea' ||
    tag === 'select' ||
    (element as HTMLElement).isContentEditable
  );
}
