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

import {
  matchingEvidence,
  normalize
} from './evidence.mjs';

export function evaluateSnapshot(workspace) {
  if (!workspace || !Array.isArray(workspace.checks)) {
    throw new Error('Invalid workspace.');
  }

  if (!workspace.checks.length) {
    throw new Error('No evidence requirements available.');
  }

  const results = workspace.checks.map(check => {
    if (!normalize(check.expected)) {
      throw new Error('Empty evidence requirement.');
    }

    const evidence = matchingEvidence(
      workspace.lines,
      check.expected
    );

    return {
      question: check.question,
      expected: check.expected,
      passed: evidence.length > 0,
      evidence
    };
  });

  const passed = results.filter(
    item => item.passed
  ).length;

  return {
    title: workspace.title,
    notes: workspace.notes,
    total: results.length,
    passed,
    score: Math.round(
      passed / results.length * 100
    ),
    results,
    capturedAt: new Date().toISOString()
  };
}

export function compareSnapshots(before, after) {
  if (
    !before?.results?.length ||
    !after?.results?.length
  ) {
    throw new Error('Both snapshots are required.');
  }

  if (before.results.length !== after.results.length) {
    throw new Error(
      'Evidence contract changed. Capture a new baseline.'
    );
  }

  const counts = {
    recovered: 0,
    retained: 0,
    regression: 0,
    unresolved: 0
  };

  const changes = before.results.map((original, i) => {
    const current = after.results[i];

    if (
      original.question !== current.question ||
      original.expected !== current.expected
    ) {
      throw new Error(
        'Evidence contract changed. Capture a new baseline.'
      );
    }

    let status;

    if (!original.passed && current.passed) {
      status = 'recovered';

    } else if (original.passed && current.passed) {
      status = 'retained';

    } else if (original.passed && !current.passed) {
      status = 'regression';

    } else {
      status = 'unresolved';
    }

    counts[status]++;

    return {
      question: original.question,
      expected: original.expected,
      status,
      before: original,
      after: current
    };
  });

  return {
    beforeScore: before.score,
    afterScore: after.score,
    improvement: after.score - before.score,
    total: changes.length,
    ...counts,
    changes,
    comparedAt: new Date().toISOString()
  };
}
