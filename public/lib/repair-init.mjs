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

import { mountRepair } from '../components/repair.mjs';
import { icon } from './icons.mjs';

const workspace = document.querySelector('.workspace');
const footer = document.querySelector('.footer');

if (!document.getElementById('repairMount')) {
  const container = document.createElement('div');

  container.id = 'repairMount';

  workspace.insertBefore(container, footer);

  mountRepair(container);
}

const sidebar = document.querySelector('.sidebar');

const footerNav = sidebar.querySelector(
  '.sidebar-footer'
);

if (!sidebar.querySelector('[href="#repair"]')) {
  const link = document.createElement('a');

  link.className = 'nav-link';
  link.href = '#repair';

  link.innerHTML =
    icon('shield') +
    '<span>Repair Intelligence</span>';

  sidebar.insertBefore(link, footerNav);
}

function syncNavigation() {
  document.querySelectorAll('.nav-link')
    .forEach(link => {
      const active =
        link.getAttribute('href') ===
        (location.hash || '#overview');

      link.classList.toggle('active', active);

      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
}

window.addEventListener(
  'hashchange',
  syncNavigation
);

syncNavigation();
