# AGENTS.md

## Cursor Cloud specific instructions

### Overview
`search-service` is a NestJS 11 + Prisma 7 + PostgreSQL microservice (clean architecture: `adapter` → `application` → `domain` → `infrastructure`). Package manager is **pnpm**. The active codebase lives on the **`dev`** branch; `main` is currently only a stub `README.md`.

Standard scripts live in `package.json` (`start:dev`, `build`, `lint`, `test`) and the standard run flow is documented in `README.md`. Notes below cover only non-obvious caveats.

### Database
- A local PostgreSQL 16 cluster is used for development. Database `search-db`, role `postgres`/`postgres`, on `localhost:5432`.
- Postgres does not auto-start on a fresh VM. Start it with: `sudo pg_ctlcluster 16 main start`.
- The `pg_trgm` and `uuid-ossp` extensions are required (provided by `postgresql-contrib`); the Prisma migration creates them.
- Apply schema with `pnpm exec prisma migrate deploy` (Prisma reads `prisma.config.ts`, which loads the root `.env`).

### Critical gotcha: the app does NOT auto-load `.env`
There is no `ConfigModule` and `main.ts` does not import dotenv, so `pnpm run start:dev` (and `start`) only see environment variables already present in the process. Running directly without exporting env vars fails with `SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a string` (because `DATABASE_URL` is undefined). Export the env first, e.g.:

```bash
set -a && . ./.env && set +a && pnpm run start:dev
```

(`docker compose --profile dev up` does not have this problem because it injects env via `env_file`/`environment`.) Prisma CLI commands and Vitest DO auto-load `.env` (via `prisma.config.ts` / `vitest.config.ts`), so only the Nest runtime needs the manual export.

### Environment file
- The root `.env` is git-ignored. Create it from `src/infrastructure/config/.env-dev-example`, setting `DATABASE_URL=postgresql://postgres:postgres@localhost:5432/search-db` (the example uses port 5433, which only applies to the docker-compose mapping).

### Run / test / build
- Run (dev): export env as above, then `pnpm run start:dev`. API at `http://localhost:3000/api`, Swagger at `http://localhost:3000/api/docs`.
- Build: `pnpm run build`.
- Tests: `pnpm test` (Vitest). There are currently no test files in the repo, so it exits reporting "No test files found".
- Lint: `pnpm run lint` currently reports pre-existing `@typescript-eslint` errors in the source; the lint toolchain itself works.
- Swagger "Try it out" shows "No parameters" for the GET search/suggest endpoints because the query DTOs lack `@ApiQuery` decorators; the endpoints still work (call e.g. `GET /api/search?q=...` directly).
