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

export function mountCommandPalette() {
  if (document.getElementById('commandPalette')) return;

  const dialog = document.createElement('dialog');

  dialog.id = 'commandPalette';
  dialog.className = 'command-palette';
  dialog.setAttribute('aria-label', 'Workspace commands');

  dialog.innerHTML = `
    <div class="command-search">
      ${icon('radar')}

      <input
        id="commandInput"
        placeholder="Search commands..."
        autocomplete="off"
        aria-label="Search workspace commands"
      >

      <kbd>ESC</kbd>
    </div>

    <div class="command-heading">
      WORKSPACE COMMANDS
    </div>

    <div id="commandResults"
         class="command-results"></div>

    <div class="command-footer">
      <span><kbd>↑</kbd> <kbd>↓</kbd> Navigate</span>
      <span><kbd>↵</kbd> Execute</span>
      <span>CONTEXTHEIST</span>
    </div>
  `;

  document.body.append(dialog);

  const input = dialog.querySelector('#commandInput');
  const results = dialog.querySelector('#commandResults');

  let filtered = [];
  let selected = 0;
  let previousFocus = null;

  function navigate(id) {
    const target = document.getElementById(id);

    if (!target) return;

    location.hash = '#' + id;

    target.scrollIntoView({
      behavior: matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  const actions = [
    {
      label: 'Workspace overview',
      group: 'Navigation',
      symbol: 'dashboard',
      id: 'overview'
    },
    {
      label: 'Handover Studio',
      group: 'Navigation',
      symbol: 'document',
      id: 'studio'
    },
    {
      label: 'Evidence analysis',
      group: 'Intelligence',
      symbol: 'radar',
      id: 'evidence'
    },
    {
      label: 'Knowledge graph',
      group: 'Intelligence',
      symbol: 'network',
      id: 'knowledgeGraph'
    },
    {
      label: 'Repair Intelligence Studio',
      group: 'Recovery',
      symbol: 'shield',
      id: 'repair'
    },
    {
      label: 'Intelligence Vault',
      group: 'Storage',
      symbol: 'database',
      id: 'vault'
    },
    {
      label: 'Guided investigation',
      group: 'Experience',
      symbol: 'fingerprint',
      id: 'guidedDemo'
    },
    {
      label: 'Run evidence evaluation',
      group: 'Actions',
      symbol: 'play',
      button: 'run'
    },
    {
      label: 'Capture repair baseline',
      group: 'Actions',
      symbol: 'document',
      button: 'repairCapture'
    },
    {
      label: 'Retest repaired notes',
      group: 'Actions',
      symbol: 'shield',
      button: 'repairRetest'
    },
    {
      label: 'Load saved investigations',
      group: 'Actions',
      symbol: 'database',
      button: 'vaultRefresh'
    }
  ];

  function available(action) {
    const target = document.getElementById(
      action.id || action.button
    );

    return target && !target.disabled;
  }

  function close() {
    dialog.close();
  }

  function execute(action) {
    if (!action) return;

    close();

    if (action.id) {
      navigate(action.id);
    } else {
      document.getElementById(action.button)?.click();
    }
  }

  function highlight(scroll = false) {
    const rows = results.querySelectorAll(
      '.command-item'
    );

    rows.forEach((row, index) => {
      row.classList.toggle(
        'selected',
        index === selected
      );
    });

    if (scroll) {
      rows[selected]?.scrollIntoView({
        block: 'nearest'
      });
    }
  }

  function render() {
    const query = input.value
      .trim()
      .toLowerCase();

    filtered = actions.filter(action =>
      available(action) &&
      `${action.label} ${action.group}`
        .toLowerCase()
        .includes(query)
    );

    selected = 0;

    results.replaceChildren();

    if (!filtered.length) {
      const empty = document.createElement('p');

      empty.className = 'command-empty';
      empty.textContent = 'No matching commands.';

      results.append(empty);
      return;
    }

    filtered.forEach((action, index) => {
      const button = document.createElement('button');

      button.className = 'command-item';
      button.type = 'button';

      const symbol = document.createElement('span');

      symbol.className = 'command-symbol';
      symbol.innerHTML = icon(action.symbol);

      const detail = document.createElement('span');

      detail.className = 'command-detail';

      const label = document.createElement('strong');
      label.textContent = action.label;

      const group = document.createElement('small');
      group.textContent = action.group;

      detail.append(label, group);

      const arrow = document.createElement('span');
      arrow.className = 'command-arrow';
      arrow.textContent = '↗';

      button.append(symbol, detail, arrow);

      button.addEventListener('mouseenter', () => {
        selected = index;
        highlight();
      });

      button.onclick = () => execute(action);

      results.append(button);
    });

    highlight();
  }

  function open() {
    if (dialog.open) return;

    previousFocus = document.activeElement;

    input.value = '';

    render();

    dialog.showModal();

    input.focus();
  }

  dialog.addEventListener('close', () => {
    previousFocus?.focus();
  });

  input.addEventListener('input', render);

  input.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();

      if (!filtered.length) return;

      selected = (selected + 1) % filtered.length;

      highlight(true);
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();

      if (!filtered.length) return;

      selected =
        (selected - 1 + filtered.length) %
        filtered.length;

      highlight(true);
    }

    if (event.key === 'Enter') {
      event.preventDefault();

      execute(filtered[selected]);
    }
  });

  document.addEventListener('keydown', event => {
    if (
      (event.metaKey || event.ctrlKey) &&
      event.key.toLowerCase() === 'k'
    ) {
      event.preventDefault();

      dialog.open ? close() : open();
    }
  });

  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;

    const bounds = dialog.getBoundingClientRect();

    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    ) {
      close();
    }
  });

  const trigger = document.createElement('button');

  trigger.className = 'command-trigger';
  trigger.type = 'button';

  trigger.setAttribute(
    'aria-label',
    'Open command palette'
  );

  trigger.innerHTML = `
    ${icon('radar')}
    <span>Quick commands</span>
    <kbd>⌘ K</kbd>
  `;

  trigger.onclick = open;

  const sidebar = document.querySelector('.sidebar');

  if (sidebar) {
    sidebar.append(trigger);
  } else {
    document.body.append(trigger);
  }
}
