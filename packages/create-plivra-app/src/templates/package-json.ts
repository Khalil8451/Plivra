import { jsonOverridesEntries, yamlOverridesEntries } from './security-overrides.js';

export const PACKAGE_JSON_TEMPLATE = `{
  "name": "{{projectName}}",
  "private": true,
  "version": "0.0.1",
  "scripts": {
    "dev": "turbo run build --filter=./packages/* --filter=./plugins/* && turbo dev",
    "build": "turbo build",
    "typecheck": "turbo typecheck",
    "lint": "turbo lint",
    "db:generate": "{{dbGenerateCmd}}",
    "db:migrate": "{{dbMigrateCmd}}",
    "db:migrate:prod": "{{dbMigrateProdCmd}}",
    "db:seed": "{{dbSeedCmd}}",
    "docker:up": "docker compose up -d",
    "docker:down": "docker compose down",
    "docker:logs": "docker compose logs -f",
    "prepare": "husky"
  },
  "engines": {
    "node": "^20.19.0 || >=22.12.0"
  },
  "packageManager": "{{packageManager}}@{{pmVersion}}",
  "devDependencies": {
    "turbo": "^2.5.0",
    "typescript": "^5.8.3",
    "eslint": "^9.24.0",
    "globals": "^16.0.0",
    "typescript-eslint": "^8.30.0",
    "prettier": "^3.5.3",
    "prettier-plugin-organize-imports": "^4.1.0",
    "husky": "^9.1.7",
    "lint-staged": "^15.5.1",
    "dotenv-cli": "^11.0.0",
    "@commitlint/cli": "^19.8.0",
    "@commitlint/config-conventional": "^19.8.0",
    "@commitlint/types": "^19.8.0"
  }{{#if isPnpmLegacyConfig}},
  "pnpm": {
    "overrides": {
${jsonOverridesEntries('      ')}
    },
    "onlyBuiltDependencies": [
      "@parcel/watcher",
      "@prisma/client",
      "@prisma/engines",
      "@swc/core",
      "argon2",
      "esbuild",
      "msgpackr-extract",
      "prisma",
      "sharp"
    ]
  }{{/if}}{{#unless isPnpm}},
  "workspaces": [
    "apps/*",
    "packages/*",
    "plugins/*"
  ]{{/unless}}
}
`;

