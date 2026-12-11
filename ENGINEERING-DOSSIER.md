# ContextHeist — archived engineering dossier

> This is the previous README preserved as a dated engineering record. See the [current product README](README.md) for the December 11 demo and latest source edition. Deployment, test counts and screenshots below refer to their original checkpoints.

<p align="center"><img src="docs/assets/contextheist-dossier/hero.svg" width="100%" alt="ContextHeist — recover what knowledge transfer leaves behind. 39 automated tests; 12 of 12 repaired sample requirements; 50 percentage point improvement."></p>

<h1 align="center">C O N T E X T H E I S T</h1>

<p align="center"><b>Documentation tells you what was written.<br>ContextHeist reveals what was left behind.</b></p>

<p align="center">Evidence intelligence · Semantic investigation · Human-confirmed recovery</p>

<p align="center">
  <a href="https://contextheist-labs.netlify.app"><img src="https://img.shields.io/badge/OPEN_LIVE_WORKSPACE-FFFFFF?style=for-the-badge&amp;logo=netlify&amp;logoColor=111111" alt="Open live workspace"></a>
  <img src="https://img.shields.io/badge/RELEASE-v1.0.0-202329?style=for-the-badge" alt="Version 1.0.0">
  <img src="https://img.shields.io/badge/TESTS-39%2F39-CED2D8?style=for-the-badge" alt="39 of 39 tests">
</p>
<p align="center">Designed and engineered by <a href="https://github.com/Manu577228"><b>Manu Bharadwaj</b></a><br><sub>VANILLA JAVASCRIPT / NETLIFY FUNCTIONS / AI GATEWAY / POSTGRESQL</sub></p>

<p align="center"><a href="#the-experience">Judge walkthrough</a> · <a href="#engineering-the-evidence">Algorithms</a> · <a href="#system-architecture">Architecture</a> · <a href="#the-engineering-record">Engineering evidence</a> · <a href="#run-it-inspect-it-extend-it">Developer setup</a></p>

<p align="center"><a href="https://drive.google.com/file/d/15eOMaoo_A2PQOyTtrZZD4a0fgTDgVrL7/view?usp=drive_link"><img src="docs/assets/contextheist-dossier/product-demo.svg" width="100%" alt="ContextHeist — Original Product Walkthrough | Netlify Unwrapped 2026 | 4K UHD"></a></p>
<p align="center"><sub><b>ORIGINAL PRODUCT WALKTHROUGH / NETLIFY UNWRAPPED 2026</b> · 02:30 · 4K UHD · Narrated with italic subtitles · <a href="https://drive.google.com/file/d/15eOMaoo_A2PQOyTtrZZD4a0fgTDgVrL7/view?usp=drive_link">Watch on Google Drive</a></sub></p>
<p align="center"><sub>Original submission-era walkthrough. The live workspace includes subsequent Signature Edition interface refinements and automatic Arena citation matching; the core investigation workflow remains the same.</sub></p>

---

<p><img src="docs/assets/contextheist-dossier/chapter-01.svg" width="100%" alt="01 — The thesis"></p>

## The thesis

**The most dangerous part of a handover is often the part that was never written.**

A deployment guide can name the cloud provider without explaining rollback. A runbook can mention an incident without assigning its owner. A departing engineer can leave a thousand lines of documentation and still leave the next engineer without the one detail that matters.

The problem is not simply document generation. It is the gap between *what a document contains* and *what its recipient needs to know*.

ContextHeist makes that gap inspectable. Define what should be known, find supporting evidence, interrogate ambiguities, recover missing information from a human, and test the same requirements again.

| Conventional handover | ContextHeist |
| :--- | :--- |
| Notes are the deliverable | Notes are the starting point of an investigation |
| Completeness is assumed | Coverage is measured against explicit requirements |
| Answers may be unsupported | Answers are verified against a real source line, automatically matched or manually selected |
| AI advice may be accepted uncritically | AI findings are advisory and quotations are checked |
| Repairs overwrite history | A fixed baseline enables comparison; snapshots can be saved |

> **Core principle:** AI can propose a question. Evidence can support an answer. Only an authorized human can confirm missing operational knowledge.

