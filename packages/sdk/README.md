<div align="center">

# @plivra-cms/sdk

**Official TypeScript SDK for the [Plivra CMS](https://github.com/plivra-cms/plivra) API**

[![npm version](https://img.shields.io/npm/v/@plivra-cms/sdk?color=blueviolet&style=flat-square)](https://www.npmjs.com/package/@plivra-cms/sdk)
[![npm downloads](https://img.shields.io/npm/dm/@plivra-cms/sdk?style=flat-square)](https://www.npmjs.com/package/@plivra-cms/sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://github.com/plivra-cms/plivra/blob/main/LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18-339933?style=flat-square&logo=node.js)](https://nodejs.org/)

> A fully-typed, zero-dependency TypeScript client for every Plivra CMS resource — content, media, SEO, forms, users, webhooks, and more.

</div>

---

## Installation

```bash
# npm
npm install @plivra-cms/sdk

# pnpm
pnpm add @plivra-cms/sdk

# yarn
yarn add @plivra-cms/sdk
```

---

## Quick Start

```ts
import { PlivraClient } from '@plivra-cms/sdk';

const plivra = new PlivraClient({
  baseUrl: 'https://your-plivra-api.com',
  apiKey: process.env.PLIVRA_API_KEY,
});

// Fetch all entries for a content type
const { data, meta } = await plivra.entries('blog-post').list();
console.log(`Found ${meta.total} posts`);

// Get a single entry
const { data: post } = await plivra.entries('blog-post').findOne('entry-id');

// Create an entry
const { data: newPost } = await plivra.entries('blog-post').create({
  fields: { title: 'Hello World', body: 'My first post' },
  status: 'PUBLISHED',
});
```

---

## Authentication

The SDK supports two authentication methods:

### API Key (recommended for server-side)

```ts
const plivra = new PlivraClient({
  baseUrl: 'https://your-plivra-api.com',
  apiKey: 'plivra_live_xxxxxxxxxxxxxxxx',
});
```

### Bearer Token (for user sessions)

```ts
const plivra = new PlivraClient({
  baseUrl: 'https://your-plivra-api.com',
  accessToken: userAccessToken,
});

// Or set it dynamically after login:
plivra.setAccessToken(token);
```

---

## Resources

The client exposes a resource for every Plivra API domain:

| Resource               | Description                                      |
| ---------------------- | ------------------------------------------------ |
| `plivra.entries(type)` | CRUD for content entries, versioning, scheduling |
| `plivra.contentTypes`  | Manage content type schemas                      |
| `plivra.media`         | Upload and manage media files                    |
| `plivra.seo`           | Per-entry SEO metadata                           |
| `plivra.forms`         | Form definitions and submissions                 |
| `plivra.menus`         | Navigation menu management                       |
| `plivra.locales`       | Internationalisation and locale config           |
| `plivra.users`         | User management                                  |
| `plivra.roles`         | Role and permission management                   |
| `plivra.webhooks`      | Webhook registration and management              |
| `plivra.plugins`       | Plugin registry                                  |
| `plivra.tokens`        | API token management                             |
| `plivra.agentTokens`   | MCP / AI agent token management                  |
| `plivra.audit`         | Audit log queries                                |
| `plivra.dashboard`     | Dashboard stats and activity                     |
| `plivra.settings`      | Global CMS settings                              |
| `plivra.trash`         | Soft-deleted content recovery                    |
| `plivra.versions`      | Content version history                          |
| `plivra.auth`          | Authentication flows                             |
| `plivra.health`        | API health check                                 |

---

## Examples

### Fetch entries with pagination

```ts
const page = await plivra.entries('product').list({
  limit: 20,
  cursor: undefined,
  locale: 'en',
  status: 'PUBLISHED',
});

// Next page
if (page.meta.hasNextPage) {
  const next = await plivra.entries('product').list({
    limit: 20,
    cursor: page.meta.cursor,
  });
}
```

### Upload media

```ts
const formData = new FormData();
formData.append('file', file);

const { data: media } = await plivra.media.upload(formData);
console.log(media.url);
```

### Manage locales

```ts
// List all locales
const { data: locales } = await plivra.locales.list();

// Create a new locale
await plivra.locales.create({ code: 'ar', name: 'Arabic', direction: 'RTL' });
```

### Query audit logs

```ts
const logs = await plivra.audit.list({
  action: 'ENTRY_PUBLISHED',
  limit: 50,
});
```

### Register a webhook

```ts
await plivra.webhooks.create({
  name: 'Revalidate blog',
  url: 'https://my-site.com/api/revalidate',
  events: ['ENTRY_PUBLISHED', 'ENTRY_UNPUBLISHED'],
  secret: process.env.WEBHOOK_SECRET,
});
```

---

## Custom Fetch (Edge / Next.js)

You can pass a custom `fetch` implementation — useful for Next.js caching:

```ts
import { PlivraClient } from '@plivra-cms/sdk';

const plivra = new PlivraClient({
  baseUrl: process.env.PLIVRA_API_URL!,
  apiKey: process.env.PLIVRA_API_KEY!,
  // Next.js extended fetch with ISR revalidation
  fetch: (url, init) => fetch(url, { ...init, next: { revalidate: 60 } }),
});
```

---

## TypeScript

Every resource method is fully typed. Import types directly:

```ts
import type {
  ContentEntrySummary,
  ContentEntryDetail,
  ApiListResponse,
  PlivraClientOptions,
} from '@plivra-cms/sdk';
```

---

## Links

- [GitHub Repository](https://github.com/plivra-cms/plivra)
- [npm Package](https://www.npmjs.com/package/@plivra-cms/sdk)
- [Documentation](https://docs.plivra.dev)
- [Plugin SDK (`@plivra-cms/plugin-sdk`)](https://www.npmjs.com/package/@plivra-cms/plugin-sdk)
- [Scaffolding CLI (`create-plivra-app`)](https://www.npmjs.com/package/create-plivra-app)

---

## About Plivra

Plivra is an open-source, AI-native, developer-first headless CMS built on NestJS + Next.js. It ships with a built-in MCP server for AI agent control, first-class SEO tooling, and RTL/i18n support from day one.

---

## Author

Built and maintained by **Oday Bakkour** — [oday-bakkour.com](https://oday-bakkour.com)

---

## License

[MIT](https://github.com/plivra-cms/plivra/blob/main/LICENSE) © 2026 Oday Bakkour
