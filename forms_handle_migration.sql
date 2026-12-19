-- Run this once against the existing Neon database before deploying handle based forms.
ALTER TABLE forms ADD COLUMN IF NOT EXISTS handle TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_forms_handle_unique
    ON forms (handle) WHERE handle IS NOT NULL;
