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

export function normalize(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function readWorkspace() {
  const title = document.getElementById('title').value.trim()
    || 'Untitled investigation';

  const notes = document.getElementById('notes').value;

  const contract = document.getElementById('checks').value;

  const lines = notes.split(/\r?\n/).map((text, index) => ({
    number: index + 1,
    text
  })).filter(line => line.text.trim());

  const checks = [];

  for (const row of contract.split(/\r?\n/)) {
    if (!row.trim()) continue;

    const separator = row.indexOf('|');

    if (separator === -1) {
      throw new Error('Each requirement must use Question | Required phrase.');
    }

    const question = row.slice(0, separator).trim();
    const expected = row.slice(separator + 1).trim();

    if (!question || !expected) {
      throw new Error('Questions and required phrases cannot be empty.');
    }

    checks.push({ question, expected });
  }

  if (!checks.length) {
    throw new Error('Add at least one evidence requirement first.');
  }

  if (checks.length > 30) {
    throw new Error('Use a maximum of 30 requirements per challenge.');
  }

  return { title, notes, lines, checks };
}

export function matchingEvidence(lines, expected) {
  const target = normalize(expected);

  if (!target) return [];

  return lines.filter(line =>
    normalize(line.text).includes(target)
  );
}

export function element(tag, className, text) {
  const el = document.createElement(tag);

  if (className) el.className = className;

  if (text !== undefined) el.textContent = text;

  return el;
}

export function verifyAttempt(answer, expected, citedLine) {
  const target = normalize(expected);

  if (!target) {
    return { answerCorrect: false, citationCorrect: false, passed: false };
  }

  const answerCorrect = normalize(answer).includes(target);

  const citationCorrect = Boolean(
    citedLine && normalize(citedLine.text).includes(target)
  );

  return {
    answerCorrect,
    citationCorrect,
    passed: answerCorrect && citationCorrect
  };
}
