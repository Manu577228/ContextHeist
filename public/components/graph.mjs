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
  matchingEvidence
} from '../lib/evidence.mjs';

const NS = 'http://www.w3.org/2000/svg';

function svgElement(tag, attrs = {}, text) {
  const el = document.createElementNS(NS, tag);

  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }

  if (text !== undefined) el.textContent = text;

  return el;
}

export function mountGraph(container) {
  container.innerHTML = `
    <section id="knowledgeGraph" class="panel intelligence-panel">

      <div class="intelligence-heading">
        <div>
          <span class="eyebrow">CONNECTED INTELLIGENCE</span>

          <h2>
            <span class="icon-tile">
              ${icon('network', 'kinetic-float')}
            </span>
            Knowledge Intelligence Graph
          </h2>

          <p>Explore the relationships between notes and requirements.</p>
        </div>

        <button id="graphRefresh" class="secondary">
          ${icon('reset')}
          Rebuild graph
        </button>
      </div>

      <div class="graph-legend">
        <span>
          <i class="legend-line"></i>
          Verified evidence
        </span>

        <span>
          <i class="legend-line missing"></i>
          Missing context
        </span>
      </div>

      <div class="graph-shell" id="graphCanvas"></div>

      <div class="graph-inspector" id="graphInspector"
           aria-live="polite">
        Select a node to inspect its supporting evidence.
      </div>
    </section>
  `;

  const canvas = container.querySelector('#graphCanvas');
  const inspector = container.querySelector('#graphInspector');

  function render() {
    let data;

    try {
      data = readWorkspace();
    } catch (error) {
      canvas.replaceChildren();
      inspector.textContent = error.message;
      return;
    }

    canvas.replaceChildren();

    const W = 800;
    const rowHeight = 90;

    const H = Math.max(
      280,
      data.checks.length * rowHeight + 40
    );

    const rootX = 30;
    const rootW = 210;
    const rootH = 80;
    const rootY = H / 2 - rootH / 2;

    const childX = 410;
    const childW = 340;
    const childH = 64;

    const svg = svgElement('svg', {
      viewBox: `0 0 ${W} ${H}`,
      class: 'knowledge-svg',
      role: 'group',
      'aria-label': 'Interactive evidence dependency graph'
    });

    const defs = svgElement('defs');

    const gradient = svgElement('linearGradient', {
      id: 'graphGlass',
      x1: '0%',
      y1: '0%',
      x2: '100%',
      y2: '100%'
    });

    gradient.append(
      svgElement('stop', {
        offset: '0%',
        'stop-color': '#303030'
      }),
      svgElement('stop', {
        offset: '100%',
        'stop-color': '#141414'
      })
    );

    defs.append(gradient);
    svg.append(defs);

    const evaluated = data.checks.map(check => ({
      ...check,
      evidence: matchingEvidence(data.lines, check.expected)
    }));

    const edges = svgElement('g');
    const nodes = svgElement('g');

    evaluated.forEach((check, i) => {
      const y = 20 + i * rowHeight;
      const cy = y + childH / 2;

      const x1 = rootX + rootW;
      const y1 = rootY + rootH / 2;

      const verified = check.evidence.length > 0;

      const d =
        `M ${x1} ${y1} ` +
        `C ${x1 + 85} ${y1}, ${childX - 85} ${cy}, ${childX} ${cy}`;

      edges.append(svgElement('path', {
        d,
        class: `graph-edge ${verified ? 'verified' : 'missing'}`
      }));

      edges.append(svgElement('circle', {
        cx: childX,
        cy,
        r: 3,
        fill: verified ? '#eeeeee' : '#777777'
      }));

      const node = svgElement('g', {
        class: 'graph-node',
        tabindex: '0',
        role: 'button',
        'aria-label':
          `${check.question}: ${verified ? 'Verified' : 'Missing context'}`
      });

      node.append(svgElement('rect', {
        x: childX,
        y,
        width: childW,
        height: childH,
        rx: 13,
        fill: 'url(#graphGlass)',
        stroke: verified ? '#a3a3a3' : '#555555',
        'stroke-dasharray': verified ? '0' : '5 4'
      }));

      node.append(svgElement('circle', {
        cx: childX + 19,
        cy: y + 21,
        r: 4,
        stroke: '#cccccc',
        fill: verified ? '#ffffff' : 'none'
      }));

      const question = check.question.length > 37
        ? check.question.slice(0, 34) + '...'
        : check.question;

      node.append(svgElement('text', {
        x: childX + 33,
        y: y + 25,
        fill: '#eeeeee',
        'font-size': 12,
        'font-weight': 600
      }, question));

      node.append(svgElement('text', {
        x: childX + 33,
        y: y + 45,
        fill: '#aaaaaa',
        'font-size': 9,
        'letter-spacing': 1
      }, verified ? 'EVIDENCE VERIFIED' : 'MISSING CONTEXT'));

      function inspect() {
        inspector.textContent = verified
          ? `${check.question}\n\n` +
            check.evidence.map(line =>
              `Line ${line.number}: ${line.text}`
            ).join('\n')
          : `${check.question}\n\n` +
            `Required evidence not found: ${check.expected}`;
      }

      node.addEventListener('click', inspect);

      node.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          inspect();
        }
      });

      nodes.append(node);
    });

    const root = svgElement('g');

    root.append(svgElement('rect', {
      x: rootX,
      y: rootY,
      width: rootW,
      height: rootH,
      rx: 15,
      fill: 'url(#graphGlass)',
      stroke: '#aaaaaa'
    }));

    root.append(svgElement('text', {
      x: rootX + rootW / 2,
      y: rootY + 30,
      'text-anchor': 'middle',
      'font-size': 15,
      'font-weight': 700,
      fill: '#ffffff'
    }, 'Handover context'));

    const totalVerified = evaluated.filter(
      check => check.evidence.length
    ).length;

    root.append(svgElement('text', {
      x: rootX + rootW / 2,
      y: rootY + 51,
      'text-anchor': 'middle',
      'font-size': 11,
      fill: '#b0b0b0'
    }, `${totalVerified}/${evaluated.length} verified`));

    root.append(svgElement('circle', {
      cx: rootX + rootW,
      cy: rootY + rootH / 2,
      r: 4,
      fill: '#eeeeee'
    }));

    svg.append(edges, root, nodes);
    canvas.append(svg);

    inspector.textContent =
      `${totalVerified} of ${evaluated.length} requirements verified. ` +
      'Select a node to inspect its evidence.';
  }

  container.querySelector('#graphRefresh').onclick = render;

  document.getElementById('run')?.addEventListener('click', render);
  document.getElementById('reset')?.addEventListener('click', render);
  document.getElementById('new')?.addEventListener('click', render);

  let pending;

  function scheduleRender() {
    clearTimeout(pending);
    pending = setTimeout(render, 180);
  }

  document.getElementById('notes')?.addEventListener(
    'input', scheduleRender
  );

  document.getElementById('checks')?.addEventListener(
    'input', scheduleRender
  );

  render();
}