<p><img src="docs/assets/contextheist-dossier/chapter-02.svg" width="100%" alt="02 — The experience"></p>

## The experience

### One investigation. Eight connected capabilities.

| Capability | Role in the investigation |
| :--- | :--- |
| **Handover Studio** | Capture a title, notes and a contract of 1–30 required phrases. |
| **Evidence Lab & Verification Report** | Evaluate coverage, show supporting lines, compare the current result with a baseline and export a report. |
| **AI Context Detective** | Use semantic analysis to surface ambiguities, ownership issues, dependencies and clarification questions. |
| **Blind Challenge Arena** | Verify answers and automatically match supporting source lines against a captured note snapshot; manual selection remains available. |
| **Knowledge Intelligence Graph** | Connect requirements to the document and expose unsupported nodes. |
| **Repair Intelligence Studio** | Retest repaired notes against a fixed contract; distinguish recovered, retained, regressed and unresolved requirements. |
| **Intelligence Vault** | Save, restore, compare, export and delete workspace-scoped investigation snapshots. |
| **Guided Investigation & Command Palette** | Discover the workflow through a fictional case and navigate quickly using keyboard shortcuts. |

### Judge walkthrough — 90 seconds

**[Launch ContextHeist](https://contextheist-labs.netlify.app)**. No source checkout is required for the deployed experience.

| Time | Action | What to inspect |
| :--- | :--- | :--- |
| 00:00–00:15 | Launch the guided investigation | Fictional case: four requirements, three missing details |
| 00:15–00:30 | Inspect the Evidence Lab and graph | Required phrases and their source connections |
| 00:30–00:50 | Capture a baseline and add confirmed clarifications | Keep the evidence contract unchanged |
| 00:50–01:05 | Retest the repaired notes | Coverage change and regressions |
| 01:05–01:20 | Open the Blind Challenge Arena | Enter an answer, click Verify response, and review the automatically matched source |
| 01:20–01:30 | Save a non-sensitive snapshot, then reload history | Netlify Database persistence |

The guided case is designed to work without AI credits. For a separate live semantic demonstration, consent to AI processing and run the Detective on synthetic notes. AI output can vary, so review the findings rather than promising a particular response.

### Author clarification briefing

After a live AI investigation, select **Copy author briefing** to turn the Detective's findings into a prioritized, human-readable question list for the handover author. The briefing includes severity, the question, operational impact, source-match status and space for confirmed answers. It copies to the clipboard, with a plain-text download fallback. It deliberately excludes the full raw notes, but generated questions may still contain source details; review before sharing.

If the source changes, refresh the investigation before sharing a briefing. Confirmed repairs also reject a changed workspace, while allowing successive clarifications from the same investigation. This preserves the distinction between AI suggestions and human-confirmed information.

`npm test` now invokes the Node regression suite, including author-briefing tests. The historical test counts below refer to their stated checkpoints.

### A real demonstration record — fictional Project Phoenix

<p><img src="docs/assets/contextheist-dossier/recovery.svg" width="100%" alt="Project Phoenix: 6 of 12 baseline checks matched; 12 of 12 after repair; 50 percentage point improvement."></p>

The application output recorded **6/12 → 12/12** in its Verification Report, a fully matched graph and one saved cloud snapshot at 100% coverage on 6 December 2026. The project is fictional; the displayed coverage result came from the application, not an invented benchmark.

| Initially absent required phrase | Human-supplied clarification |
| :--- | :--- |
| `previous stable release` | Deployment rollback |
| `incident commander` | Critical escalation ownership |
| `AWS Secrets Manager` | Credential storage policy |
| `smoke tests` | Deployment verification |
| `30 minutes` | Disaster recovery objective |
| `engineering runbook` | Operational documentation location |

The original sample had six of twelve literal checks satisfied. Six more were recovered through supplied clarifications. This does **not** establish that the procedures would work in production.

<p><img src="docs/assets/contextheist-dossier/chapter-03.svg" width="100%" alt="03 — The intelligence loop"></p>

## The intelligence loop

<p><img src="docs/assets/contextheist-dossier/intelligence-loop.gif" width="100%" alt="Animated workflow: capture, detect, confirm, retest and preserve."></p>

*Illustrated execution trace, not a recording of the application.*

The workflow separates two kinds of intelligence that should not be confused:

| | Deterministic evidence | Semantic investigation |
| :--- | :--- | :--- |
| **Question** | Is the required phrase present? | What information might still be missing or ambiguous? |
| **Input** | Notes + fixed evidence contract | Notes + investigation context |
| **Mechanism** | Normalized literal matching | Configured language model through Netlify AI Gateway |
| **Output** | Matched line or gap; reproducible coverage | Advisory findings, impact and clarification questions |
| **Boundary** | Phrase presence is not semantic entailment | Model judgment is not an authoritative operational fact |

AI findings are not automatically repaired. An explicit human action adds confirmed information to the notes. A subsequent evaluation can then measure the effect.

<p><img src="docs/assets/contextheist-dossier/chapter-04.svg" width="100%" alt="04 — Engineering the evidence"></p>

## Engineering the evidence

<p><img src="docs/assets/contextheist-dossier/evidence-trace.gif" width="100%" alt="Evidence matching trace from requirement through normalization to source line, evidence lab, arena and repair comparison."></p>

### 4.1 — A contract, not a vague score

Each requirement is a question and a required phrase. For example:

```text
Where should deployments be validated? | staging
How should a failed deployment be reverted? | previous stable release
```

For requirement `i`, let `M(i)` be 1 when its nonblank normalized phrase is found by the literal evidence matcher, or 0 otherwise. With `N` valid requirements:

```text
Coverage = 100 × sum(M(i)) / N
```

The engine normalizes whitespace and case. It rejects malformed or empty contracts, and blank expected phrases cannot pass. Matching lines remain available for inspection.

**A deliberate limitation:** a phrase can appear in an unrelated sentence. For example, `AWS` can match a credential-storage statement before the actual hosting statement. The Project Phoenix output exhibited exactly this behavior. Therefore a matched line must still be checked for relevance to the question; literal coverage must not be relabeled as semantic proof.

### 4.2 — Answer plus evidence

The Blind Challenge Arena uses an investigation snapshot, not a changing editor. A response passes only when both the answer and an actual source line contain the normalized required phrase.

**Updated workflow — 8 December 2026**

1. Start an investigation after updating the handover notes and running the evidence challenge.
2. Enter an answer and click **Verify response**. If no source was manually selected, the Arena searches the captured notes for a matching line and attaches it automatically.
3. Review the answer and citation results, then continue to the next question. Manual source selection and the optional citation-preview button remain available.
4. If the answer or source does not match, revise it without recording a failed attempt, explicitly record an unverified response, or choose **Insufficient context**.
5. Review the final answer-match, citation-match and fully verified counts. Export attempts to inspect the chosen line numbers and assisted-selection flags.

If the notes or contract change, restart the investigation to capture a fresh snapshot. Automatic citations never manufacture missing evidence, override a manually selected source, or certify semantic correctness.

| Friday release question (fictional) | Required answer |
| :--- | :--- |
| Which pipeline should I run? | `approved release pipeline` |
| Which staging URL should I test? | `https://staging.example.com` |
| Who is the release approver? | `Morgan Lee` |
| How do I roll back? | `restore the previous deployment` |

With these phrases in the handover notes, the browser regression test verifies all four responses without manual citation clicks. The resulting 100% is a literal contract score, not an independent assessment of operational competence.

### 4.3 — Citation integrity

The semantic engine requests structured findings. Quotation validation checks whether the returned quotation is present at its claimed source line. An invented quote, incorrect line number or out-of-range citation cannot qualify as matched evidence. Uncited findings remain reviewable as suggestions.

<p><img src="docs/assets/contextheist-dossier/citation-validation.gif" width="100%" alt="Illustrative citation validation animation comparing a valid quotation with an invented one."></p>

*Illustrated validation trace. Exact quotation matching is not a proof that the AI's interpretation is correct.*

The application also associates the latest AI investigation with its source title, notes and contract. Editing that source invalidates the match to an older result. Saving changed notes does not silently attach the stale investigation.

### 4.4 — Recovery without moving the goalposts

Let `B` and `R` denote the matched requirement sets before and after repair, under the same fixed contract.

| Metric | Set definition | Interpretation |
| :--- | :--- | :--- |
| Recovered | `R − B` | Newly matched |
| Retained | `B ∩ R` | Matched before and after |
| Regressed | `B − R` | Previously matched, now missing |
| Unresolved | `U − (B ∪ R)` | Missing in both |

Here `U` is the fixed set of requirements. Together these four categories partition the contract. Changing the expected answers or removing requirements invalidates the comparison rather than manufacturing a higher score.

```text
Change in percentage points = 100 × (|R| − |B|) / |U|
                            = 100 × (recovered − regressed) / |U|
```

<p><img src="docs/assets/contextheist-dossier/repair-comparison.gif" width="100%" alt="Illustrated Project Phoenix recovery of six missing requirements from 50 to 100 percent coverage."></p>

*Illustration of the observed sample coverage change, not a recording of Repair Intelligence Studio. Its locked baseline is held in memory for the page session.*

### 4.5 — Implementation index

| Mechanism | Implementation |
| :--- | :--- |
| Core evidence evaluation | [`public/engine.mjs`](public/engine.mjs) |
| Shared source handling and matching | [`public/lib/evidence.mjs`](public/lib/evidence.mjs) |
| Answer and citation interaction | [`public/components/arena.mjs`](public/components/arena.mjs) |
| Interactive evidence graph | [`public/components/graph.mjs`](public/components/graph.mjs) |
| Source-associated AI state | [`public/lib/investigation-state.mjs`](public/lib/investigation-state.mjs) |
| AI request and result validation | [`netlify/functions/investigate.mjs`](netlify/functions/investigate.mjs) |
| Fixed-contract repair interaction | [`public/components/repair.mjs`](public/components/repair.mjs) |
| Saved citation validation | [`public/lib/vault-validator.mjs`](public/lib/vault-validator.mjs) |
| Workspace-scoped persistence | [`netlify/functions/vault.mjs`](netlify/functions/vault.mjs) |

<p><img src="docs/assets/contextheist-dossier/chapter-05.svg" width="100%" alt="05 — System architecture"></p>

## System architecture

<p><img src="docs/assets/contextheist-dossier/architecture.gif" width="100%" alt="Browser handover branches to local evidence engine, AI Detective and Vault. Detective calls investigate function and AI Gateway; Vault calls vault function and managed PostgreSQL."></p>

*Logical topology. Connections represent the intended component responsibilities, not a captured network trace. The human review and repair loop is in the browser.*

### Technology stack

| Layer | Implementation |
| :--- | :--- |
| Client | HTML5, CSS3, JavaScript ES modules |
| Design | Signature Edition: editorial typography, white-first light/dark themes, original animated SVG artwork, spatial evidence visualization and responsive layouts |
| Local intelligence | Deterministic evidence matching and fixed-contract comparison |
| Server boundary | Netlify Functions |
| Semantic provider | Netlify AI Gateway, configured GPT-4o mini |
| Cloud persistence | Netlify Database, managed PostgreSQL |
| Automated verification | Node.js built-in test runner |
| Deployment | Netlify production deployment |

The application retains a native JavaScript architecture rather than adding a frontend framework for its own sake. Its deterministic evaluation can operate without a model request; cloud history and AI investigation have explicit external-service boundaries.

<p><img src="docs/assets/contextheist-dossier/chapter-06.svg" width="100%" alt="06 — Netlify, as infrastructure"></p>

## Netlify, as infrastructure

Netlify is not just the hosting destination. It provides the production execution, model access and database persistence that connect the investigation workflow.

| Service | Product responsibility | Recorded production evidence |
| :--- | :--- | :--- |
| **Netlify Deploy** | Publish static client and backend functions | Live production deployment; 47 files, two functions |
| **Netlify Functions** | Validate incoming requests and isolate server-side integrations | `investigate.mjs` and `vault.mjs` bundled |
| **Netlify AI Gateway** | Semantic investigation using a configured model | Earlier HTTP 200 investigation with a matched citation |
| **Netlify Database** | Durable workspace-scoped investigation snapshots | Create, retrieve and delete verified in an earlier production smoke test; later sample snapshot visible in UI |

### Cloud trust boundaries

```mermaid
flowchart LR
    B[Browser workspace] -->|Consent + source| I[Investigate function]
    I -->|Server-side request| A[Netlify AI Gateway]
    A -->|Structured findings| I
    I -->|Validated quotations + advisory findings| B
    B -->|Consent + workspace token + snapshot| V[Vault function]
    V -->|Hash token + parameterized owner-scoped SQL| D[(PostgreSQL)]
    D -->|Scoped records| V
    V -->|Snapshot response| B
```

The browser-generated workspace token is an access capability, not an organizational login. The backend hashes it and uses owner-scoped queries. A lost browser token may make snapshots inaccessible. Treat the token as sensitive, even though the demo content itself is fictional.

| API | Operation |
| :--- | :--- |
| `POST /.netlify/functions/investigate` | Request a semantic investigation |
| `GET /.netlify/functions/vault` | List workspace snapshots |
| `POST /.netlify/functions/vault` | Save a workspace snapshot |
| `DELETE /.netlify/functions/vault` | Delete a scoped snapshot |

Vault requests use the workspace token header `X-Workspace-Token`. Do not publish tokens or service credentials. Use the UI consent flow when demonstrating the application.

<p><img src="docs/assets/contextheist-dossier/chapter-07.svg" width="100%" alt="07 — The engineering record"></p>

## The engineering record

**Recorded checkpoint — 6 December 2026.** These results are scoped to the supplied release logs and application output, not a third-party security audit.

| Check | Recorded result | Basis |
| :--- | :--- | :--- |
| Automated regression suite | **39 passed / 0 failed / 0 skipped** | Terminal output |
| Test runtime | 50.431209 ms | One local run; not a benchmark |
| Production deployment | **Live** | Netlify CLI |
| Deployment payload | 47 files, two functions | Netlify CLI |
| Build duration | 4.4 s | One production build |
| Release checkpoint | `f268553`, tag `v1.0.0` | Git output |
| AI integration | HTTP 200 with matched citation in an earlier smoke test | Production test output |
| Database lifecycle | Create, read, delete | Earlier production smoke test |
| Phoenix evidence coverage | 6/12 → 12/12 | Application Verification Report |
| Phoenix graph | 12/12 requirements matched | Application output |
| Phoenix cloud history | One snapshot; 100% latest coverage | Application output |
| Browser challenge (6 Dec) | Developer reported working | Historical checkpoint; see the updated regression record below |
| Latest saved AI association | No matching AI investigation available | Latest application output |
| Latest Repair Studio comparison | Retest required after workspace change | Latest application output |

Production checkpoint: [deployed application](https://contextheist-labs.netlify.app) · [deployment-specific URL](https://6b151fa6d155dc2256089532--contextheist-labs.netlify.app)

### 8 December 2026 — Signature Edition and Arena verification update

| Check | Recorded result |
| :--- | :--- |
| Existing automated regression suite | Passed |
| Browser integration smoke | Passed |
| Friday release Arena with automatic citations | 4/4 verified in automated browser test |
| Incorrect answer | Remains unverified and editable |
| Incorrect manually selected citation | Remains unverified until corrected |
| Live application | Developer reported the updated workflow working |

[GitHub Actions verification run](https://github.com/Manu577228/ContextHeist/actions/runs/48045054656) · [Arena implementation](public/components/arena.mjs) · [Browser regression script](scripts/atelier-smoke.mjs) · [Verification commit](https://github.com/Manu577228/ContextHeist/commit/f1895e688eeebb03369a4e0cda470ef722278013)

The browser test uses mocked AI and Vault transport; it does not independently verify production AI or database services. The automated 4/4 Friday release result is distinct from the historical 12/12 Phoenix evidence coverage.

### What the tests cover

- Baseline evaluation, repaired sample coverage, case and whitespace normalization.
- Malformed contracts, blank requirements and invalid investigation input.
- Answer validation requiring source evidence, automatic citation matching, explicit manual selection, editable failures, and the four-question Friday release browser regression.
- Invented quotations, wrong source lines, out-of-range citations and malformed AI results.
- Source association and invalidation when notes or contracts change.
- Saved quotation validation and duplicate citation handling.
- Recovery, retention, regression and fixed-contract comparison constraints.

### Security and limitations — read before using real data

- The application is a hackathon prototype, not a compliance, operational-readiness or security certification system.
- Use synthetic or appropriately authorized non-sensitive data. AI processing and cloud storage require separate consent. Never paste credentials, confidential documents or personal data.
- Phrase matches may be unrelated, negated or misleading. The model can hallucinate or overlook a requirement. Exact citation matching does not verify entailment.
- Browser-token scoping is not full enterprise authentication, authorization or recovery. Client-submitted statistics and AI provenance are not independently authenticated.
- Endpoint rate-limit enforcement and concurrent quota behavior have not been independently established. The saved-record cap is not a concurrency guarantee.
- The automated Friday release Arena achieved 4/4 with automatic citation matching. A completed 12/12 Phoenix Arena score and fresh Phoenix Repair Studio comparison have not been established; the observed 6/12 → 12/12 Verification Report measures a separate property.
- Local AI access previously returned HTTP 403; production AI access succeeded. Local service integration depends on the developer's Netlify configuration.
- No claim is made about autonomous remediation, actual incident recovery times, organization-wide outcomes or production-grade security.

<p><img src="docs/assets/contextheist-dossier/chapter-08.svg" width="100%" alt="08 — Run it. Inspect it. Extend it."></p>

## Run it. Inspect it. Extend it.

### Quick start

Clone the repository from its GitHub page, enter the checkout, and install the project dependencies. Use a compatible Node.js runtime and an authenticated Netlify CLI.

```bash
npm install
node --test tests/*.mjs
netlify login
netlify link
netlify dev
```

Open the URL printed by the CLI. Link only to a Netlify project you are authorized to use. AI Gateway and Netlify Database must be configured for the linked project; local integration is not guaranteed by the static client alone.

<details>
<summary><b>Production deployment and database migration safety</b></summary>

```bash
node --test tests/*.mjs
git diff --check
netlify deploy --prod --dir=public
```

Deploy only to an authorized linked project. Existing applied database migrations must keep their original names and contents. Do not rename, reset or edit the production migration history to resolve a local status discrepancy. Never commit service credentials or local Netlify authentication data.

</details>

### Repository map

| Location | Purpose |
| :--- | :--- |
| [`public/index.html`](public/index.html) | Application shell |
| [`public/app.mjs`](public/app.mjs) | Client entry point |
| [`public/engine.mjs`](public/engine.mjs) | Core evidence engine |
| [`public/components/`](public/components/) | Interactive investigation modules |
| [`public/lib/`](public/lib/) | Shared utilities, state and validation |
| [`netlify/functions/`](netlify/functions/) | Server-side AI and persistence boundaries |
| [`netlify/database/migrations/`](netlify/database/migrations/) | Database schema history |
| [`tests/`](tests/) | Automated regression evidence |
| [`docs/assets/contextheist-dossier/`](docs/assets/contextheist-dossier/) | Original README diagrams and illustrated traces |

### Reproduce the Phoenix sample

[Open the fictional Project Phoenix case](docs/PHOENIX.md) for the original notes, fixed contract, six repairs and a suggested validation sequence. Start in a clean demonstration workspace. Do not reset an existing investigation you intend to keep.

### What's beyond the prototype?

Organizational identity and collaboration, stronger semantic evidence verification, versioned contracts, richer provenance, configurable retention and authorized documentation integrations. These are future directions, not shipped functionality.

---

<p align="center"><b>KNOWLEDGE SHOULD SURVIVE THE HANDOVER.</b></p>
<p align="center"><sub>CONTEXTHEIST / FIELD DOSSIER / VOL. 01<br>Designed and built by Manu Bharadwaj · 2026</sub></p>
<p align="center"><a href="https://contextheist-labs.netlify.app">ENTER THE INVESTIGATION WORKSPACE</a></p>
