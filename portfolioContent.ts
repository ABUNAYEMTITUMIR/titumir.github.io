import type { PortfolioSection } from '../types/portfolio';

export const SITE_TITLE = "TITUMIR's Portfolio";

/**
 * Phase 0 structural architecture.
 * All nine primary sections maintain their exact titles and sequence.
 * Content arrays remain intentionally empty until verified material is provided
 * and approved section by section in subsequent development phases.
 */
export const PORTFOLIO_SECTIONS: readonly PortfolioSection[] = [
  {
    id: 'hero',
    index: '01',
    title: 'Hero / Header',
    entries: [],
  },
  {
    id: 'about-me',
    index: '02',
    title: 'About Me',
    entries: [],
  },
  {
    id: 'academic-profile',
    index: '03',
    title: 'Academic Profile & Intellectual Development',
    entries: [],
  },
  {
    id: 'projects-research',
    index: '04',
    title: 'Projects, Research & Portfolio Showcase',
    entries: [],
  },
  {
    id: 'leadership-activities',
    index: '05',
    title: 'Leadership, Activities & Community Impact',
    entries: [],
  },
  {
    id: 'honors-awards',
    index: '06',
    title: 'Honors, Awards & Recognition',
    entries: [],
  },
  {
    id: 'writing-publications',
    index: '07',
    title: 'Writing, Publications & Intellectual Engagement',
    entries: [],
  },
  {
    id: 'resume-credentials',
    index: '08',
    title: 'Resume, Credentials & Supporting Evidence',
    entries: [],
  },
  {
    id: 'contact-footer',
    index: '09',
    title: 'Contact & Professional Footer',
    entries: [],
  },
] as const;
