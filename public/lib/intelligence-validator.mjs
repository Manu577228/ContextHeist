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

const categories = new Set([
  'missing_context',
  'ambiguity',
  'contradiction',
  'dependency',
  'ownership',
  'verification'
]);

const severities = new Set([
  'critical',
  'high',
  'medium',
  'low'
]);

function clean(value, limit = 1000) {
  return typeof value === 'string'
    ? value.trim().slice(0, limit)
    : '';
}

export function validateRequest(input) {
  if (!input || typeof input !== 'object') {
    throw new Error('Invalid investigation request.');
  }

  const title = clean(input.title, 200);

  if (typeof input.notes !== 'string') {
    throw new Error('Invalid handover notes.');
  }

  if (input.notes.length > 24000) {
    throw new Error('Handover notes exceed the 24,000 character limit.');
  }

  const notes = input.notes.trim();

  if (notes.length < 20) {
    throw new Error('Provide at least 20 characters of handover context.');
  }

  if (
    typeof input.contract === 'string' &&
    input.contract.length > 12000
  ) {
    throw new Error('Evidence contract is too large.');
  }

  const contract = clean(input.contract, 12000);

  return {
    title: title || 'Untitled investigation',
    notes,
    contract
  };
}

export function validateFindings(raw, notes) {
  if (!raw || !Array.isArray(raw.findings)) {
    throw new Error('Invalid AI investigation response.');
  }

  const lines = notes.split(/\r?\n/);

  const findings = raw.findings
    .filter(item => item && typeof item === 'object')
    .slice(0, 12)
    .map((item, index) => {
      const citations = [];

      if (Array.isArray(item.citations)) {
        for (const citation of item.citations.slice(0, 8)) {
          const line = Number(citation?.line);
          const quote = clean(citation?.quote, 1000);

          if (
            Number.isInteger(line) &&
            line >= 1 &&
            line <= lines.length &&
            quote &&
            lines[line - 1].includes(quote)
          ) {
            citations.push({ line, quote });
          }
        }
      }

      return {
        id: `finding-${index + 1}`,

        title: clean(item.title, 160)
          || 'Untitled finding',

        category: categories.has(item.category)
          ? item.category
          : 'verification',

        severity: severities.has(item.severity)
          ? item.severity
          : 'medium',

        explanation: clean(item.explanation, 1500),

        impact: clean(item.impact, 1000),

        repair: clean(item.repair, 1500),

        question: clean(item.question, 500),

        citations,

        evidenceStatus: citations.length
          ? 'source_matched'
          : 'requires_review'
      };
    });

  return {
    summary: clean(raw.summary, 1800),
    findings,
    verifiedCitations: findings.reduce(
      (sum, item) => sum + item.citations.length,
      0
    )
  };
}
