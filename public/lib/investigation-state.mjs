let current = null;

function normalizeSource(source) {
  return {
    title: String(source.title ?? '').trim(),
    notes: String(source.notes ?? '').trim(),
    contract: String(source.contract ?? '').trim()
  };
}

export function rememberInvestigation(source, result) {
  current = {
    source: normalizeSource(source),
    result: structuredClone(result)
  };
}

export function clearInvestigation() {
  current = null;
}

export function getMatchingInvestigation(source) {
  if (!current) return null;

  const normalized = normalizeSource(source);

  for (const key of ['title', 'notes', 'contract']) {
    if (normalized[key] !== current.source[key]) {
      return null;
    }
  }

  return structuredClone(current.result);
}
