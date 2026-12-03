-- Add topic while allowing existing records to be backfilled.
ALTER TABLE "Lead" ADD COLUMN "topic" TEXT;

-- Preserve the previous service values as topics.
UPDATE "Lead"
SET "topic" = COALESCE(NULLIF("service", ''), 'other');

-- Make topic required after backfilling existing records.
ALTER TABLE "Lead" ALTER COLUMN "topic" SET NOT NULL;

-- Add lead status with a default for existing and future records.
ALTER TABLE "Lead"
ADD COLUMN "status" TEXT NOT NULL DEFAULT 'NEW';