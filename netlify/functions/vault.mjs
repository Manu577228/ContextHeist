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

import { validateVaultFindings } from '../../public/lib/vault-validator.mjs';
import { getDatabase } from '@netlify/database';
import { createHash } from 'node:crypto';

const response = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    }
  });

function getOwner(request) {
  const token = request.headers.get('x-workspace-token');

  if (!token || !/^[a-f0-9]{64}$/.test(token)) {
    return null;
  }

  return createHash('sha256')
    .update(token)
    .digest('hex');
}

export default async function handler(request) {
  const origin = request.headers.get('origin');

  if (
    origin &&
    origin !== new URL(request.url).origin
  ) {
    return response({ error: 'Origin not allowed.' }, 403);
  }

  const owner = getOwner(request);

  if (!owner) {
    return response({
      error: 'Invalid workspace token.'
    }, 401);
  }

  try {
    const db = getDatabase();

    if (request.method === 'GET') {
      const investigations = await db.sql`
        SELECT
          id,
          title,
          evidence_score,
          total_checks,
          passed_checks,
          findings_count,
          matched_citations,
          report,
          created_at
        FROM investigations
        WHERE owner_hash = ${owner}
        ORDER BY created_at DESC
        LIMIT 50
      `;

      return response({ investigations });
    }

    if (request.method === 'POST') {
      const raw = await request.text();

      if (raw.length > 60000) {
        return response({
          error: 'Report exceeds supported size.'
        }, 413);
      }

      let data;

      try {
        data = JSON.parse(raw);
      } catch {
        return response({
          error: 'Invalid JSON.'
        }, 400);
      }

      if (!data || typeof data !== 'object') {
        return response({ error: 'Invalid report.' }, 400);
      }

      const title = String(data.title || '').trim();

      if (!title || title.length > 200) {
        return response({
          error: 'Invalid investigation title.'
        }, 400);
      }

      const total = data.totalChecks;
      const passed = data.passedChecks;

      if (
        !Number.isInteger(total) ||
        !Number.isInteger(passed) ||
        total < 1 ||
        total > 30 ||
        passed < 0 ||
        passed > total
      ) {
        return response({
          error: 'Invalid evidence statistics.'
        }, 400);
      }

      const score = Math.round(
        passed / total * 100
      );

      const report = data.report;

      if (
        !report ||
        typeof report.notes !== 'string' ||
        typeof report.contract !== 'string' ||
        report.notes.length > 24000 ||
        report.contract.length > 12000
      ) {
        return response({
          error: 'Invalid investigation snapshot.'
        }, 400);
      }

      const {
        findings,
        citationCount
      } = validateVaultFindings(
        report.notes,
        report.findings
      );

      const metadata = report.investigation;

      const investigation = metadata &&
        typeof metadata === 'object'
        ? {
            summary: String(metadata.summary || '')
              .slice(0, 4000),
            provider: String(metadata.provider || '')
              .slice(0, 100),
            model: String(metadata.model || '')
              .slice(0, 100),
            generatedAt: String(metadata.generatedAt || '')
              .slice(0, 100),
            verifiedCitations: citationCount,
            findings,
            provenance: 'client-submitted investigation'
          }
        : null;

      const safeReport = {
        notes: report.notes,
        contract: report.contract,
        findings,
        investigation,
        source: 'user-saved snapshot'
      };

      const rows = await db.sql`
        INSERT INTO investigations (
          owner_hash,
          title,
          evidence_score,
          total_checks,
          passed_checks,
          findings_count,
          matched_citations,
          report
        )

        SELECT
          ${owner},
          ${title},
          ${score},
          ${total},
          ${passed},
          ${findings.length},
          ${citationCount},
          ${JSON.stringify(safeReport)}::jsonb

        WHERE (
          SELECT COUNT(*)
          FROM investigations
          WHERE owner_hash = ${owner}
        ) < 50

        RETURNING id, created_at
      `;

      if (!rows.length) {
        return response({
          error: 'Workspace limit reached. Delete an older report.'
        }, 409);
      }

      return response({
        saved: true,
        investigation: rows[0]
      }, 201);
    }

    if (request.method === 'DELETE') {
      const id = new URL(request.url)
        .searchParams.get('id');

      if (
        !id ||
        !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id)
      ) {
        return response({
          error: 'Invalid investigation ID.'
        }, 400);
      }

      const rows = await db.sql`
        DELETE FROM investigations
        WHERE id = ${id}::uuid
          AND owner_hash = ${owner}
        RETURNING id
      `;

      if (!rows.length) {
        return response({
          error: 'Investigation not found.'
        }, 404);
      }

      return response({ deleted: true });
    }

    return response({
      error: 'Method not allowed.'
    }, 405);

  } catch (error) {
    console.error(
      'Vault operation failed:',
      error.name
    );

    return response({
      error: 'Database operation unavailable.'
    }, 503);
  }
}

export const config = {
  rateLimit: {
    action: 'rate_limit',
    windowLimit: 20,
    windowSize: 60,
    aggregateBy: ['ip']
  }
};
