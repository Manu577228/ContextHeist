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

const icons = {
  database: `
    <ellipse cx="12" cy="5" rx="8" ry="3"/>
    <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/>
    <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>
    <path class="kinetic-breathe" d="M4 8c0 1.7 3.6 3 8 3s8-1.3 8-3"/>
  `,

  fingerprint: `
    <path d="M12 3a9 9 0 0 0-9 9"/>
    <path d="M12 3a9 9 0 0 1 9 9"/>
    <path d="M6 14v-2a6 6 0 0 1 12 0v3"/>
    <path d="M9 20v-8a3 3 0 0 1 6 0v4"/>
    <path d="M12 12v9M18 18l-1 3"/>
    <path class="scan-beam" d="M2 12h20"
          stroke-width=".8" opacity=".6"/>
  `,

  dashboard: `
    <rect x="3" y="3" width="7" height="7" rx="2"/>
    <rect x="14" y="3" width="7" height="7" rx="2"/>
    <rect x="3" y="14" width="7" height="7" rx="2"/>
    <rect x="14" y="14" width="7" height="7" rx="2"/>
  `,

  document: `
    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
    <path d="M14 3v6h6M8 13h8M8 17h5"/>
  `,

  radar: `
    <circle cx="12" cy="12" r="9"/>
    <circle cx="12" cy="12" r="5"/>
    <circle cx="12" cy="12" r="1"/>
    <g class="kinetic-orbit" style="transform-origin:12px 12px">
      <path d="M12 12l7-7" stroke-width="2"/>
    </g>
  `,

  brain: `
    <path d="M12 4v16M5 8a4 4 0 0 1 7-3"/>
    <path d="M19 8a4 4 0 0 0-7-3"/>
    <path d="M5 8a4 4 0 0 0-1 7"/>
    <path d="M19 8a4 4 0 0 1 1 7"/>
    <path d="M4 15a4 4 0 0 0 8 3"/>
    <path d="M20 15a4 4 0 0 1-8 3"/>
    <path d="M5 9h4v4M19 9h-4v4"/>
  `,

  shield: `
    <path d="M12 3l8 4v5c0 5-4 8-8 9-4-1-8-4-8-9V7z"/>
    <path d="m8 12 3 3 5-6"/>
  `,

  play: `
    <path d="m8 5 12 7-12 7z"/>
  `,

  reset: `
    <path d="M3 12a9 9 0 1 1 3 7"/>
    <path d="M3 5v7h7"/>
  `,

  plus: `
    <path d="M12 5v14M5 12h14"/>
  `,

  download: `
    <path d="M12 3v12m-5-5 5 5 5-5"/>
    <path d="M4 15v5h16v-5"/>
  `,

  network: `
    <circle cx="12" cy="5" r="3"/>
    <circle cx="5" cy="19" r="3"/>
    <circle cx="19" cy="19" r="3"/>
    <path class="flow-edge"
          d="M12 8v4H5v4M12 12h7v4"/>
  `,

  sparkles: `
    <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"/>
    <path d="M20 2v4M18 4h4"/>
  `
};

export function icon(name, animation = '') {
  const content = icons[name] || icons.sparkles;

  return `
    <svg
      class="icon ${animation}"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      ${content}
    </svg>
  `;
}
