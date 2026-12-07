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

const TOKEN_KEY = 'contextheist.workspace.token';

export function workspaceToken() {
  let token = localStorage.getItem(TOKEN_KEY);

  if (!token || !/^[a-f0-9]{64}$/.test(token)) {
    const bytes = crypto.getRandomValues(
      new Uint8Array(32)
    );

    token = Array.from(bytes)
      .map(byte => byte.toString(16).padStart(2, '0'))
      .join('');

    localStorage.setItem(TOKEN_KEY, token);
  }

  return token;
}

export async function vaultRequest(
  method = 'GET',
  data = null,
  id = null
) {
  const url = new URL(
    '/.netlify/functions/vault',
    location.origin
  );

  if (id) {
    url.searchParams.set('id', id);
  }

  const response = await fetch(url, {
    method,

    headers: {
      'Content-Type': 'application/json',
      'X-Workspace-Token': workspaceToken()
    },

    body: data ? JSON.stringify(data) : undefined,

    signal: AbortSignal.timeout(20000)
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error || 'Vault operation failed.'
    );
  }

  return result;
}
