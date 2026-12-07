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
          <p>Prove that the available context is sufficient.</p>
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

    attempts.forEach(attempt => {
      const card = element('div', 'case');

      card.append(
        element('strong', '', attempt.question),
        element(
          'div',
          'small',
          attempt.passed
            ? '✓ Answer and citation verified'
            : '⊘ Response not fully supported'
        )
      );

      results.append(card);
    });

    message.textContent =
      'Completed. Improve the notes and start a new investigation.';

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

          <label for="arenaAnswer">YOUR RESPONSE</label>

          <textarea
            id="arenaAnswer"
            class="arena-answer"
            placeholder="Answer using the available evidence..."
          ></textarea>

          <p id="citationStatus" class="small" aria-live="polite">
            No supporting source selected.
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

          <div class="source-viewer"></div>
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

        sources.querySelectorAll('button').forEach(item => {
          item.classList.remove('selected');
          item.setAttribute('aria-pressed', 'false');
        });

        button.classList.add('selected');
        button.setAttribute('aria-pressed', 'true');

        status.textContent = `Source line ${line.number} selected.`;
      };

      sources.append(button);
    });

    if (!session.lines.length) {
      sources.textContent = 'No handover evidence is available.';
    }

    let submitted = false;

    function submit(skipped = false) {
      if (submitted) return;

      const answer = body.querySelector('#arenaAnswer').value.trim();

      if (!skipped && !answer) {
        status.textContent = 'Enter a response or select insufficient context.';
        return;
      }

      submitted = true;

      const outcome = skipped
        ? {
            answerCorrect: false,
            citationCorrect: false,
            passed: false
          }
        : verifyAttempt(answer, question.expected, selected);

      attempts.push({
        question: question.question,
        answer,
        citation: selected?.number ?? null,
        skipped,
        ...outcome
      });

      body.querySelector('#arenaAnswer').disabled = true;
      body.querySelector('#arenaSubmit').disabled = true;
      body.querySelector('#arenaSkip').disabled = true;

      sources.querySelectorAll('button').forEach(button => {
        button.disabled = true;
      });

      const feedback = body.querySelector('#arenaFeedback');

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
              `Supporting citation: ${outcome.citationCorrect ? 'Yes' : 'No'}.`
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

  start.onclick = begin;
}
