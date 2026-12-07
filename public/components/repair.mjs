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
  element
} from '../lib/evidence.mjs';

import {
  evaluateSnapshot,
  compareSnapshots
} from '../lib/repair-engine.mjs';

const circumference = 2 * Math.PI * 51;

function gauge(id, label) {
  return `
    <div class="repair-gauge">

      <div class="repair-ring">

        <svg viewBox="0 0 120 120"
             aria-hidden="true">

          <circle
            cx="60"
            cy="60"
            r="51"
            fill="none"
            stroke="#282828"
            stroke-width="7"
          />

          <circle
            id="${id}Ring"
            class="repair-ring-progress"
            cx="60"
            cy="60"
            r="51"
            transform="rotate(-90 60 60)"
            stroke-dasharray="${circumference}"
            stroke-dashoffset="${circumference}"
          />

        </svg>

        <div
          id="${id}Value"
          class="repair-ring-value"
        >—</div>

      </div>

      <div class="repair-gauge-label">
        ${label}
      </div>

    </div>
  `;
}

export function mountRepair(container) {
  container.innerHTML = `
    <section id="repair" class="panel repair-panel">

      <div class="intelligence-heading">

        <div>

          <span class="eyebrow">
            RECOVERY INTELLIGENCE / 06
          </span>

          <h2>
            <span class="icon-tile">
              ${icon('shield', 'kinetic-breathe')}
            </span>

            Repair Intelligence Studio
          </h2>

          <p>
            Preserve the original context.
            Measure every improvement.
          </p>

        </div>

        <span class="status-pill">
          DETERMINISTIC VERIFICATION
        </span>

      </div>

      <div class="actions">

        <button id="repairCapture">
          ${icon('document')}
          Capture baseline
        </button>

        <button id="repairRetest" disabled>
          ${icon('radar')}
          Retest repaired notes
        </button>

        <button
          id="repairExport"
          class="secondary"
          disabled
        >
          ${icon('download')}
          Export comparison
        </button>

        <button
          id="repairReset"
          class="secondary"
          disabled
        >
          ${icon('reset')}
          Clear baseline
        </button>

      </div>

      <p
        id="repairStatus"
        class="repair-status"
        aria-live="polite"
      >
        Capture the current handover before making repairs.
      </p>

      <div class="repair-comparison">

        ${gauge('before', 'LOCKED BASELINE')}

        <div class="repair-arrow">

          <svg viewBox="0 0 48 48"
               fill="none"
               aria-hidden="true">

            <circle
              cx="24"
              cy="24"
              r="21"
              stroke="#444444"
              stroke-dasharray="3 5"
            />

            <path
              d="M12 24H35M26 15L35 24L26 33"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

          </svg>

        </div>

        ${gauge('after', 'RETEST RESULT')}

      </div>

      <div class="repair-delta">

        <span class="eyebrow">
          COVERAGE IMPROVEMENT
        </span>

        <strong id="repairDelta">—</strong>

        <p class="small">
          Change in percentage points
        </p>

      </div>

      <div class="repair-metrics">

        ${[
          ['recovered', 'Recovered', 'shield'],
          ['retained', 'Retained', 'document'],
          ['regression', 'Regressions', 'radar'],
          ['unresolved', 'Unresolved', 'network']
        ].map(([id,label,symbol]) => `
          <div class="repair-stat">

            ${icon(symbol, 'kinetic-float')}

            <div
              class="repair-stat-value"
              id="repair-${id}"
            >—</div>

            <div class="repair-stat-label">
              ${label}
            </div>

          </div>
        `).join('')}

      </div>

      <div id="repairChanges"></div>

      <p class="small">
        This comparison measures literal evidence coverage
        under a fixed contract. It does not certify actual
        operational readiness or semantic correctness.
        Baselines are held in memory for this page session.
      </p>

    </section>
  `;

  const $ = selector =>
    container.querySelector(selector);

  let baseline = null;
  let latest = null;
  let comparison = null;

  function status(message, error = false) {
    $('#repairStatus').textContent = message;

    $('#repairStatus').dataset.error =
      String(error);
  }

  function updateGauge(id, score) {
    $(`#${id}Value`).textContent =
      score === null ? '—' : `${score}%`;

    $(`#${id}Ring`).style.strokeDashoffset =
      circumference *
      (1 - (score ?? 0) / 100);
  }

  function evidenceBox(label, evidence) {
    const box = element(
      'div',
      'repair-evidence-box'
    );

    box.append(
      element('strong', '', label)
    );

    const text = evidence.length
      ? evidence.map(line =>
          `Line ${line.number}: ${line.text}`
        ).join('\n')
      : 'No matching source evidence.';

    box.append(
      document.createTextNode(text)
    );

    return box;
  }

  function invalidateResult() {
    latest = null;
    comparison = null;

    $('#repairExport').disabled = true;

    updateGauge('after', null);

    $('#repairDelta').textContent = '—';

    for (const key of [
      'recovered',
      'retained',
      'regression',
      'unresolved'
    ]) {
      $(`#repair-${key}`).textContent = '—';
    }

    $('#repairChanges').replaceChildren();
  }

  function render(data) {
    updateGauge('before', data.beforeScore);
    updateGauge('after', data.afterScore);

    $('#repairDelta').textContent =
      `${data.improvement > 0 ? '+' : ''}` +
      `${data.improvement} pp`;

    for (const key of [
      'recovered',
      'retained',
      'regression',
      'unresolved'
    ]) {
      $(`#repair-${key}`).textContent =
        data[key];
    }

    const results = $('#repairChanges');

    results.replaceChildren();

    const order = {
      regression: 0,
      recovered: 1,
      unresolved: 2,
      retained: 3
    };

    const sorted = [...data.changes].sort(
      (a,b) => order[a.status] - order[b.status]
    );

    sorted.forEach((item,index) => {
      const card = element(
        'article',
        'repair-change reveal'
      );

      card.dataset.status = item.status;

      card.style.animationDelay =
        `${Math.min(index * .06, .4)}s`;

      const heading = element(
        'div',
        'repair-change-header'
      );

      const symbol = element('span', '');

      symbol.innerHTML = icon(
        item.status === 'recovered' ||
        item.status === 'retained'
          ? 'shield'
          : 'radar'
      );

      heading.append(
        symbol,

        element(
          'strong',
          '',
          item.question
        ),

        element(
          'span',
          'finding-chip',
          item.status.toUpperCase()
        )
      );

      const evidence = element(
        'div',
        'repair-evidence-grid'
      );

      evidence.append(
        evidenceBox(
          'ORIGINAL EVIDENCE',
          item.before.evidence
        ),

        evidenceBox(
          'CURRENT EVIDENCE',
          item.after.evidence
        )
      );

      card.append(heading, evidence);

      results.append(card);
    });
  }

  $('#repairCapture').onclick = () => {
    if (baseline && !confirm(
      'Replace the existing comparison baseline?'
    )) return;

    try {
      const snapshot = evaluateSnapshot(
        readWorkspace()
      );

      baseline = snapshot;

      invalidateResult();

      updateGauge('before', baseline.score);

      $('#repairRetest').disabled = false;
      $('#repairReset').disabled = false;

      status(
        `Baseline locked at ${baseline.score}%. ` +
        `Repair the notes without changing the evidence contract.`
      );

    } catch (error) {
      status(error.message, true);
    }
  };

  $('#repairRetest').onclick = () => {
    if (!baseline) return;

    invalidateResult();

    try {
      const snapshot = evaluateSnapshot(
        readWorkspace()
      );

      if (snapshot.title !== baseline.title) {
        throw new Error(
          'Investigation title changed. Use the original title.'
        );
      }

      const result = compareSnapshots(
        baseline,
        snapshot
      );

      latest = snapshot;
      comparison = result;

      render(comparison);

      $('#repairExport').disabled = false;

      status(
        `Retest complete. ` +
        `${comparison.recovered} recovered, ` +
        `${comparison.regression} regressed, ` +
        `${comparison.unresolved} unresolved.`
      );

    } catch (error) {
      status(error.message, true);
    }
  };

  $('#repairReset').onclick = () => {
    if (!confirm(
      'Clear the captured baseline and comparison?'
    )) return;

    baseline = null;

    invalidateResult();

    updateGauge('before', null);

    $('#repairRetest').disabled = true;
    $('#repairReset').disabled = true;

    status('Baseline cleared.');
  };

  $('#repairExport').onclick = () => {
    if (!baseline || !latest || !comparison) return;

    const report = {
      application: 'ContextHeist',
      type: 'repair-verification',
      methodology: 'fixed-contract literal evidence matching',
      baseline,
      latest,
      comparison
    };

    const blob = new Blob(
      [JSON.stringify(report, null, 2)],
      { type: 'application/json' }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');

    link.href = url;
    link.download = 'contextheist-repair-verification.json';
    link.click();

    setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    );
  };

  function markChanged() {
    if (!comparison) return;

    invalidateResult();

    status(
      'Workspace changed. Retest to refresh the comparison.'
    );
  }

  for (const id of ['title', 'notes', 'checks']) {
    document.getElementById(id)
      ?.addEventListener('input', markChanged);
  }

  for (const id of ['run', 'reset', 'new']) {
    document.getElementById(id)
      ?.addEventListener('click', markChanged);
  }
}
