export type ThemeMode = 'light' | 'dark';

export type PortfolioSectionId =
  | 'hero'
  | 'about-me'
  | 'academic-profile'
  | 'projects-research'
  | 'leadership-activities'
  | 'honors-awards'
  | 'writing-publications'
  | 'resume-credentials'
  | 'contact-footer';

export type EvidenceVerificationStatus =
  | 'verified'
  | 'user-evidence'
  | 'awaiting-confirmation'
  | 'unverified';

export interface EvidenceRecord {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  sourceUrl?: string;
  status: EvidenceVerificationStatus;
  sectionId: PortfolioSectionId;
}

export interface PortfolioEntry {
  id: string;
  title: string;
  summary: string;
  dateLabel?: string;
  organization?: string;
  category?: string;
  keywords?: readonly string[];
  evidence?: readonly EvidenceRecord[];
}

export interface PortfolioSection {
  readonly id: PortfolioSectionId;
  readonly index: string;
  readonly title: string;
  readonly entries: readonly PortfolioEntry[];
}

export interface SearchResultItem {
  readonly id: string;
  readonly sectionId: PortfolioSectionId;
  readonly sectionIndex: string;
  readonly sectionTitle: string;
  readonly title: string;
  readonly kind: 'section' | 'entry';
  readonly excerpt: string;
  readonly score: number;
}
