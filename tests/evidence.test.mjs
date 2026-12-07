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
  normalize,
  matchingEvidence,
  verifyAttempt
} from '../public/lib/evidence.mjs';

test('normalizes case and whitespace', () => {
  assert.equal(
    normalize('  STAGING   Environment  '),
    'staging environment'
  );
});

test('finds supporting evidence', () => {
  const lines = [
    { number: 1, text: 'Review deployment.' },
    { number: 2, text: 'Use staging environment.' }
  ];

  assert.equal(
    matchingEvidence(lines, 'staging environment')[0].number,
    2
  );
});

test('blank expected evidence never matches', () => {
  assert.equal(
    matchingEvidence([{ text: 'Example' }], '').length,
    0
  );
});

test('correct answer and citation pass', () => {
  const result = verifyAttempt(
    'Use staging environment',
    'staging environment',
    { text: 'Validate in staging environment' }
  );

  assert.equal(result.passed, true);
});

test('correct answer without citation fails', () => {
  const result = verifyAttempt(
    'staging environment',
    'staging environment',
    null
  );

  assert.equal(result.passed, false);
});

test('incorrect supporting citation fails', () => {
  const result = verifyAttempt(
    'staging environment',
    'staging environment',
    { text: 'Contact release manager' }
  );

  assert.equal(result.passed, false);
});

test('empty requirement cannot pass', () => {
  const result = verifyAttempt(
    'anything',
    '',
    { text: 'anything' }
  );

  assert.equal(result.passed, false);
});
