import type { PortfolioSection, SearchResultItem } from '../types/portfolio';

export function normalizeQuery(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeQuery(input: string): string[] {
  const normalized = normalizeQuery(input);
  return normalized.length === 0 ? [] : normalized.split(' ');
}

function scoreFieldMatch(
  normalizedField: string,
  normalizedQuery: string,
  tokens: readonly string[],
  baseWeight: number,
): number {
  if (!normalizedField) return 0;
  if (normalizedField === normalizedQuery) return baseWeight + 50;
  if (normalizedField.startsWith(normalizedQuery)) return baseWeight + 30;
  if (normalizedField.includes(normalizedQuery)) return baseWeight + 20;

  const words = normalizedField.split(' ');
  let tokenMatches = 0;
  for (const token of tokens) {
    if (words.some((word) => word.startsWith(token))) {
      tokenMatches += 2;
    } else if (normalizedField.includes(token)) {
      tokenMatches += 1;
    }
  }
  return tokenMatches > 0 ? Math.min(baseWeight, tokenMatches * 6) : 0;
}

function allTokensMatch(haystack: string, tokens: readonly string[]): boolean {
  return tokens.every((token) => haystack.includes(token));
}

function buildExcerpt(text: string, maxLength = 128): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxLength) return trimmed;
  return `${trimmed.slice(0, maxLength - 1).trimEnd()}…`;
}

/**
 * Searches published portfolio sections and entries.
 * Operates strictly on supplied data; never synthesizes placeholder results.
 */
export function searchPortfolio(
  sections: readonly PortfolioSection[],
  rawQuery: string,
  limit = 12,
): SearchResultItem[] {
  const normalizedQuery = normalizeQuery(rawQuery);
  const tokens = tokenizeQuery(rawQuery);

  if (tokens.length === 0) {
    return [];
  }

  const results: SearchResultItem[] = [];

  for (const section of sections) {
    const normalizedTitle = normalizeQuery(section.title);
    const sectionHaystack = `${section.index} ${normalizedTitle}`;

    if (allTokensMatch(sectionHaystack, tokens)) {
      const score =
        scoreFieldMatch(normalizedTitle, normalizedQuery, tokens, 60) +
        (section.index === normalizedQuery ? 25 : 0);

      results.push({
        id: `section-${section.id}`,
        sectionId: section.id,
        sectionIndex: section.index,
        sectionTitle: section.title,
        title: section.title,
        kind: 'section',
        excerpt: `Section ${section.index}`,
        score,
      });
    }

    for (const entry of section.entries) {
      const entryTitle = normalizeQuery(entry.title);
      const entrySummary = normalizeQuery(entry.summary);
      const entryMeta = normalizeQuery(
        [
          entry.organization ?? '',
          entry.category ?? '',
          entry.dateLabel ?? '',
          ...(entry.keywords ?? []),
        ].join(' '),
      );
      const entryHaystack = `${section.index} ${normalizedTitle} ${entryTitle} ${entrySummary} ${entryMeta}`;

      if (!allTokensMatch(entryHaystack, tokens)) {
        continue;
      }

      const score =
        scoreFieldMatch(entryTitle, normalizedQuery, tokens, 70) +
        scoreFieldMatch(entrySummary, normalizedQuery, tokens, 35) +
        scoreFieldMatch(entryMeta, normalizedQuery, tokens, 25);

      results.push({
        id: `entry-${section.id}-${entry.id}`,
        sectionId: section.id,
        sectionIndex: section.index,
        sectionTitle: section.title,
        title: entry.title,
        kind: 'entry',
        excerpt: buildExcerpt(entry.summary),
        score,
      });
    }
  }

  return results
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (a.sectionIndex !== b.sectionIndex) {
        return a.sectionIndex.localeCompare(b.sectionIndex);
      }
      if (a.kind !== b.kind) {
        return a.kind === 'section' ? -1 : 1;
      }
      return a.title.localeCompare(b.title);
    })
    .slice(0, Math.max(1, limit));
}

export function countPublishedEntries(
  sections: readonly PortfolioSection[],
): number {
  let total = 0;
  for (const section of sections) {
    total += section.entries.length;
  }
  return total;
}
