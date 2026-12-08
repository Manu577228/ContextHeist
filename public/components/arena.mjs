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

import { icon } from '../lib/icons.mjs';

import {
  readWorkspace,
  verifyAttempt,
  matchingEvidence,
  element
} from '../lib/evidence.mjs';

export function mountArena(container) {
  container.innerHTML = `
    <section id="arena" class="panel intelligence-panel">
      <div class="intelligence-heading">
        <div>
          <span class="eyebrow">INTERACTIVE INVESTIGATION</span>
          <h2>
            <span class="icon-tile">
              ${icon('radar', 'kinetic-breathe')}
            </span>
            Blind Challenge Arena
          </h2>
          <p>Answer each question. Verify against the handover notes with automatic or manual citations.</p>
        </div>

        <button id="arenaStart">
          ${icon('play')}
          Start investigation
        </button>
      </div>

      <p id="arenaMessage" aria-live="polite">
        Start a challenge using your current handover notes.
      </p>

      <div id="arenaBody"></div>
    </section>
  `;

  const start = container.querySelector('#arenaStart');
  const body = container.querySelector('#arenaBody');
  const message = container.querySelector('#arenaMessage');

  let session = null;
  let index = 0;
  let selected = null;
  let attempts = [];

  function isStale() {
    if (!session) return false;
    try {
      const current = readWorkspace();
      return current.title !== session.title || current.notes !== session.notes ||
        JSON.stringify(current.checks) !== JSON.stringify(session.checks);
    } catch { return true; }
  }

  function checkStale() {
    if (!isStale()) return false;
    message.textContent = 'Workspace changed. Restart investigation to use the latest notes and requirements.';
    return true;
  }

  function finish() {
    const passed = attempts.filter(item => item.passed).length;

    const percentage = Math.round(
      passed / session.checks.length * 100
    );

    body.innerHTML = `
      <div class="arena-finish arena-surface">
        <span class="icon-tile kinetic-float"
              style="margin:auto">
          ${icon('shield')}
        </span>

        <div class="metric">${percentage}%</div>

        <h2 style="justify-content:center">
          Investigation complete
        </h2>

        <p>
          ${passed} of ${session.checks.length}
          responses verified with source evidence.
        </p>

        <div id="arenaFinalResults"></div>

        <div class="actions" style="justify-content:center">
          <button id="arenaRetry">
            ${icon('reset')} Retry challenge
          </button>

          <button id="arenaExport" class="secondary">
            ${icon('download')} Export attempts
          </button>
        </div>
      </div>
    `;

    const results = body.querySelector('#arenaFinalResults');
    const answerCount = attempts.filter(a => a.answerCorrect).length;
    const citationCount = attempts.filter(a => a.citationCorrect).length;
    const summary = element('div', 'arena-score-breakdown');
    for (const [label, value] of [['Answers matched', answerCount], ['Citations matched', citationCount], ['Fully verified', passed]]) {
      const stat = element('div', 'arena-score-stat');
      stat.append(element('strong', '', value + '/' + session.checks.length), element('span', '', label));
      summary.append(stat);
    }
    results.before(summary);

    attempts.forEach(attempt => {
      const card = element('div', 'case');

      card.append(
        element('strong', '', attempt.question),
        element(
          'div',
          'small',
          attempt.passed
            ? '✓ Answer and citation verified'
            : attempt.skipped ? 'Insufficient context selected' : '⊘ Response not fully supported'
        )
      );

      card.append(element('p', 'small',
        'Answer: ' + (attempt.answerCorrect ? 'Matched' : 'Not matched') +
        ' · Citation: ' + (attempt.citationCorrect ? 'Matched' : attempt.citation == null ? 'Not selected' : 'Not matched') + (attempt.assisted ? ' · Assisted selection' : '')));
      results.append(card);
    });

    message.textContent = passed === session.checks.length
      ? 'All responses and supporting source lines verified under the current evidence contract.'
      : 'Review the answer and citation results below. Retry using the current notes, or clarify missing evidence in Handover Studio.';
    checkStale();

    body.querySelector('#arenaRetry').onclick = begin;

    body.querySelector('#arenaExport').onclick = () => {
      const report = {
        title: session.title,
        date: new Date().toISOString(),
        percentage,
        attempts
      };

      const url = URL.createObjectURL(new Blob(
        [JSON.stringify(report, null, 2)],
        { type: 'application/json' }
      ));

      const a = document.createElement('a');
      a.href = url;
      a.download = 'contextheist-investigation.json';
      a.click();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
  }

  function renderQuestion() {
    selected = null;

    const question = session.checks[index];

    body.innerHTML = `
      <div class="arena-layout reveal">
        <div class="arena-surface">
          <div class="arena-label">
            QUESTION ${index + 1} / ${session.checks.length}
          </div>

          <div class="arena-progress"></div>

          <div class="arena-question"></div>

          <div class="arena-instructions"><strong>1. Answer the question</strong><span>2. Click Verify response — evidence is matched automatically</span><span>3. Review the result and continue</span></div>
          <label for="arenaAnswer">YOUR RESPONSE</label>

          <textarea
            id="arenaAnswer"
            class="arena-answer"
            placeholder="Answer using the available evidence..."
          ></textarea>

          <p id="citationStatus" class="small" aria-live="polite">
            Ready to verify. A matching source will be selected automatically unless you choose one manually.
          </p>

          <div class="actions">
            <button id="arenaSubmit">
              ${icon('shield')} Verify response
            </button>

            <button class="secondary" id="arenaSkip">
              Insufficient context
            </button>
          </div>

          <div id="arenaFeedback" aria-live="polite"></div>
        </div>

        <div class="arena-surface">
          <div class="arena-label">
            AVAILABLE SOURCE EVIDENCE
          </div>

          <p class="small">Choose a line manually if you prefer. Otherwise Verify response selects a matching line when available.</p>
          <div class="arena-selected" id="arenaSelected" aria-live="polite">No citation selected.</div>
          <div class="source-viewer"></div>
          <button type="button" class="secondary" id="arenaFindCitation">Find matching source for my response</button>
          <p class="small">Preview a matching citation before verifying, or simply click Verify response. Automatic citations are identified in the report.</p>
        </div>
      </div>
    `;

    body.querySelector('.arena-question').textContent =
      question.question;

    const progress = body.querySelector('.arena-progress');

    session.checks.forEach((_, i) => {
      progress.append(element(
        'span',
        i < index ? 'complete' : i === index ? 'current' : ''
      ));
    });

    const sources = body.querySelector('.source-viewer');
    const status = body.querySelector('#citationStatus');
    const selectedPreview = body.querySelector('#arenaSelected');
    let assisted = false;
    const buttonsByLine = new Map();

    session.lines.forEach(line => {
      const button = element('button', 'source-line');
      button.type = 'button';
      button.setAttribute('aria-pressed', 'false');

      button.append(
        element(
          'span',
          'line-number',
          String(line.number).padStart(2, '0')
        ),
        element('span', 'line-content', line.text)
      );

      button.onclick = () => {
        selected = line;
        assisted = false;

        sources.querySelectorAll('button').forEach(item => {
          item.classList.remove('selected');
          item.setAttribute('aria-pressed', 'false');
        });

        button.classList.add('selected');
        button.setAttribute('aria-pressed', 'true');

        status.textContent = `Source line ${line.number} selected. You can now verify your response.`;
        status.classList.remove('arena-warning');
        selectedPreview.textContent = 'Selected line ' + line.number + ': ' + line.text;
      };

      buttonsByLine.set(line.number, button);
      sources.append(button);
    });

    if (!session.lines.length) {
      sources.textContent = 'No handover evidence is available.';
    }

    function findCitation(answer, preview = false) {
      if (checkStale()) return false;
      if (!answer) {
        status.textContent = 'Enter your answer before finding a source.';
        status.classList.add('arena-warning');
        body.querySelector('#arenaAnswer').focus();
        return false;
      }
      const match = matchingEvidence(session.lines, question.expected)
        .find(line => verifyAttempt(answer, question.expected, line).passed);
      if (!match) {
        status.textContent = 'No source supports both this response and the required phrase. Review your answer or repair the notes.';
        status.classList.add('arena-warning');
        return false;
      }
      const button = buttonsByLine.get(match.number);
      button.click();
      assisted = true;
      if (preview) button.scrollIntoView({block:'nearest', behavior:'instant'});
      status.textContent = 'Matching source line ' + match.number + ' selected automatically.';
      return true;
    }
    body.querySelector('#arenaFindCitation').onclick = () => findCitation(body.querySelector('#arenaAnswer').value.trim(), true);

    let submitted = false;

    function submit(skipped = false) {
      if (submitted || checkStale()) return;

      const answer = body.querySelector('#arenaAnswer').value.trim();

      if (!skipped && !answer) {
        status.textContent = 'Enter a response or select insufficient context.';
        return;
      }

      if (!skipped && !selected) findCitation(answer);

      const outcome = skipped
        ? {
            answerCorrect: false,
            citationCorrect: false,
            passed: false
          }
        : verifyAttempt(answer, question.expected, selected);

      const feedback = body.querySelector('#arenaFeedback');
      feedback.replaceChildren();
      if (!skipped && !outcome.passed) {
        feedback.className = 'arena-feedback unverified';
        feedback.append(element('strong', '', 'Not verified — revise and try again'),
          element('p', 'small',
            'Answer match: ' + (outcome.answerCorrect ? 'Yes' : 'No') +
            '. Supporting citation: ' + (outcome.citationCorrect ? 'Yes' : 'No') +
            '. No attempt has been recorded. Correct your response or choose another source.'));
        const finishUnverified = element('button', 'secondary', 'Record unverified response');
        finishUnverified.type = 'button';
        finishUnverified.onclick = () => commitOutcome(outcome, answer, false);
        feedback.append(finishUnverified);
        return;
      }
      commitOutcome(outcome, answer, skipped);
    }

    function commitOutcome(outcome, answer, skipped) {
      if (submitted || checkStale()) return;
      if (!skipped) {
        answer = body.querySelector('#arenaAnswer').value.trim();
        outcome = verifyAttempt(answer, question.expected, selected);
      }
      submitted = true;
      attempts.push({
        question: question.question,
        answer,
        citation: selected?.number ?? null,
        skipped,
        assisted: !skipped && assisted,
        ...outcome
      });

      body.querySelector('#arenaAnswer').disabled = true;
      body.querySelector('#arenaSubmit').disabled = true;
      body.querySelector('#arenaSkip').disabled = true;
      body.querySelector('#arenaFindCitation').disabled = true;

      sources.querySelectorAll('button').forEach(button => {
        button.disabled = true;
      });

      const feedback = body.querySelector('#arenaFeedback');

      feedback.replaceChildren();
      feedback.className = outcome.passed
        ? 'arena-feedback'
        : 'arena-feedback unverified';

      feedback.append(
        element(
          'strong',
          '',
          outcome.passed ? '✓ Evidence verified' : '⊘ Verification incomplete'
        ),
        element(
          'p',
          'small',
          skipped
            ? 'You marked this task as lacking sufficient context.'
            : `Answer match: ${outcome.answerCorrect ? 'Yes' : 'No'}. ` +
              `Supporting citation: ${outcome.citationCorrect ? 'Yes' : 'No'}.` +
              (assisted ? ' Source line ' + selected.number + ' matched automatically.' : '')
        )
      );

      const next = element(
        'button',
        'secondary',
        index + 1 === session.checks.length
          ? 'View investigation report'
          : 'Next question →'
      );

      next.onclick = () => {
        index++;

        if (index >= session.checks.length) {
          finish();
        } else {
          renderQuestion();
        }
      };

      feedback.append(next);
    }

    body.querySelector('#arenaSubmit').onclick = () => submit();
    body.querySelector('#arenaSkip').onclick = () => submit(true);
  }

  function begin() {
    try {
      session = readWorkspace();
      index = 0;
      attempts = [];

      message.textContent =
        `Investigation: ${session.title}. Evidence snapshot captured.`;

      renderQuestion();

    } catch (error) {
      message.textContent = error.message;
    }
  }

  for (const id of ['title','notes','checks']) {
    document.getElementById(id)?.addEventListener('input', () => { if (session) checkStale(); });
  }
  start.onclick = begin;
}
