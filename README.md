<div align="center">

# ◈ CONTEXTHEIST

### Recover what knowledge transfer leaves behind.

**AI-powered knowledge transfer verification, evidence intelligence
and measurable context recovery.**

[Live Application](https://contextheist-labs.netlify.app)

![Version](https://img.shields.io/badge/Version-1.0.0-black)
![Tests](https://img.shields.io/badge/Tests-39%20Passing-silver)
![Netlify](https://img.shields.io/badge/Deployment-Netlify-black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-silver)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-black)

</div>

---

## The Problem

Documentation does not guarantee knowledge transfer.

When engineers change teams, employees leave organizations,
or responsibilities move between individuals, critical
operational knowledge can disappear.

Traditional documentation tools help teams write information.

ContextHeist helps teams determine what information is missing,
whether existing evidence satisfies requirements, and whether
subsequent repairs improve knowledge coverage.

## The Solution

ContextHeist introduces an evidence-driven workflow:

**Capture → Investigate → Challenge → Repair → Retest → Preserve**

It combines deterministic evidence matching, semantic AI
investigation, interactive knowledge visualization and
persistent cloud storage.

## Core Capabilities

| Component | Capability |
|---|---|
| Handover Studio | Capture notes and structured evidence requirements |
| AI Context Detective | Discover semantic knowledge gaps |
| Blind Challenge Arena | Test knowledge transfer through answers and citations |
| Knowledge Intelligence Graph | Visualize relationships between requirements and evidence |
| Repair Intelligence Studio | Compare original and repaired documentation |
| Intelligence Vault | Persist and retrieve investigation snapshots |
| Guided Investigation | Explore a fictional recovery scenario |
| Command Palette | Navigate the workspace using keyboard shortcuts |

## System Architecture

```mermaid
flowchart TD
    A[ContextHeist Workspace] --> B[Handover Studio]
    B --> C[Deterministic Evidence Engine]
    B --> D[AI Context Detective]
    D --> E[Netlify AI Gateway]
    E --> F[GPT-4o mini]
    F --> G[Source Citation Validator]
    C --> H[Knowledge Intelligence Graph]
    C --> I[Blind Challenge Arena]
    C --> J[Repair Intelligence Studio]
    G --> J
    G --> K[Intelligence Vault API]
    J --> K
    K --> L[Netlify Database]
    L --> M[(PostgreSQL)]

    classDef mono fill:#171717,stroke:#aaaaaa,color:#ffffff
    class A,B,C,D,E,F,G,H,I,J,K,L,M mono

    linkStyle default stroke:#999999,stroke-width:2px
```

## Knowledge Recovery Workflow

```mermaid
flowchart LR
    A[Capture] --> B[Investigate]
    B --> C[Identify Gaps]
    C --> D[Confirm Information]
    D --> E[Repair Notes]
    E --> F[Retest]
    F --> G[Preserve Report]

    classDef mono fill:#171717,stroke:#aaaaaa,color:#ffffff
    class A,B,C,D,E,F,G mono

    linkStyle default stroke:#999999,stroke-width:2px
```

## Evidence Verification

ContextHeist separates two complementary forms of analysis.

### Deterministic Analysis

- Explicit evidence requirements
- Normalized phrase matching
- Source-line references
- Reproducible coverage scores
- Fixed-contract comparisons
- Regression detection

### Semantic AI Analysis

- Missing operational context
- Unclear responsibilities
- Ambiguous instructions
- Potential operational consequences
- Suggested clarification questions
- Human-confirmed repairs
- Source quotation validation

AI findings are advisory. A matched quotation does not
establish semantic correctness or operational readiness.

## Example Investigation

The fictional guided investigation begins with four
evidence requirements:

| Requirement | Original | Repaired |
|---|---|---|
| Deployment environment | Matched | Matched |
| Rollback instructions | Missing | Matched |
| Escalation ownership | Missing | Matched |
| Validation procedure | Missing | Matched |

**Original coverage:** 25%

**Repaired coverage:** 100%

**Improvement:** +75 percentage points

These values describe the supplied fictional demonstration,
not measured performance across real organizations.

## Netlify Integration

ContextHeist uses Netlify as its application infrastructure.

### Netlify AI Gateway

Provides semantic investigation through the configured
GPT-4o mini model.

### Netlify Functions

Serverless endpoints handle AI investigation,
source verification and workspace-scoped persistence.

### Netlify Database

Managed PostgreSQL stores investigation snapshots,
evidence statistics and validated quotations.

### Netlify Deployment

The application is deployed through Netlify's
production deployment workflow.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Architecture | Native ES Modules |
| Visualization | Interactive SVG |
| Animation | CSS and SVG |
| Backend | Netlify Functions |
| Artificial Intelligence | Netlify AI Gateway |
| Database | Netlify Database / PostgreSQL |
| Testing | Node.js Test Runner |
| Deployment | Netlify |

## Design Philosophy

ContextHeist uses a restrained monochrome visual language:

- Black, white and silver surfaces
- Glassmorphic components
- Animated SVG iconography
- Continuous graph connectors
- Kinetic evidence signals
- Responsive layouts
- Keyboard navigation
- Reduced-motion styling

## Local Development

Install the project dependencies:

```bash
npm install
```

Authenticate and link your Netlify project:

```bash
netlify login
netlify link
```

Start local development:

```bash
netlify dev
```

Open:

```text
http://localhost:8888
```

AI Gateway and database functionality require a compatible
Netlify project configuration.

## Automated Testing

```bash
node --test tests/*.mjs
```

The verified development checkpoint contains 39 passing tests
covering evidence evaluation, citation validation,
investigation state and repair comparisons.

## Production Deployment

```bash
netlify deploy --prod --dir=public
```

Existing applied database migrations must retain their
original names and contents.

## Security and Privacy

- Browser-generated workspace access tokens
- SHA-256 token hashing
- Workspace-scoped database queries
- Parameterized SQL
- Input validation and size limits
- Source quotation verification
- Explicit cloud-storage consent
- Configured endpoint rate limits

ContextHeist is a hackathon prototype.

Browser-token isolation is not a substitute for full
enterprise authentication. AI provenance and submitted
coverage statistics are not independently authenticated.

Do not upload confidential organizational documentation.

## Future Vision

ContextHeist could evolve into a knowledge continuity layer
for engineering organizations through:

- Organization-level authentication
- Collaborative handover verification
- Versioned knowledge contracts
- Enterprise documentation integrations
- Role-specific knowledge transfer assessments
- Longitudinal knowledge continuity analytics

---

<div align="center">

### Knowledge should survive the handover.

**CONTEXTHEIST**

Built with JavaScript, Netlify AI Gateway and Netlify Database.

[Explore the Live Application](https://contextheist-labs.netlify.app)

</div>
