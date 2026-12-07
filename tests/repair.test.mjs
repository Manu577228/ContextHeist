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
  evaluateSnapshot,
  compareSnapshots
} from '../public/lib/repair-engine.mjs';

function workspace(notes) {
  return {
    title: 'Release handover',
    notes,

    lines: notes.split('\n').map((text,index) => ({
      number: index + 1,
      text
    })),

    checks: [
      {
        question: 'Environment?',
        expected: 'staging'
      },
      {
        question: 'Rollback?',
        expected: 'previous release'
      },
      {
        question: 'Owner?',
        expected: 'release manager'
      },
      {
        question: 'Validation?',
        expected: 'smoke tests'
      }
    ]
  };
}

test('baseline score is calculated correctly', () => {
  const snapshot = evaluateSnapshot(
    workspace('Deploy to staging.')
  );

  assert.equal(snapshot.score, 25);
  assert.equal(snapshot.passed, 1);
});

test('complete evidence produces full coverage', () => {
  const snapshot = evaluateSnapshot(
    workspace(
      'Use staging.\n' +
      'Restore previous release.\n' +
      'Contact release manager.\n' +
      'Run smoke tests.'
    )
  );

  assert.equal(snapshot.score, 100);
});

test('identifies recovered evidence', () => {
  const before = evaluateSnapshot(
    workspace('Use staging.')
  );

  const after = evaluateSnapshot(
    workspace(
      'Use staging.\nRestore previous release.'
    )
  );

  const result = compareSnapshots(before, after);

  assert.equal(result.recovered, 1);
  assert.equal(result.improvement, 25);
});

test('detects regressions', () => {
  const before = evaluateSnapshot(
    workspace('Use staging.')
  );

  const after = evaluateSnapshot(
    workspace('')
  );

  const result = compareSnapshots(before, after);

  assert.equal(result.regression, 1);
  assert.equal(result.improvement, -25);
});

test('unchanged documents retain evidence', () => {
  const snapshot = evaluateSnapshot(
    workspace('Use staging.')
  );

  const result = compareSnapshots(
    snapshot,
    snapshot
  );

  assert.equal(result.retained, 1);
  assert.equal(result.unresolved, 3);
  assert.equal(result.improvement, 0);
});

test('rejects removed evidence requirements', () => {
  const before = evaluateSnapshot(
    workspace('Use staging.')
  );

  const modified = workspace('Use staging.');

  modified.checks.pop();

  const after = evaluateSnapshot(modified);

  assert.throws(() => {
    compareSnapshots(before, after);
  });
});

test('rejects changed expected answers', () => {
  const before = evaluateSnapshot(
    workspace('Use staging.')
  );

  const modified = workspace('Use staging.');

  modified.checks[0].expected = 'production';

  const after = evaluateSnapshot(modified);

  assert.throws(() => {
    compareSnapshots(before, after);
  });
});

test('all comparison categories sum to total', () => {
  const before = evaluateSnapshot(
    workspace('Use staging.')
  );

  const after = evaluateSnapshot(
    workspace('Contact release manager.')
  );

  const result = compareSnapshots(before, after);

  assert.equal(
    result.recovered +
    result.retained +
    result.regression +
    result.unresolved,
    result.total
  );
});
