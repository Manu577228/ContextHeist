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

const scenario = {
  title: 'Case 001 — The Missing Release Handover',

  notes: [
    'Deploy the application to staging.',
    'Review the deployment checklist before release.',
    'Notify the team when deployment is complete.'
  ].join('\n'),

  checks: [
    'Which environment should be used? | staging',
    'How should a failed release be reverted? | previous release',
    'Who owns escalation? | release manager',
    'How should deployment be validated? | smoke tests'
  ].join('\n'),

  repairs: [
    'If deployment fails, restore the previous release.',
    'Escalate unresolved deployment failures to the release manager.',
    'Run smoke tests after deployment and confirm all checks pass.'
  ]
};

export function mountDemo(container) {
  container.innerHTML = `
    <section class="panel demo-launcher" id="guidedDemo">

      <div class="demo-decoration" aria-hidden="true">

        <svg viewBox="0 0 300 300">
          <g class="demo-orbit">

            <circle cx="150" cy="150" r="138"
              fill="none" stroke="#ffffff12"
              stroke-dasharray="3 8"/>

            <circle cx="150" cy="150" r="108"
              fill="none" stroke="#ffffff25"/>

            <circle cx="150" cy="12" r="4"
              fill="#ffffff"/>

            <circle cx="258" cy="150" r="3"
              fill="#aaaaaa"/>

          </g>

          <circle cx="150" cy="150" r="76"
            fill="none" stroke="#ffffff20"/>

          <circle cx="150" cy="150" r="48"
            fill="none" stroke="#ffffff10"/>
        </svg>

        <span class="demo-core">
          ${icon('fingerprint')}
        </span>

      </div>

      <div class="demo-content">

        <div class="demo-kicker">
          <span class="signal-dot"></span>
          INTERACTIVE PRODUCT EXPERIENCE
        </div>

        <h2>Every missing detail<br>
          <span class="silver-text">has a consequence.</span>
        </h2>

        <p>
          Enter a fictional workplace investigation.
          Discover missing knowledge, recover critical
          context and measure the improvement.
        </p>

        <div class="demo-tags">
          <span>01 Case</span>
          <span>04 Requirements</span>
          <span>03 Missing details</span>
        </div>

        <button id="demoLaunch">
          ${icon('play')}
          Launch guided investigation
        </button>

        <p class="small">
          Sample data · No AI credits required
        </p>

      </div>

    </section>

    <div id="demoCoach" class="demo-coach" hidden>

      <div class="demo-coach-top">

        <span id="demoStepCount"></span>

        <button id="demoExit"
          class="secondary demo-close"
          aria-label="Close guided investigation">
          ×
        </button>

      </div>

      <div class="demo-progress">
        <div id="demoProgress"></div>
      </div>

      <div class="demo-coach-icon" id="demoIcon"></div>

      <h3 id="demoTitle"></h3>

      <p id="demoDescription"></p>

      <div class="actions">

        <button id="demoNext">
          Continue
        </button>

      </div>

    </div>
  `;

  const $ = selector => document.getElementById(selector.slice(1));

  let step = 0;
  let active = false;
  let original = null;

  const fields = () => ({
    title: document.getElementById('title'),
    notes: document.getElementById('notes'),
    checks: document.getElementById('checks')
  });

  function updateWorkspace(data) {
    const inputs = fields();

    for (const key of Object.keys(inputs)) {
      inputs[key].value = data[key];

      inputs[key].dispatchEvent(
        new Event('input', { bubbles: true })
      );
    }

    document.getElementById('run').click();
  }

  function navigate(id) {
    location.hash = '#' + id;

    document.getElementById(id)?.scrollIntoView({
      block: 'start',
      behavior: window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches ? 'auto' : 'smooth'
    });
  }

  const stages = [
    {
      title: 'The investigation begins',
      description:
        'Three critical details are missing from this fictional release handover. Review the original evidence coverage.',
      target: 'evidence',
      symbol: 'radar',
      action: 'Lock original evidence',
      execute() {
        document.getElementById('repairCapture').click();
      }
    },

    {
      title: 'Follow the evidence',
      description:
        'The knowledge graph connects the handover to every requirement. Select a node to inspect its supporting evidence.',
      target: 'knowledgeGraph',
      symbol: 'network',
      action: 'Recover missing context',
      execute() {
        updateWorkspace({
          title: scenario.title,
          checks: scenario.checks,
          notes: scenario.notes + '\n\n' +
            scenario.repairs.join('\n')
        });
      }
    },

    {
      title: 'Reconstruct the handover',
      description:
        'Three fictional, author-confirmed clarifications have been added. The original evidence contract is unchanged.',
      target: 'studio',
      symbol: 'document',
      action: 'Verify improvements',
      execute() {
        document.getElementById('repairRetest').click();
      }
    },

    {
      title: 'Recovery verified',
      description:
        'Inspect the actual before-and-after comparison. ContextHeist measures recovered evidence and detects regressions under a fixed contract.',
      target: 'repair',
      symbol: 'shield',
      action: 'Finish investigation',
      execute() {}
    }
  ];

  function render() {
    const stage = stages[step];

    $('#demoStepCount').textContent =
      `INVESTIGATION / ${step + 1} OF ${stages.length}`;

    $('#demoProgress').style.width =
      `${(step + 1) / stages.length * 100}%`;

    $('#demoIcon').innerHTML =
      icon(stage.symbol, 'kinetic-float');

    $('#demoTitle').textContent = stage.title;

    $('#demoDescription').textContent =
      stage.description;

    $('#demoNext').textContent = stage.action;

    navigate(stage.target);
  }

  function close(restore = true) {
    active = false;

    $('#demoCoach').hidden = true;
    $('#demoLaunch').disabled = false;

    if (restore && original) {
      updateWorkspace(original);
    }

    original = null;
  }

  $('#demoLaunch').onclick = () => {
    if (active) return;

    if (!confirm(
      'Start a fictional guided investigation? Your current editor contents will be backed up for this session.'
    )) return;

    const inputs = fields();

    original = {
      title: inputs.title.value,
      notes: inputs.notes.value,
      checks: inputs.checks.value
    };

    updateWorkspace(scenario);

    active = true;
    step = 0;

    $('#demoLaunch').disabled = true;
    $('#demoCoach').hidden = false;

    render();
  };

  $('#demoNext').onclick = () => {
    if (!active) return;

    stages[step].execute();

    step++;

    if (step >= stages.length) {
      close(confirm(
        'Investigation complete. Restore your original editor contents?'
      ));

      return;
    }

    render();
  };

  $('#demoExit').onclick = () => {
    close(true);
  };
}
