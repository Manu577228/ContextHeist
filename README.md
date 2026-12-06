# ContextHeist
A minimal handover readiness lab. Open the fictional release handover, run explicit phrase checks, apply sample repairs, and export evidence. AI reviewer uses Netlify AI Gateway through a server-side function.

## Run locally
`python3 -m http.server 8000 --directory public` (demo only; AI route requires Netlify). Open http://localhost:8000. Run `node --test tests/*.test.mjs`.

## Deploy
Import this folder as a Git repository in Netlify; netlify.toml sets the publish and function directories. Enable AI Gateway and verify a supported model; optionally set CONTEXTHEIST_MODEL. Test /api/analyze on the live site. Before public access, implement durable rate limiting/authentication and set spend controls. Never submit confidential data.

## Limitations
Demo checks are literal phrase matches against fixed fictional reference answers; they do not prove successful task execution and can be fooled by negation. AI suggestions are advisory only. No database, custom task authoring, authentication, or live sandbox yet. No live gateway or browser verification performed. This is a starter, not a completed submission.

## v0.2 — Custom challenges
Define an evidence contract with one `question | required phrase` per line. Run to establish a baseline, edit verified notes, and rerun. Changing the scenario name or contract resets the baseline. Evidence includes source line numbers. The browser stores the last run locally; there is no cloud sync. Export JSON for reproducibility. Literal phrase checks can miss paraphrases or match negated statements and do not prove execution. Fictional repair shortcuts are only provided for matching demo checks. AI analysis remains advisory and requires a configured deployment.
