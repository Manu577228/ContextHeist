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

import { mountArena } from '../components/arena.mjs';
import { mountGraph } from '../components/graph.mjs';
import { icon } from './icons.mjs';

const footer = document.querySelector('.footer');
const workspace = document.querySelector('.workspace');

const arena = document.createElement('div');
const graph = document.createElement('div');

arena.id = 'arenaMount';
graph.id = 'graphMount';

workspace.insertBefore(arena, footer);
workspace.insertBefore(graph, footer);

mountArena(arena);
mountGraph(graph);

const sidebar = document.querySelector('.sidebar');
const footerNav = sidebar.querySelector('.sidebar-footer');

const links = [
  {
    href: '#arena',
    label: 'Blind Arena',
    iconName: 'radar'
  },
  {
    href: '#knowledgeGraph',
    label: 'Knowledge Graph',
    iconName: 'network'
  }
];

links.forEach(item => {
  const link = document.createElement('a');

  link.className = 'nav-link';
  link.href = item.href;

  link.innerHTML =
    icon(item.iconName) + `<span>${item.label}</span>`;

  sidebar.insertBefore(link, footerNav);
});

function syncNavigation() {
  document.querySelectorAll('.nav-link').forEach(link => {
    const active = link.getAttribute('href') ===
      (location.hash || '#overview');

    link.classList.toggle('active', active);

    if (active) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

window.addEventListener('hashchange', syncNavigation);

syncNavigation();
