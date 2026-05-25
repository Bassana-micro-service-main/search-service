-- MeubleZone search-service — aligné sur 09_search_service.sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

CREATE TABLE search_history (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id         UUID,
    query           VARCHAR(200) NOT NULL,
    results_count   INT,
    searched_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_search_history_user ON search_history(user_id, searched_at);
CREATE INDEX idx_search_query_trgm ON search_history USING gin (query gin_trgm_ops);

CREATE TABLE popular_terms (
    term        VARCHAR(120) PRIMARY KEY,
    hit_count   BIGINT NOT NULL DEFAULT 0,
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE product_search_cache (
    product_id   UUID PRIMARY KEY,
    branch_id    UUID,
    kind         VARCHAR(20),
    name         VARCHAR(200) NOT NULL,
    description  TEXT,
    category     VARCHAR(120),
    price        BIGINT,
    currency     CHAR(3),
    badge        VARCHAR(20),
    rating_avg   NUMERIC(2,1),
    attributes   JSONB,
    is_published BOOLEAN NOT NULL DEFAULT TRUE,
    updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_search_cache_name_trgm ON product_search_cache USING gin (name gin_trgm_ops);
CREATE INDEX idx_search_cache_attrs ON product_search_cache USING gin (attributes);
