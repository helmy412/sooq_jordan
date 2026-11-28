-- ============================================================================
-- SOOQJORDAN – PHASE 2 MIGRATION: Arabic Full-Text Search (FTS) & Trigram
-- Country: Jordan (JO) | Currency: JOD (دينار أردني) | Locale: ar-JO
-- Apply with: pnpm exec prisma migrate deploy (or via Docker entrypoint)
-- ============================================================================

-- Required for trigram similarity (partial & typo-tolerant search)
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS unaccent;

-- Arabic-aware normalized search vector on ads.title + ads.description
ALTER TABLE ads ADD COLUMN IF NOT EXISTS search_document tsvector
  GENERATED ALWAYS AS (
    setweight(to_tsvector('simple', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('simple', coalesce(description, '')), 'B')
  ) STORED;

-- GIN index for high-speed Arabic full-text search
CREATE INDEX IF NOT EXISTS ads_search_document_gin_idx ON ads USING GIN (search_document);

-- Trigram indexes for partial / typo-tolerant matching of Arabic and English text
CREATE INDEX IF NOT EXISTS ads_title_trgm_idx ON ads USING GIN (title gin_trgm_ops);
CREATE INDEX IF NOT EXISTS vehicle_brands_name_ar_trgm_idx ON vehicle_brands USING GIN (name_ar gin_trgm_ops);
CREATE INDEX IF NOT EXISTS vehicle_models_name_ar_trgm_idx ON vehicle_models USING GIN (name_ar gin_trgm_ops);
CREATE INDEX IF NOT EXISTS locations_name_ar_trgm_idx ON locations USING GIN (name_ar gin_trgm_ops);

-- Composite partial index for the most common marketplace query pattern
CREATE INDEX IF NOT EXISTS ads_active_featured_published_idx
  ON ads (is_featured DESC, published_at DESC)
  WHERE status = 'ACTIVE';

CREATE INDEX IF NOT EXISTS ads_active_category_price_idx
  ON ads (category_id, price_jod)
  WHERE status = 'ACTIVE';
