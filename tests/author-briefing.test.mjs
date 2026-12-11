import test from 'node:test';
import assert from 'node:assert/strict';
import { buildAuthorBrief } from '../public/components/detective.mjs';

const sample = (severity, title, evidenceStatus = 'requires_review') => ({
  severity, title, evidenceStatus, question: 'Who owns this?', impact: 'Unclear escalation'
});

test('author briefing prioritizes critical questions without mutating findings', () => {
  const findings = [sample('low', 'Routine'), sample('critical', 'Escalation', 'source_matched'), sample('high', 'Rollback')];
  const brief = buildAuthorBrief({ title: 'Phoenix', notes: 'RAW_NOTES_MARKER' }, { provider: 'Netlify AI Gateway', findings });
  assert.ok(brief.indexOf('[CRITICAL] Escalation') < brief.indexOf('[HIGH] Rollback'));
  assert.ok(brief.indexOf('[HIGH] Rollback') < brief.indexOf('[LOW] Routine'));
  assert.equal(findings[0].severity, 'low');
  assert.match(brief, /Confirmed answer:/);
  assert.match(brief, /Quotation matched; interpretation requires review/);
  assert.match(brief, /not verified operational facts/);
  assert.doesNotMatch(brief, /RAW_NOTES_MARKER/);
});

test('an empty author briefing does not imply a complete handover', () => {
  const brief = buildAuthorBrief({ title: '' }, { findings: [] });
  assert.match(brief, /Untitled handover/);
  assert.match(brief, /does not establish completeness/);
});
