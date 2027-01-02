<div align="center">

# create-plivra-app

**Scaffold a new [Plivra CMS](https://github.com/Khalil8451/Plivra) project in seconds**

[![npm version](https://img.shields.io/npm/v/create-plivra-app?color=blueviolet&style=flat-square)](https://www.npmjs.com/package/create-plivra-app)
[![npm downloads](https://img.shields.io/npm/dm/create-plivra-app?style=flat-square)](https://www.npmjs.com/package/create-plivra-app)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://github.com/Khalil8451/Plivra/blob/main/LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-339933?style=flat-square&logo=node.js)](https://nodejs.org/)

> Interactive CLI to generate a production-ready Plivra CMS project — with Docker Compose, optional plugins, frontend starters, and deploy configs included.

</div>

---

## Quick Start

```bash
npx create-plivra-app@latest
```

Or pass a project name directly:

```bash
npx create-plivra-app@latest my-project
```

---

## What it does

The CLI walks you through a short set of interactive prompts and generates a complete `docker-compose.yml`-based project with:

| Prompt               | Options                                                            |
| -------------------- | ------------------------------------------------------------------ |
| **Project name**     | Any lowercase slug                                                 |
| **API port**         | Default `3000` — auto-suggests a free port if taken                |
| **i18n**             | Enable multi-language support (ar, fr, de, es, pt, zh, ja)         |
| **Storage provider** | Local filesystem · Cloudflare R2 · Amazon S3 · MinIO               |
| **Plugins**          | Meilisearch · Stripe · Resend · R2 · Sentry                        |
| **Frontend starter** | None · Blog template · Docs template (Next.js + `@plivra-cms/sdk`) |
| **Deploy config**    | None · Railway · Render · Vercel                                   |

---

## Non-interactive mode

Skip all prompts and scaffold with sensible defaults:

```bash
npx create-plivra-app my-project --skip-interactive
```

---

## After scaffolding

```bash
cd my-project
docker compose up -d --wait
npm run db:migrate
npm run db:seed
npm run dev
```

These commands assume npm. Use your selected package manager for the same scripts.
Open the admin setup page at http://localhost:3001/admin/setup to create the first account.
Use the API setup endpoint for a headless project.

| Service      | URL                              |
| ------------ | -------------------------------- |
| Admin UI     | http://localhost:3001/admin      |
| REST API     | http://localhost:3000/api/v1     |
| MCP endpoint | http://localhost:3000/api/v1/mcp |

---

## Requirements

- **Node.js** ≥ 20
- **Docker Compose** or local PostgreSQL and Redis servers

---

## Documentation

Full docs at **[Plivra on GitHub](https://github.com/Khalil8451/Plivra#readme)**

---

## License

MIT © [Plivra CMS](https://github.com/Khalil8451/Plivra)
