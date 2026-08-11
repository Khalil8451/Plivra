# Plivra CMS

Plivra is a headless CMS with a NestJS API, a Next.js admin, and optional blog and documentation frontends.

## Run locally

Use Node.js 22, pnpm 9, PostgreSQL 16 and Redis 7.

1. Copy `.env.example` to `.env`. Set `POSTGRES_PASSWORD` and `REDIS_PASSWORD`, and match the database credentials in `DATABASE_URL`. Set `JWT_SECRET` and `PLIVRA_SECRET_ENCRYPTION_KEY` to separate random values of at least 32 characters each.
2. Start PostgreSQL and Redis. To run both locally with Docker Compose, use the commands below.
3. Install dependencies, apply migrations and start the apps from the repository root.

```sh
docker compose up -d postgres redis
pnpm install --frozen-lockfile
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Open [owner setup](http://localhost:3001/admin/setup) on an empty installation or [sign in](http://localhost:3001/admin/login) on an existing one. The [API health check](http://localhost:3000/api/v1/health) checks PostgreSQL and Redis.

The frontends import the shared TypeScript client directly from `internal/client`. No plugins are bundled. Run `pnpm typecheck` and `pnpm test` to check the workspace.

## Credits

Mohamed Khalil Guesmi maintains Plivra. The original CMS was developed by Oday Bakkour and contributors. The local rebrand changed the Git author fields on 186 earlier commits by Oday Bakkour. See the [MIT license](LICENSE).
