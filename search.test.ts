import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_SECTIONS } from '../data/portfolioContent';
import type { PortfolioSection } from '../types/portfolio';
import {
  countPublishedEntries,
  normalizeQuery,
  searchPortfolio,
  tokenizeQuery,
} from './search';

test('Phase 0 maintains exactly nine ordered sections and zero fabricated entries', () => {
  assert.equal(PORTFOLIO_SECTIONS.length, 9);
  assert.equal(countPublishedEntries(PORTFOLIO_SECTIONS), 0);
  assert.deepEqual(
    PORTFOLIO_SECTIONS.map((s) => s.title),
    [
      'Hero / Header',
      'About Me',
      'Academic Profile & Intellectual Development',
      'Projects, Research & Portfolio Showcase',
      'Leadership, Activities & Community Impact',
      'Honors, Awards & Recognition',
      'Writing, Publications & Intellectual Engagement',
      'Resume, Credentials & Supporting Evidence',
      'Contact & Professional Footer',
    ],
  );
});

test('normalizeQuery and tokenizeQuery handle punctuation and whitespace', () => {
  assert.equal(normalizeQuery('  Projects, & Research! '), 'projects research');
  assert.deepEqual(tokenizeQuery('  Projects, & Research! '), [
    'projects',
    'research',
  ]);
  assert.deepEqual(tokenizeQuery('   '), []);
});

test('empty or whitespace-only queries return no results', () => {
  assert.deepEqual(searchPortfolio(PORTFOLIO_SECTIONS, ''), []);
  assert.deepEqual(searchPortfolio(PORTFOLIO_SECTIONS, '   '), []);
});

test('partial and case-insensitive queries match section headings accurately', () => {
  const results = searchPortfolio(PORTFOLIO_SECTIONS, 'acad');
  assert.equal(results.length, 1);
  assert.equal(results[0].sectionId, 'academic-profile');
  assert.equal(results[0].kind, 'section');
});

test('multi-token queries narrow results correctly', () => {
  const results = searchPortfolio(PORTFOLIO_SECTIONS, 'writing engagement');
  assert.equal(results.length, 1);
  assert.equal(results[0].sectionId, 'writing-publications');
});

test('unmatched queries return empty array with no fabricated results', () => {
  assert.deepEqual(searchPortfolio(PORTFOLIO_SECTIONS, 'quantum physics'), []);
  assert.deepEqual(searchPortfolio(PORTFOLIO_SECTIONS, 'zzzzzz'), []);
});

test('section numeric index queries find the corresponding section', () => {
  const results = searchPortfolio(PORTFOLIO_SECTIONS, '06');
  assert.equal(results.length, 1);
  assert.equal(results[0].sectionId, 'honors-awards');
});

test('future populated entries are indexed and ranked by relevance', () => {
  const sample: readonly PortfolioSection[] = [
    {
      id: 'projects-research',
      index: '04',
      title: 'Projects, Research & Portfolio Showcase',
      entries: [
        {
          id: 'entry-1',
          title: 'Optics Bench Calibration',
          summary: 'Structured experimental measurements of refractive index.',
          keywords: ['optics', 'physics'],
        },
      ],
    },
  ];

  const results = searchPortfolio(sample, 'optics');
  assert.equal(results.length, 1);
  assert.equal(results[0].kind, 'entry');
  assert.equal(results[0].title, 'Optics Bench Calibration');
});
