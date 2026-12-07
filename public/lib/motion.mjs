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

import { icon } from './icons.mjs';

const reducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

document.querySelectorAll('[data-icon]').forEach(el => {
  el.innerHTML = icon(
    el.dataset.icon,
    el.dataset.animation || ''
  );
});

const panels = document.querySelectorAll('.panel');

panels.forEach(panel => {

  panel.addEventListener('pointermove', event => {

    if (reducedMotion.matches) return;

    const rect = panel.getBoundingClientRect();

    panel.style.setProperty(
      '--mx',
      `${event.clientX - rect.left}px`
    );

    panel.style.setProperty(
      '--my',
      `${event.clientY - rect.top}px`
    );

  });

});

const links = document.querySelectorAll('.nav-link');

function activateLink(hash) {

  links.forEach(link => {

    const active =
      link.getAttribute('href') === hash;

    link.classList.toggle('active', active);

    if (active) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }

  });

}

links.forEach(link => {

  link.addEventListener('click', () => {

    activateLink(link.getAttribute('href'));

  });

});

window.addEventListener('hashchange', () => {
  activateLink(location.hash || '#overview');
});

activateLink(location.hash || '#overview');

const aiButton = document.getElementById('ai');

const observer = new MutationObserver(() => {

  const svg = aiButton.querySelector('svg');

  if (!svg) return;

  svg.classList.toggle(
    'kinetic-breathe',
    aiButton.disabled
  );

});

observer.observe(aiButton, {
  attributes: true,
  attributeFilter: ['disabled']
});
