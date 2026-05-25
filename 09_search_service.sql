-- =====================================================================
--  MeubleZone — search-service
--  Responsabilité : recherche intelligente (auto-complétion, tolérance
--  aux fautes), filtres combinables, tri, historique & suggestions.
--
--  RECOMMANDATION ARCHITECTURE
--  ---------------------------
--  Le search-service ne doit PAS être la source de vérité des produits.
--  Il maintient un INDEX dénormalisé alimenté par les événements du
--  catalog-service (ex : product.created / product.updated via un bus
--  type Kafka/RabbitMQ).
--
--  Moteur recommandé : Elasticsearch / OpenSearch — c'est lui qui gère
--  l'auto-complétion, le fuzzy matching (fautes de frappe) et les
--  facettes/filtres bien mieux que SQL.
--
--  Mapping d'index conseillé (pseudo-JSON, à créer côté ES) :
--    product_index {
--      product_id, kind (furniture|parcel), name, description,
--      category, price, currency, badge, rating_avg, rating_count,
--      -- meubles
--      material, style, color_names[], width_cm, height_cm, depth_cm,
--      -- parcelles
--      location, city, surface_m2, status, has_land_title, usage_type,
--      is_published, created_at
--    }
--
--  Ci-dessous : uniquement les tables PostgreSQL utiles AU service
--  lui-même (historique de recherche, suggestions). L'index produit
--  vit dans Elasticsearch, pas ici.
-- =====================================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
-- pg_trgm permet un fallback de recherche floue en SQL si pas d'ES
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ---------- Historique de recherche (suggestions personnalisées) ----------
CREATE TABLE search_history (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id     UUID,                        -- NULL = visiteur anonyme
    query       VARCHAR(200) NOT NULL,
    results_count INT,
    searched_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_search_history_user ON search_history(user_id, searched_at);
CREATE INDEX idx_search_query_trgm   ON search_history USING gin (query gin_trgm_ops);

-- ---------- Termes populaires (auto-complétion / tendances) ----------
CREATE TABLE popular_terms (
    term        VARCHAR(120) PRIMARY KEY,
    hit_count   BIGINT NOT NULL DEFAULT 0,
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ---------- Cache local de l'index produit (fallback sans Elasticsearch) ----------
-- Optionnel : si vous démarrez sans ES, cette table permet une recherche
-- floue correcte via pg_trgm. À synchroniser depuis catalog-service.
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
    -- attributs filtrables fusionnés (meuble + parcelle) en JSONB
    attributes   JSONB,
    is_published BOOLEAN NOT NULL DEFAULT TRUE,
    updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_search_cache_name_trgm ON product_search_cache USING gin (name gin_trgm_ops);
CREATE INDEX idx_search_cache_attrs     ON product_search_cache USING gin (attributes);
