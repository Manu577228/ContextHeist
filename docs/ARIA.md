# ARIA — ContextHeist Evidence Intelligence Ambassador

ARIA is an optional read-only documentation companion, separate from the AI Context Detective. ARIA now defaults to live, on-device Kokoro neural speech (Bella, Heart, Sarah or Emma). No ElevenLabs calls or API keys are needed by the new guide.

[Watch the complete 4K Anvi-narrated demo](https://drive.google.com/file/d/1b_BAnanyuTCjIgtHj6l7CExUF8-uoYrG/view?usp=drive_link) · [Main README](../README.md) · [Agent configuration](ambassador/agent-config.json) · [Agent prompt](ambassador/prompt.md)

[Open the independent voice guide](https://hydrogrid-agentic-desk.vercel.app/aria/contextheist/)

## Ask ARIA — source-backed reference answers

| Question | Answer |
| --- | --- |
| What is ContextHeist? | A workspace that detects missing handover context, collects human-confirmed repairs, verifies explicit evidence and preserves investigation snapshots. |
| What did the demo prove? | A fictional release improved from 1/4 to 4/4 literal checks, +75 percentage points. The Arena matched all four answers and supporting citations. This is not a production outcome. |
| How does the AI Detective work? | Consent-based Netlify AI Gateway investigation returns advisory findings and clarification questions; exact quotations are validated. The recorded run produced four findings, three high priority and zero matched quotations. |
| What is the evidence algorithm? | Normalize the required phrase and source lines, locate the first literal match, and compute matched/total coverage. |
| How does Blind Arena verify a response? | The answer and a captured source line must both contain the expected phrase. Manual or automatic source selection is supported. |
| How are repairs compared? | Use the unchanged contract and partition requirements into recovered, retained, regressed and unresolved. The later 100%→100% retest demonstrates stability, not another gain. |
| How does Netlify Database fit? | A workspace token scopes saved snapshots; the server hashes it and uses parameterized owner-scoped SQL. It is not full enterprise identity. |
| What has been tested? | Application CI #57 passed; browser smoke mocks AI and Vault transport. Earlier production tests are separate checkpoints. |
| Does ARIA need my API key? | The independent guide does not require visitor credentials or model credits. Browser microphone recognition may use a browser-provider service. |

## Demo chapters

- 00:00–00:50 — guided investigation and original evidence.
- 00:50–01:14 — advisory AI findings.
- 01:14–02:05 — confirmed repairs and 25% to 100% coverage.
- 02:05–02:58 — Blind Challenge Arena.
- 02:58–03:30 — evidence map and spatial graph.
- 03:30–04:09 — Intelligence Vault.
- 04:09–04:26 — 100% to 100% stability retest.
- 04:26–04:59 — exports and closing.

[Exact subtitles](demo/friday-release.srt) · [Technical dossier](../ENGINEERING-DOSSIER.md) · [Verification run #57](https://github.com/Manu577228/ContextHeist/actions/runs/48718673674)

## Voice configuration

The independent guide uses source-linked topic lookup and speech synthesis. Select a topic, type a question, or use microphone input where supported. [Kokoro](https://github.com/hexgrad/kokoro) synthesizes fresh audio per answer in a browser Web Worker. The first request downloads model files; Bella is selected by default and three other neural female voices are available. Device speech is a manually selected fallback, never an automatic substitution. If neither speech path works, the answer remains readable. This is not an unrestricted generative LLM. No changes are made to the historical ElevenLabs account configuration. Audio quality and live microphone behavior require an actual device test.

The original demo and Netlify submission remain unchanged. ARIA must never claim access to private handover content or execute application actions.
