# Project Phoenix / Reproduction case

Fictional payment-processing handover. These are synthetic demonstration instructions, not real operational policies. Do not enter sensitive information.

## Original notes

```text
Project Phoenix is a customer-facing payment processing platform.

The application uses Node.js for backend services and PostgreSQL for persistent storage.

All deployments must first be validated in the staging environment.

Production infrastructure is hosted on AWS.

Application monitoring is managed through Grafana.

The engineering team reviews application logs daily.

Database backups are performed automatically every night.

If a deployment fails, notify the engineering team immediately.

The incoming engineer is responsible for maintaining system availability and resolving operational incidents.
```

## Fixed evidence contract

```text
What technology powers the backend? | Node.js
Which database is used? | PostgreSQL
Where should deployments be validated? | staging
Where is production infrastructure hosted? | AWS
Which monitoring platform is used? | Grafana
How frequently are database backups performed? | every night
How should a failed deployment be reverted? | previous stable release
Who owns critical incident escalation? | incident commander
Where are application credentials stored? | AWS Secrets Manager
How should deployment success be verified? | smoke tests
What is the disaster recovery time objective? | 30 minutes
Where are operational procedures documented? | engineering runbook
```

## Six synthetic clarifications

```text
Failed deployments must be reverted to the previous stable release.

The on-call engineering lead serves as the incident commander for critical production incidents.

Application credentials and database secrets are stored in AWS Secrets Manager.

Run smoke tests after each deployment and inspect the application health metrics.

The disaster recovery time objective is 30 minutes.

Operational procedures are documented in the engineering runbook.
```

## Reproduction sequence

1. Enter the original notes and fixed contract. Run the challenge: expect 6/12 matched.
2. Capture the Repair Studio baseline before editing the notes. Optionally save the original snapshot with cloud consent.
3. Append the synthetic clarifications. Do not alter the evidence contract.
4. Run evaluation and retest the repair comparison: expect 12/12 matched, +50 percentage points, six recovered, six retained, zero regressed and zero unresolved.
5. Rebuild the graph and inspect the evidence nodes. Start a fresh Blind Challenge Arena snapshot. Provide each required answer and click **Verify response** to automatically match a source line. Review it for semantic relevance; manually choose a better source if needed. Incorrect responses remain editable, and missing evidence cannot pass. Line numbers depend on formatting.
6. Optionally run AI Detective after consenting. Review every finding and treat exact quotations as provenance, not proof of correctness.
7. Save the repaired snapshot with cloud consent, and reload history. If both snapshots were saved in that order, the intended coverage comparison is +50 percentage points.

Expected results are derived from the literal evidence contract. The previously recorded Project Phoenix Verification Report showed 6/12 to 12/12; a fresh Repair Studio comparison and full Arena score are separate acceptance checks.
