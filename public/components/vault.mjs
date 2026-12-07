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

import { getMatchingInvestigation } from '../lib/investigation-state.mjs';
import { icon } from '../lib/icons.mjs';

import {
  readWorkspace,
  matchingEvidence,
  element
} from '../lib/evidence.mjs';

import {
  vaultRequest
} from '../lib/vault-api.mjs';

const NS = 'http://www.w3.org/2000/svg';

function svg(tag, attrs, text) {
  const node = document.createElementNS(NS, tag);

  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key, value);
  }

  if (text !== undefined) {
    node.textContent = text;
  }

  return node;
}

export function mountVault(container) {
  container.innerHTML = `
    <section id="vault" class="panel vault-panel">

      <div class="intelligence-heading">
        <div>
          <span class="eyebrow">PERSISTENT INTELLIGENCE</span>

          <h2>
            <span class="icon-tile">
              ${icon('database', 'kinetic-float')}
            </span>

            Intelligence Vault
          </h2>

          <p>
            Preserve, revisit and compare your investigations.
          </p>
        </div>

        <span class="status-pill">
          NETLIFY DATABASE
        </span>
      </div>

      <label class="vault-consent">

        <input id="vaultConsent" type="checkbox">

        <span>
          I agree to save this handover in cloud storage.
          My notes contain no sensitive or confidential data.
        </span>

      </label>

      <div class="actions">

        <button id="vaultSave">
          ${icon('plus')}
          Save current investigation
        </button>

        <button class="secondary" id="vaultRefresh">
          ${icon('reset')}
          Load saved investigations
        </button>

      </div>

      <p id="vaultStatus"
         class="vault-status"
         aria-live="polite">
        Your private browser workspace.
      </p>

      <div class="vault-metrics">

        <div class="vault-stat">
          ${icon('dashboard', 'kinetic-float')}
          <div class="vault-stat-value"
               id="vaultCount">—</div>
          <div class="vault-stat-label">
            Saved snapshots
          </div>
        </div>

        <div class="vault-stat">
          ${icon('shield', 'kinetic-breathe')}
          <div class="vault-stat-value"
               id="vaultScore">—</div>
          <div class="vault-stat-label">
            Latest coverage
          </div>
        </div>

        <div class="vault-stat">
          ${icon('network')}
          <div class="vault-stat-value"
               id="vaultDelta">—</div>
          <div class="vault-stat-label">
            Change in percentage points
          </div>
        </div>

      </div>

      <div id="vaultChart" class="vault-chart">
        <p>Load saved investigations to view history.</p>
      </div>

      <div id="vaultHistory"
           class="vault-history"></div>

      <p class="small">
        Access is tied to this browser's private workspace
        token. Clearing browser storage may permanently
        remove your ability to access saved snapshots.
      </p>

    </section>
  `;

  const $ = selector =>
    container.querySelector(selector);

  let records = [];
  let busy = false;

  function status(message, error = false) {
    $('#vaultStatus').textContent = message;

    $('#vaultStatus').dataset.error =
      String(error);
  }

  function setBusy(value) {
    busy = value;
    $('#vaultSave').disabled = value;
    $('#vaultRefresh').disabled = value;
  }

  function renderChart() {
    const host = $('#vaultChart');

    host.replaceChildren();

    if (!records.length) {
      host.append(
        element('p', 'vault-empty',
          'Save an investigation to build your history.')
      );

      return;
    }

    const values = [...records]
      .reverse()
      .map(record => Number(record.evidence_score));

    const width = 800;
    const height = 250;

    const points = values.map((value, index) => ({
      x: values.length === 1
        ? 410
        : 45 + index * 710 / (values.length - 1),

      y: 215 - value * 1.85
    }));

    const graph = svg('svg', {
      viewBox: `0 0 ${width} ${height}`,
      role: 'img',
      'aria-label': 'Evidence coverage history'
    });

    const defs = svg('defs', {});

    const gradient = svg('linearGradient', {
      id: 'vaultArea',
      x1: '0%',
      y1: '0%',
      x2: '0%',
      y2: '100%'
    });

    gradient.append(
      svg('stop', {
        offset: '0%',
        'stop-color': '#ffffff',
        'stop-opacity': '.22'
      }),

      svg('stop', {
        offset: '100%',
        'stop-color': '#ffffff',
        'stop-opacity': '0'
      })
    );

    defs.append(gradient);
    graph.append(defs);

    for (const value of [0,25,50,75,100]) {
      const y = 215 - value * 1.85;

      graph.append(
        svg('path', {
          d: `M45 ${y} H755`,
          stroke: '#383838',
          'stroke-dasharray': '4 5'
        }),

        svg('text', {
          x: 35,
          y: y + 3,
          'text-anchor': 'end',
          'font-size': '10',
          fill: '#aaaaaa'
        }, `${value}%`)
      );
    }

    const line = points.map(
      (point, index) =>
        `${index ? 'L' : 'M'}${point.x} ${point.y}`
    ).join(' ');

    const first = points[0];
    const last = points.at(-1);

    if (points.length > 1) {
      graph.append(
        svg('path', {
          d:
            `${line} L${last.x} 215 ` +
            `L${first.x} 215 Z`,
          fill: 'url(#vaultArea)'
        }),

        svg('path', {
          d: line,
          fill: 'none',
          stroke: '#eeeeee',
          'stroke-width': '2.5',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round'
        })
      );
    }

    points.forEach((point, index) => {
      const dot = svg('circle', {
        cx: point.x,
        cy: point.y,
        r: '4',
        fill: '#ffffff'
      });

      dot.append(
        svg('title', {}, `${values[index]}%`)
      );

      graph.append(dot);
    });

    host.append(graph);
  }

  function render() {
    $('#vaultCount').textContent = records.length;

    $('#vaultScore').textContent = records.length
      ? `${records[0].evidence_score}%`
      : '—';

    const difference = records.length > 1
      ? records[0].evidence_score -
        records[1].evidence_score
      : null;

    $('#vaultDelta').textContent =
      difference === null
        ? '—'
        : `${difference > 0 ? '+' : ''}${difference}`;

    renderChart();

    const history = $('#vaultHistory');

    history.replaceChildren();

    records.forEach(record => {
      const card = element(
        'article',
        'vault-record reveal'
      );

      const main = element(
        'div',
        'vault-record-main'
      );

      const tile = element('span', 'icon-tile');
      tile.innerHTML = icon('document');

      const details = element('div', '');

      details.append(
        element(
          'div',
          'vault-record-title',
          record.title
        ),

        element(
          'div',
          'vault-record-date',
          new Date(record.created_at).toLocaleString()
        ),

        element(
          'div',
          'small',
          `${record.passed_checks}/${record.total_checks} checks matched`
        )
      );

      main.append(tile, details);

      const score = element(
        'div',
        'vault-record-score',
        `${record.evidence_score}%`
      );

      const actions = element(
        'div',
        'vault-record-actions'
      );

      const restore = element(
        'button',
        'secondary',
        'Restore snapshot'
      );

      restore.onclick = () => {
        if (!confirm(
          'Replace the current editor contents with this saved snapshot?'
        )) return;

        const report = record.report;

        document.getElementById('title').value =
          record.title;

        document.getElementById('notes').value =
          report.notes || '';

        document.getElementById('checks').value =
          report.contract || '';

        document.getElementById('notes')
          .dispatchEvent(
            new Event('input', { bubbles: true })
          );

        document.getElementById('run')?.click();

        location.hash = '#studio';

        status('Investigation restored.');
      };

      const download = element(
        'button',
        'secondary',
        'Export JSON'
      );

      download.onclick = () => {
        const blob = new Blob(
          [JSON.stringify(record, null, 2)],
          { type: 'application/json' }
        );

        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');

        a.href = url;
        a.download = `contextheist-${record.id}.json`;

        a.click();

        setTimeout(
          () => URL.revokeObjectURL(url),
          1000
        );
      };

      const remove = element(
        'button',
        'secondary',
        'Delete'
      );

      remove.onclick = async () => {
        if (busy) return;

        if (!confirm(
          'Permanently delete this saved investigation?'
        )) return;

        setBusy(true);

        try {
          await vaultRequest(
            'DELETE',
            null,
            record.id
          );

          records = records.filter(
            item => item.id !== record.id
          );

          render();

          status('Investigation deleted.');

        } catch (error) {
          status(error.message, true);

        } finally {
          setBusy(false);
        }
      };

      actions.append(
        restore,
        download,
        remove
      );

      card.append(main, score, actions);

      const savedFindings =
        record.report?.findings || [];

      if (savedFindings.length) {
        const details = element(
          'details',
          'vault-saved-findings'
        );

        details.append(
          element(
            'summary',
            '',
            `${savedFindings.length} saved AI findings`
          )
        );

        const summary =
          record.report?.investigation?.summary;

        if (summary) {
          details.append(
            element('p', 'small', summary)
          );
        }

        for (const finding of savedFindings) {
          const item = element(
            'div',
            'vault-finding'
          );

          item.append(
            element('strong', '', finding.title),
            element('p', 'small', finding.explanation),
            element(
              'p',
              'small',
              `Suggested repair: ${finding.repair}`
            )
          );

          for (const citation of finding.citations || []) {
            item.append(
              element(
                'blockquote',
                'vault-citation',
                `Line ${citation.line}: ${citation.quote}`
              )
            );
          }

          details.append(item);
        }

        card.append(details);
      }

      history.append(card);
    });
  }

  async function load() {
    const data = await vaultRequest();

    records = data.investigations || [];

    render();
  }

  $('#vaultRefresh').onclick = async () => {
    if (busy) return;

    setBusy(true);

    status('Connecting to Intelligence Vault...');

    try {
      await load();

      status(
        `${records.length} saved investigations loaded.`
      );

    } catch (error) {
      status(error.message, true);

    } finally {
      setBusy(false);
    }
  };

  $('#vaultSave').onclick = async () => {
    if (busy) return;

    if (!$('#vaultConsent').checked) {
      status(
        'Confirm the cloud storage notice first.',
        true
      );

      return;
    }

    setBusy(true);

    status('Preserving investigation snapshot...');

    try {
      const workspace = readWorkspace();

      const passed = workspace.checks.filter(
        check => matchingEvidence(
          workspace.lines,
          check.expected
        ).length > 0
      ).length;

      const source = {
        title: workspace.title,
        notes: workspace.notes,
        contract: document.getElementById('checks').value
      };

      const investigation =
        getMatchingInvestigation(source);

      await vaultRequest('POST', {
        title: workspace.title,

        totalChecks: workspace.checks.length,

        passedChecks: passed,

        report: {
          notes: workspace.notes,

          contract:
            document.getElementById('checks').value,

          findings: investigation?.findings || [],
          investigation: investigation || null
        }
      });

      status(investigation
        ? 'Investigation and AI findings saved successfully.'
        : 'Evidence snapshot saved. No matching AI investigation available.');

      await load();

    } catch (error) {
      status(error.message, true);

    } finally {
      setBusy(false);
    }
  };
}
