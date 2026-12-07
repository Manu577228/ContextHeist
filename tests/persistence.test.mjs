/*
 * ╔═════════════════════════════════════════════════════════════════════════════════════╗
 * ║                                                                                     ║
 * ║  █   █  ███  █   █ █   █     ████  █   █  ███  ████   ███  ████  █   █  ███    ███  ║
 * ║  ██ ██ █   █ ██  █ █   █     █   █ █   █ █   █ █   █ █   █ █   █ █   █ █   █     █  ║
 * ║  █ █ █ █████ █ █ █ █   █     ████  █████ █████ ████  █████ █   █ █ █ █ █████     █  ║
 * ║  █   █ █   █ █  ██ █   █     █   █ █   █ █   █ █  █  █   █ █   █ ██ ██ █   █ █   █  ║
 * ║  █   █ █   █ █   █  ███      ████  █   █ █   █ █   █ █   █ ████  █   █ █   █  ███   ║
 * ║                                                                                     ║
 * ║  CONTEXTHEIST — Designed & Developed                                                ║
 * ║                                                                                     ║
 * ║  AUTHOR    : Manu Bharadwaj                                                         ║
 * ║  GITHUB    : https://github.com/Manu577228                                          ║
 * ║  YOUTUBE   : https://www.youtube.com/@code-with-Bharadwaj                           ║
 * ║  PORTFOLIO : https://manu-bharadwaj-portfolio.vercel.app/                           ║
 * ║                                                                                     ║
 * ║  © 2026 Manu Bharadwaj. All rights reserved.                                        ║
 * ║                                                                                     ║
 * ╚═════════════════════════════════════════════════════════════════════════════════════╝
 */

import test from 'node:test';
import assert from 'node:assert/strict';

import {
  rememberInvestigation,
  clearInvestigation,
  getMatchingInvestigation
} from '../public/lib/investigation-state.mjs';

import {
  validateVaultFindings
} from '../public/lib/vault-validator.mjs';

const source = {
  title: 'Release handover',
  notes: 'Deploy to staging.',
  contract: 'Environment? | staging'
};

test('matches investigation to original source', () => {
  rememberInvestigation(source, {
    findings: [{ title: 'Missing context' }]
  });

  assert.equal(
    getMatchingInvestigation(source).findings.length,
    1
  );
});

test('rejects stale investigation after notes change', () => {
  rememberInvestigation(source, { findings: [] });

  assert.equal(
    getMatchingInvestigation({
      ...source,
      notes: 'Deploy to production.'
    }),
    null
  );
});

test('rejects stale investigation after contract change', () => {
  rememberInvestigation(source, { findings: [] });

  assert.equal(
    getMatchingInvestigation({
      ...source,
      contract: 'Environment? | production'
    }),
    null
  );
});

test('clears previous investigation', () => {
  rememberInvestigation(source, { findings: [] });
  clearInvestigation();

  assert.equal(
    getMatchingInvestigation(source),
    null
  );
});

test('accepts exact saved citation', () => {
  const result = validateVaultFindings(
    source.notes,
    [{
      citations: [
        { line: 1, quote: 'Deploy to staging.' }
      ]
    }]
  );

  assert.equal(result.citationCount, 1);
  assert.equal(
    result.findings[0].evidenceStatus,
    'source_matched'
  );
});

test('rejects invented saved citation', () => {
  const result = validateVaultFindings(
    source.notes,
    [{
      citations: [
        { line: 1, quote: 'Deploy to production.' }
      ]
    }]
  );

  assert.equal(result.citationCount, 0);
});

test('rejects incorrect citation line', () => {
  const result = validateVaultFindings(
    'Deploy to staging.\nNotify the team.',
    [{
      citations: [
        { line: 2, quote: 'Deploy to staging.' }
      ]
    }]
  );

  assert.equal(result.citationCount, 0);
});

test('ignores duplicate citations', () => {
  const citation = {
    line: 1,
    quote: 'Deploy to staging.'
  };

  const result = validateVaultFindings(
    source.notes,
    [{ citations: [citation, citation] }]
  );

  assert.equal(result.citationCount, 1);
});
