# Search Service (MeubleZone)

Service de recherche intelligente : auto-complétion, recherche floue (pg_trgm), historique et termes populaires.

## Base de données

Schéma aligné sur `09_search_service.sql` :

- `search_history` — historique des requêtes
- `popular_terms` — tendances / auto-complétion
- `product_search_cache` — index dénormalisé (fallback sans Elasticsearch)

## Démarrage

```bash
pnpm install
cp src/infrastructure/config/.env-dev-example .env
docker compose --profile dev up -d search-db-dev
pnpm exec prisma migrate deploy
pnpm run start:dev
```

Swagger : http://localhost:3000/api/docs

## API principale

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/search?q=...` | Recherche produits (pg_trgm) + historique + terme populaire |
| GET | `/api/search/suggest?q=...` | Suggestions (popular_terms + historique) |
| GET | `/api/search-history` | Liste l'historique |
| POST | `/api/search-history` | Enregistre une recherche |
| DELETE | `/api/search-history/:id` | Supprime une entrée |
| GET | `/api/popular-terms` | Termes les plus recherchés |
| PUT | `/api/product-cache/:productId` | Sync cache (catalog-service) |
| DELETE | `/api/product-cache/:productId` | Retire un produit du cache |

## Architecture

Clean architecture NestJS : `adapter` → `application` → `domain` → `infrastructure`.

L'index produit principal est prévu dans **Elasticsearch** (voir commentaires SQL). `product_search_cache` sert de fallback SQL synchronisé via `PUT /api/product-cache/:productId`.