export const PACKAGE_JSON_API_ONLY_TEMPLATE = `{
  "name": "{{projectName}}",
  "private": true,
  "version": "0.0.1",
  "scripts": {
    "dev": "{{#if pluginMeilisearch}}tsc -p plugins/plivra-plugin-meilisearch/tsconfig.json && {{/if}}{{#if pluginStripe}}tsc -p plugins/plivra-plugin-stripe/tsconfig.json && {{/if}}{{#if pluginResend}}tsc -p plugins/plivra-plugin-resend/tsconfig.json && {{/if}}{{#if pluginR2}}tsc -p plugins/plivra-plugin-r2/tsconfig.json && {{/if}}{{#if pluginSentry}}tsc -p plugins/plivra-plugin-sentry/tsconfig.json && {{/if}}nest start --watch",
    "build": "nest build{{#if pluginMeilisearch}} && tsc -p plugins/plivra-plugin-meilisearch/tsconfig.json{{/if}}{{#if pluginStripe}} && tsc -p plugins/plivra-plugin-stripe/tsconfig.json{{/if}}{{#if pluginResend}} && tsc -p plugins/plivra-plugin-resend/tsconfig.json{{/if}}{{#if pluginR2}} && tsc -p plugins/plivra-plugin-r2/tsconfig.json{{/if}}{{#if pluginSentry}} && tsc -p plugins/plivra-plugin-sentry/tsconfig.json{{/if}}",
    "start": "node dist/main.js",
    "start:debug": "nest start --debug --watch",
    "lint": "eslint \\"src/**/*.ts\\" \\"test/**/*.ts\\" --no-error-on-unmatched-pattern",
    "lint:fix": "eslint \\"src/**/*.ts\\" \\"test/**/*.ts\\" --fix",
    "typecheck": "tsc --noEmit",
    "test": "jest --passWithNoTests",
    "test:e2e": "node test/prepare-e2e-db.mjs && jest --config ./test/jest-e2e.json",
    "db:generate": "prisma generate",
    "db:migrate": "prisma migrate dev",
    "db:migrate:prod": "prisma migrate deploy",
    "db:seed": "ts-node -r tsconfig-paths/register prisma/seed.ts",
    "docker:up": "docker compose up -d",
    "docker:down": "docker compose down",
    "docker:logs": "docker compose logs -f",
    "prepare": "husky"
  },
  "engines": {
    "node": "^20.19.0 || >=22.12.0"
  },
  "packageManager": "{{packageManager}}@{{pmVersion}}",
  "dependencies": {
    "@aws-sdk/client-s3": "^3.1112.0",
    "@aws-sdk/s3-request-presigner": "^3.1112.0",
    "@bull-board/api": "^7.0.0",
    "@bull-board/express": "^7.0.0",
    "@bull-board/nestjs": "^7.0.0",
    "@bull-board/ui": "^7.0.0",
    "@plivra-cms/plugin-sdk": "^0.1.0",
    "@modelcontextprotocol/node": "^2.1.3",
    "@modelcontextprotocol/server": "^2.6.0",
    "@nestjs/bullmq": "^11.0.5",
    "@nestjs/common": "^11.2.1",
    "@nestjs/config": "^3.3.0",
    "@nestjs/core": "^11.2.1",
    "@nestjs/event-emitter": "^3.1.0",
    "@nestjs/jwt": "^10.2.0",
    "@nestjs/passport": "^10.0.3",
    "@nestjs/platform-express": "^11.2.1",
    "@nestjs/schedule": "^6.1.3",
    "@nestjs/swagger": "^8.1.0",
    "@nestjs/terminus": "^10.2.3",
    "@nestjs/throttler": "^6.2.1",
    "@prisma/client": "^6.5.0",
    "@sentry/node": "^10.70.0",
    "argon2": "~0.41.1",
    "bullmq": "^6.9.8",
    "class-transformer": "^0.5.1",
    "class-validator": "^0.15.1",
    "helmet": "^8.3.0",
    "hono": "^4.13.28",
    "ioredis": "^5.3.2",
    "isomorphic-dompurify": "^3.22.0",
    "jsonwebtoken": "^9.0.3",
    "meilisearch": "^0.60.0",
    "multer": "^2.5.0",
    "nodemailer": "^10.1.4",
    "openid-client": "^6",
    "otplib": "^13.5.0",
    "qrcode": "^1.5.4",
    "passport": "^0.7.0",
    "passport-github2": "^0.1.12",
    "passport-google-oauth20": "^2.0.0",
    "passport-jwt": "^4.0.1",
    "prisma": "^6.5.0",
    "reflect-metadata": "^0.2.2",
    "resend": "^6.20.0",
    "rxjs": "^7.8.2",
    "sharp": "^0.35.4",
    "stripe": "^22.5.0",
    "zod": "^4.6.7"
  },
  "devDependencies": {
    "@nestjs/cli": "^11.0.24",
    "@nestjs/schematics": "^11.0.4",
    "@nestjs/testing": "^11.2.1",
    "@types/express": "^5.0.1",
    "@types/jest": "^30.0.0",
    "@types/jsonwebtoken": "^9.0.10",
    "@types/multer": "^2.2.0",
    "@types/node": "^26.2.0",
    "@types/nodemailer": "^8.0.0",
    "@types/passport": "^1.0.17",
    "@types/passport-github2": "^1.2.9",
    "@types/passport-google-oauth20": "^2.0.17",
    "@types/passport-jwt": "^4.0.1",
    "@types/qrcode": "^1.5.6",
    "@types/sharp": "^0.32.0",
    "@types/supertest": "^7.2.1",
    "dompurify": "^3.4.1",
    "eslint": "^9.24.0",
    "globals": "^16.0.0",
    "typescript-eslint": "^8.30.0",
    "husky": "^9.1.7",
    "lint-staged": "^15.5.1",
    "@commitlint/cli": "^19.8.0",
    "@commitlint/config-conventional": "^19.8.0",
    "@commitlint/types": "^19.8.0",
    "jest": "^30.4.2",
    "prettier": "^3.5.3",
    "prettier-plugin-organize-imports": "^4.1.0",
    "supertest": "^7.0.0",
    "ts-jest": "^29.4.12",
    "ts-node": "^10.9.2",
    "tsconfig-paths": "^4.2.0",
    "typescript": "^5.8.3",
    "@modelcontextprotocol/client": "^2.6.0"
  },
  "jest": {
    "moduleFileExtensions": ["js", "json", "ts"],
    "rootDir": "src",
    "testRegex": ".*\\\\.spec\\\\.ts$",
    "transform": { "^.+\\\\.(t|j)s$": ["ts-jest", { "tsconfig": { "allowJs": true } }] },
    "collectCoverageFrom": ["**/*.(t|j)s"],
    "coverageDirectory": "../coverage",
    "testEnvironment": "node",
    "transformIgnorePatterns": ["/node_modules/(?!\\\\.pnpm/|otplib/|@otplib/|@noble/|@scure/|openid-client/|oauth4webapi/|jose/)"],
    "moduleNameMapper": { "^isomorphic-dompurify$": "<rootDir>/../test/stubs/isomorphic-dompurify.ts" }
  }{{#if isPnpmLegacyConfig}},
  "pnpm": {
    "overrides": {
${jsonOverridesEntries('      ')}
    },
    "onlyBuiltDependencies": [
      "@prisma/client",
      "@prisma/engines",
      "argon2",
      "esbuild",
      "prisma",
      "sharp"
    ]
  }{{/if}}
}
`;

