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
  validateRequest,
  validateFindings
} from '../public/lib/intelligence-validator.mjs';

const notes =
  'Use the staging environment.\n' +
  'Contact the release manager.';

function finding(citations) {
  return {
    summary: 'Test investigation',
    findings: [{
      title: 'Release process',
      severity: 'high',
      category: 'ownership',
      citations
    }]
  };
}

test('accepts valid investigation input', () => {
  const data = validateRequest({
    title: 'Release',
    notes
  });

  assert.equal(data.title, 'Release');
});

test('rejects insufficient context', () => {
  assert.throws(() => {
    validateRequest({ notes: 'Short' });
  });
});

test('rejects oversized documents', () => {
  assert.throws(() => {
    validateRequest({ notes: 'a'.repeat(24001) });
  });
});

test('accepts exact source quotation', () => {
  const result = validateFindings(
    finding([{
      line: 1,
      quote: 'staging environment'
    }]),
    notes
  );

  assert.equal(result.verifiedCitations, 1);
  assert.equal(
    result.findings[0].evidenceStatus,
    'source_matched'
  );
});

test('rejects invented quotation', () => {
  const result = validateFindings(
    finding([{
      line: 1,
      quote: 'production environment'
    }]),
    notes
  );

  assert.equal(result.verifiedCitations, 0);
});

test('rejects quote attributed to wrong line', () => {
  const result = validateFindings(
    finding([{
      line: 2,
      quote: 'staging environment'
    }]),
    notes
  );

  assert.equal(result.verifiedCitations, 0);
});

test('rejects out-of-range citation', () => {
  const result = validateFindings(
    finding([{ line: 99, quote: 'staging' }]),
    notes
  );

  assert.equal(result.verifiedCitations, 0);
});

test('uncited findings require review', () => {
  const result = validateFindings(
    finding([]),
    notes
  );

  assert.equal(
    result.findings[0].evidenceStatus,
    'requires_review'
  );
});

test('rejects malformed AI result', () => {
  assert.throws(() => validateFindings({}, notes));
});
