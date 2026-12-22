import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../types/portfolio';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
  className?: string;
}

export function ThemeToggle({ theme, onToggle, className = '' }: ThemeToggleProps) {
  const isDark = theme === 'dark';
  const nextLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={nextLabel}
      aria-pressed={isDark}
      title={nextLabel}
      className={`group relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-transparent text-ink-secondary transition-colors duration-150 hover:border-hairline hover:bg-surface-subtle hover:text-ink ${className}`}
    >
      <Sun
        className={`h-[18px] w-[18px] transition-all duration-200 ${
          isDark
            ? 'scale-100 rotate-0 opacity-100'
            : 'pointer-events-none absolute scale-75 -rotate-45 opacity-0'
        }`}
        strokeWidth={1.6}
        aria-hidden="true"
      />
      <Moon
        className={`h-[17px] w-[17px] transition-all duration-200 ${
          !isDark
            ? 'scale-100 rotate-0 opacity-100'
            : 'pointer-events-none absolute scale-75 rotate-45 opacity-0'
        }`}
        strokeWidth={1.6}
        aria-hidden="true"
      />
    </button>
  );
}