/**
 * A single-package pnpm 10+ project still needs pnpm-workspace.yaml, because
 * that is the only place those versions read build permissions from.
 */
export const API_ONLY_WORKSPACE_TEMPLATE = `# Security pins mirrored from the Plivra monorepo's root package.json
# (pnpm.overrides). test/template-parity.test.mjs fails if this list drifts
# from the monorepo's.
overrides:
${yamlOverridesEntries()}

{{#if isPnpmOnlyBuilt}}onlyBuiltDependencies:
  - '@prisma/client'
  - '@prisma/engines'
  - argon2
  - esbuild
  - prisma
  - sharp
{{/if}}{{#if isPnpmAllowBuilds}}allowBuilds:
  '@prisma/client': true
  '@prisma/engines': true
  '@scarf/scarf': false
  argon2: true
  esbuild: true
  prisma: true
  sharp: true
{{/if}}`;

export const WORKSPACE_TEMPLATE = `{{#if isPnpm}}packages:
  - 'apps/*'
  - 'packages/*'
  - 'plugins/*'
{{#if isPnpmWorkspaceConfig}}
# Security pins mirrored from the Plivra monorepo's root package.json
# (pnpm.overrides). pnpm 10+ reads overrides from this file; a pnpm 9 project
# carries them in package.json instead. test/template-parity.test.mjs fails if
# this list drifts from the monorepo's.
overrides:
${yamlOverridesEntries()}
{{/if}}{{#if isPnpmOnlyBuilt}}
# pnpm 10 reads this here rather than from package.json. Without it the build
# scripts for argon2, sharp and Prisma are skipped and the API fails at runtime.
onlyBuiltDependencies:
  - '@parcel/watcher'
  - '@prisma/client'
  - '@prisma/engines'
  - '@swc/core'
  - argon2
  - esbuild
  - msgpackr-extract
  - prisma
  - sharp
{{/if}}{{#if isPnpmAllowBuilds}}
# pnpm 11 replaced onlyBuiltDependencies with this map, and fails the install if a
# dependency with a build script is listed neither way. The native modules the API
# needs are allowed; @scarf/scarf is telemetry and is declined.
allowBuilds:
  '@parcel/watcher': true
  '@prisma/client': true
  '@prisma/engines': true
  '@scarf/scarf': false
  '@swc/core': true
  argon2: true
  esbuild: true
  msgpackr-extract: true
  prisma: true
  sharp: true
{{/if}}{{/if}}`;
