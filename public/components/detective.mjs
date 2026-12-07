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

import { rememberInvestigation, clearInvestigation } from '../lib/investigation-state.mjs';
import { icon } from '../lib/icons.mjs';
import { element } from '../lib/evidence.mjs';

export function mountDetective(container) {
  container.classList.add('detective-console');
  container.dataset.busy = 'false';

  container.innerHTML = `
    <div class="intelligence-heading">

      <div>
        <span class="eyebrow">
          SEMANTIC INTELLIGENCE / 03
        </span>

        <h2>
          <span class="icon-tile">
            ${icon('brain', 'kinetic-breathe')}
          </span>
          AI Context Detective
        </h2>

        <p>
          Investigate the information between the lines.
        </p>
      </div>

      <span class="status-pill">
        <span class="signal-dot"></span>
        NETLIFY AI GATEWAY
      </span>

    </div>

    <div class="detective-visual">

      <div class="detective-radar">
        <div class="radar-ring"></div>
        <div class="radar-ring"></div>
        <div class="radar-ring"></div>
        <div class="radar-sweep"></div>

        <div class="radar-core">
          ${icon('fingerprint')}
        </div>

        <i class="radar-point"
           style="left:24%;top:30%"></i>

        <i class="radar-point"
           style="left:73%;top:60%;animation-delay:.7s"></i>

        <i class="radar-point"
           style="left:57%;top:18%;animation-delay:1.3s"></i>
      </div>

      <span class="detective-visual-caption">
        CONTEXT SCANNER / SEMANTIC ANALYSIS
      </span>

    </div>

    <p>
      Identify ambiguous instructions, undocumented
      dependencies and missing knowledge that literal
      evidence checks cannot reliably detect.
    </p>

    <label class="detective-confirmation">

      <input type="checkbox" id="detectiveConsent">

      <span>
        I confirm that my notes contain no credentials,
        confidential information or personal data, and
        may be sent to the configured AI provider.
      </span>

    </label>

    <div class="actions">

      <button id="detectiveRun">
        ${icon('sparkles')}
        Begin AI investigation
      </button>

      <button
        id="detectiveExport"
        class="secondary"
        disabled
      >
        ${icon('download')}
        Export intelligence
      </button>

    </div>

    <div
      id="detectiveStatus"
      class="detective-status"
      role="status"
      aria-live="polite"
    >
      Ready for investigation.
    </div>

    <div id="detectiveOutput" hidden>

      <div class="detective-metrics">

        <div class="detective-stat">
          <div class="detective-stat-value"
               id="findingCount">0</div>
          <div class="detective-stat-label">
            AI findings
          </div>
        </div>

        <div class="detective-stat">
          <div class="detective-stat-value"
               id="priorityCount">0</div>
          <div class="detective-stat-label">
            High priority
          </div>
        </div>

        <div class="detective-stat">
          <div class="detective-stat-value"
               id="citationCount">0</div>
          <div class="detective-stat-label">
            Matched citations
          </div>
        </div>

      </div>

      <div class="detective-summary"
           id="detectiveSummary"></div>

      <div id="detectiveFindings"></div>

    </div>
  `;

  const $ = selector =>
    container.querySelector(selector);

  const runButton = $('#detectiveRun');
  const exportButton = $('#detectiveExport');
  const status = $('#detectiveStatus');

  let latest = null;
  let sourceSnapshot = null;

  function updateStatus(message, error = false) {
    status.textContent = message;
    status.dataset.error = String(error);
  }

  function setBusy(busy) {
    container.dataset.busy = String(busy);
    container.setAttribute('aria-busy', String(busy));

    runButton.disabled = busy;

    runButton.innerHTML = busy
      ? `${icon('radar')} Investigating context...`
      : `${icon('sparkles')} Begin AI investigation`;
  }

  function section(label, content) {
    const block = element('div', 'finding-section');

    block.append(
      element('strong', '', label),
      element('div', 'finding-content', content)
    );

    return block;
  }

  function render(data) {
    $('#detectiveOutput').hidden = false;

    $('#findingCount').textContent =
      data.findings.length;

    $('#priorityCount').textContent =
      data.findings.filter(
        item => ['critical', 'high']
          .includes(item.severity)
      ).length;

    $('#citationCount').textContent =
      data.verifiedCitations;

    $('#detectiveSummary').textContent =
      data.summary || 'Investigation completed.';

    const results = $('#detectiveFindings');

    results.replaceChildren();

    if (!data.findings.length) {
      results.append(
        element(
          'p',
          'small',
          'No substantive gaps were reported by the AI. ' +
          'This does not guarantee that the handover is complete.'
        )
      );
    }

    const rank = {
      critical: 0,
      high: 1,
      medium: 2,
      low: 3
    };

    const sorted = [...data.findings].sort(
      (a,b) => rank[a.severity] - rank[b.severity]
    );

    sorted.forEach((finding, index) => {
      const card = element(
        'article',
        'finding-card reveal'
      );

      card.dataset.severity = finding.severity;

      card.style.animationDelay =
        `${Math.min(index * 0.07, 0.4)}s`;

      const meta = element('div', 'finding-meta');

      meta.append(
        element(
          'span',
          'finding-chip',
          finding.severity
        ),

        element(
          'span',
          'finding-chip',
          finding.category.replace(/_/g, ' ')
        ),

        element(
          'span',
          'finding-chip',
          finding.evidenceStatus === 'source_matched'
            ? 'Source matched'
            : 'Requires review'
        )
      );

      card.append(
        meta,

        element(
          'h3',
          'finding-title',
          finding.title
        ),

        element(
          'p',
          'finding-content',
          finding.explanation
        ),

        section(
          'Operational impact',
          finding.impact
        )
      );

      finding.citations.forEach(citation => {
        card.append(
          element(
            'blockquote',
            'finding-evidence',
            `Line ${citation.line}: "${citation.quote}"`
          )
        );
      });

      const repair = element('div', 'finding-repair');

      repair.append(
        section(
          'Recommended clarification',
          finding.repair
        ),

        section(
          'Question for the author',
          finding.question
        )
      );

      const label = element(
        'label',
        '',
        'CONFIRMED INFORMATION'
      );

      const answer = element(
        'textarea',
        'arena-answer'
      );

      const answerId = `repair-answer-${index}`;

      answer.id = answerId;
      label.htmlFor = answerId;

      answer.placeholder =
        'Enter information verified by the handover author...';

      const add = element(
        'button',
        'secondary',
        'Add confirmed repair'
      );

      const repairStatus = element('p', 'small');

      repairStatus.setAttribute('aria-live', 'polite');

      add.onclick = () => {
        const verified = answer.value.trim();

        if (!verified) {
          repairStatus.textContent =
            'Enter confirmed information first.';
          return;
        }

        const notes = document.getElementById('notes');

        const addition =
          '\n\n[Confirmed clarification]\n' +
          verified;

        if (notes.value.length + addition.length > 24000) {
          repairStatus.textContent =
            'The resulting document exceeds the supported size.';
          return;
        }

        notes.value += addition;

        notes.dispatchEvent(new Event('input', {
          bubbles: true
        }));

        document.getElementById('run')?.click();

        repairStatus.textContent =
          'Clarification added. Local evidence checks rerun. ' +
          'Run another AI investigation to reassess the findings.';

        add.disabled = true;
        answer.disabled = true;
      };

      repair.append(
        label,
        answer,
        add,
        repairStatus
      );

      card.append(repair);

      results.append(card);
    });
  }

  runButton.onclick = async () => {
    if (!$('#detectiveConsent').checked) {
      updateStatus(
        'Confirm the data-sharing notice before continuing.',
        true
      );
      return;
    }

    const payload = {
      title: document.getElementById('title').value,
      notes: document.getElementById('notes').value.trim(),
      contract: document.getElementById('checks').value
    };

    if (payload.notes.length < 20) {
      updateStatus(
        'Provide at least 20 characters of handover notes.',
        true
      );
      return;
    }

    if (payload.notes.length > 24000) {
      updateStatus(
        'Handover notes exceed the supported size.',
        true
      );
      return;
    }

    setBusy(true);

    latest = null;
    sourceSnapshot = null;
    clearInvestigation();

    exportButton.disabled = true;

    $('#detectiveOutput').hidden = true;

    updateStatus(
      'Analyzing instructions, dependencies and knowledge gaps...'
    );

    try {
      const response = await fetch(
        '/.netlify/functions/investigate',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify(payload),

          signal: AbortSignal.timeout(35000)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || 'Investigation failed.'
        );
      }

      if (!Array.isArray(data.findings)) {
        throw new Error('Invalid investigation response.');
      }

      latest = data;

      sourceSnapshot = {
        title: payload.title,
        notes: payload.notes,
        contract: payload.contract
      };

      rememberInvestigation(sourceSnapshot, latest);

      render(data);

      exportButton.disabled = false;

      updateStatus(
        'Investigation complete. Source quotations matched ' +
        'against the submitted notes. Review all AI findings.'
      );

    } catch (error) {
      updateStatus(error.message, true);

    } finally {
      setBusy(false);
    }
  };

  exportButton.onclick = () => {
    if (!latest || !sourceSnapshot) return;

    const report = {
      application: 'ContextHeist',
      type: 'AI intelligence report',
      sourceSnapshot,
      investigation: latest,
      notice:
        'AI findings require human review. ' +
        'Matched citations do not establish semantic correctness.'
    };

    const blob = new Blob(
      [JSON.stringify(report, null, 2)],
      { type: 'application/json' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'contextheist-intelligence.json';
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
}
