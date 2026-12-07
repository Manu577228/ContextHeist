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

function clean(value, limit = 2000) {
  return typeof value === 'string'
    ? value.trim().slice(0, limit)
    : '';
}

export function validateVaultFindings(notes, input) {
  const lines = notes.trim().split(/\r?\n/);

  const findings = [];
  let citationCount = 0;

  if (!Array.isArray(input)) {
    return { findings, citationCount };
  }

  for (const item of input.slice(0, 12)) {
    if (!item || typeof item !== 'object') continue;

    const citations = [];

    const submitted = Array.isArray(item.citations)
      ? item.citations.slice(0, 8)
      : [];

    for (const citation of submitted) {
      const line = citation?.line;
      const quote = citation?.quote;

      if (
        !Number.isInteger(line) ||
        line < 1 ||
        line > lines.length ||
        typeof quote !== 'string' ||
        !quote.trim() ||
        quote.length > 4000
      ) continue;

      if (!lines[line - 1].includes(quote)) {
        continue;
      }

      if (citations.some(c =>
        c.line === line && c.quote === quote
      )) continue;

      citations.push({ line, quote });
    }

    citationCount += citations.length;

    findings.push({
      id: clean(item.id, 100),
      title: clean(item.title, 200),
      category: clean(item.category, 100),
      severity: ['low', 'medium', 'high']
        .includes(item.severity)
        ? item.severity : 'unspecified',

      explanation: clean(item.explanation),
      impact: clean(item.impact),
      repair: clean(item.repair),
      question: clean(item.question),
      citations,

      evidenceStatus: citations.length
        ? 'source_matched'
        : 'requires_review'
    });
  }

  return { findings, citationCount };
}
