CREATE TABLE IF NOT EXISTS investigations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    owner_hash TEXT NOT NULL,

    title VARCHAR(200) NOT NULL,

    evidence_score INTEGER NOT NULL
        CHECK (evidence_score BETWEEN 0 AND 100),

    total_checks INTEGER NOT NULL
        CHECK (total_checks >= 0),

    passed_checks INTEGER NOT NULL
        CHECK (
            passed_checks >= 0
            AND passed_checks <= total_checks
        ),

    findings_count INTEGER NOT NULL DEFAULT 0
        CHECK (findings_count >= 0),

    matched_citations INTEGER NOT NULL DEFAULT 0
        CHECK (matched_citations >= 0),

    report JSONB NOT NULL DEFAULT '{}'::jsonb,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_investigations_owner
ON investigations (owner_hash, created_at DESC);

CREATE TABLE IF NOT EXISTS investigation_revisions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    investigation_id UUID NOT NULL
        REFERENCES investigations(id)
        ON DELETE CASCADE,

    previous_score INTEGER NOT NULL
        CHECK (previous_score BETWEEN 0 AND 100),

    current_score INTEGER NOT NULL
        CHECK (current_score BETWEEN 0 AND 100),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_revisions_investigation
ON investigation_revisions (
    investigation_id,
    created_at DESC
);
