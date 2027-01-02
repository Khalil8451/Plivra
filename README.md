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
pnpm --filter @plivra-cms/sdk --filter @plivra-cms/plugin-sdk build
pnpm -r --filter "./plugins/**" build
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Open [owner setup](http://localhost:3001/admin/setup) on an empty installation or [sign in](http://localhost:3001/admin/login) on an existing one. The [API health check](http://localhost:3000/api/v1/health) checks PostgreSQL and Redis.

## Packages

| Package                                           | Use                                                          |
| ------------------------------------------------- | ------------------------------------------------------------ |
| [`@plivra-cms/sdk`](packages/sdk)                 | TypeScript client for the Plivra API                         |
| [`@plivra-cms/plugin-sdk`](packages/plugin-sdk)   | Plugin contracts and manifest validation                     |
| [`create-plivra-app`](packages/create-plivra-app) | Create a project with an optional admin and frontend starter |

## Plugins

Enable the bundled plugins in the admin after configuring their credentials.

| Plugin                                           | Use                        |
| ------------------------------------------------ | -------------------------- |
| [Stripe](plugins/plivra-plugin-stripe)           | Payments and subscriptions |
| [Meilisearch](plugins/plivra-plugin-meilisearch) | Full-text search           |
| [Resend](plugins/plivra-plugin-resend)           | Transactional email        |
| [Cloudflare R2](plugins/plivra-plugin-r2)        | Media storage              |
| [Sentry](plugins/plivra-plugin-sentry)           | Error tracking             |

Run `pnpm typecheck` and `pnpm test` to check the workspace.
