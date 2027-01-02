<div align="center">

# @plivra-cms/plugin-sdk

**Types and utilities for building [Plivra CMS](https://github.com/Khalil8451/Plivra) plugins**

[![npm version](https://img.shields.io/npm/v/@plivra-cms/plugin-sdk?color=blueviolet&style=flat-square)](https://www.npmjs.com/package/@plivra-cms/plugin-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://github.com/Khalil8451/Plivra/blob/main/LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

> Everything you need to build a type-safe Plivra CMS plugin — the `IPlivraPlugin` interface, lifecycle hooks, permission enums, and the `plivra-plugin.json` manifest schema.

</div>

---

## Installation

```bash
npm install @plivra-cms/plugin-sdk
# or
pnpm add @plivra-cms/plugin-sdk
```

---

## Usage

### 1. Create a plugin class

```ts
import type { IPlivraPlugin, PlivraPluginContext } from '@plivra-cms/plugin-sdk';
import { PluginHook } from '@plivra-cms/plugin-sdk';

export class MyPlugin implements IPlivraPlugin {
  async onLoad(ctx: PlivraPluginContext): Promise<void> {
    // Read config persisted in the Plivra admin
    const config = await ctx.getConfig();

    // Subscribe to lifecycle hooks
    ctx.on(PluginHook.CONTENT_PUBLISHED, async (payload) => {
      console.log('Content published:', payload);
    });
  }
}
```

### 2. Create `plivra-plugin.json`

Every plugin must include a manifest at its package root:

```json
{
  "name": "plivra-plugin-my-plugin",
  "version": "1.0.0",
  "displayName": "My Plugin",
  "description": "Does something useful",
  "permissions": ["content:read"],
  "hooks": ["content.published"],
  "adminPages": [],
  "env": ["MY_PLUGIN_API_KEY"]
}
```

---

## API Reference

### `IPlivraPlugin`

Interface every plugin must implement.

```ts
interface IPlivraPlugin {
  onLoad(ctx: PlivraPluginContext): Promise<void>;
}
```

### `PlivraPluginContext`

Passed to `onLoad` at application startup.

| Method / Property    | Description                         |
| -------------------- | ----------------------------------- |
| `on(event, handler)` | Subscribe to a lifecycle hook       |
| `getConfig()`        | Read persisted plugin config        |
| `setConfig(data)`    | Write persisted plugin config       |
| `pluginName`         | The plugin's name from its manifest |

### `PluginHook`

| Value                 | Fires when…                      |
| --------------------- | -------------------------------- |
| `content.created`     | A content item is created        |
| `content.updated`     | A content item is updated        |
| `content.deleted`     | A content item is deleted        |
| `content.published`   | A content item is published      |
| `content.trashed`     | A content item is moved to trash |
| `content.unpublished` | A content item is unpublished    |
| `media.uploaded`      | A media file is uploaded         |
| `media.deleted`       | A media file is deleted          |

### `PluginPermission`

| Value            | Grants access to…                |
| ---------------- | -------------------------------- |
| `content:read`   | Read content items               |
| `content:write`  | Create / update / delete content |
| `settings:read`  | Read site settings               |
| `settings:write` | Modify site settings             |
| `media:read`     | Read media library               |
| `media:write`    | Upload / delete media            |

### `pluginManifestSchema`

Zod schema for validating `plivra-plugin.json`. Use it in your own tooling:

```ts
import { pluginManifestSchema } from '@plivra-cms/plugin-sdk';

const manifest = pluginManifestSchema.parse(JSON.parse(raw));
```

---

## Documentation

Full plugin development guide at **[Plivra on GitHub](https://github.com/Khalil8451/Plivra#readme)**

---

## License

MIT © [Plivra CMS](https://github.com/Khalil8451/Plivra)
