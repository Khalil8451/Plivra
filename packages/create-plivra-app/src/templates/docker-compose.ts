// Local services for a generated project. Run the application from source.
export const DOCKER_COMPOSE_TEMPLATE = `services:
  postgres:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER: \${POSTGRES_USER:-plivra}
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD:?Set POSTGRES_PASSWORD in .env}
      POSTGRES_DB: \${POSTGRES_DB:-plivra_db}
    ports:
      - '127.0.0.1:5432:5432'
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ['CMD-SHELL', 'pg_isready -U \${POSTGRES_USER:-plivra} -d \${POSTGRES_DB:-plivra_db}']
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    restart: unless-stopped
    command: ['sh', '-c', 'exec redis-server --appendonly yes --requirepass "$\${REDIS_PASSWORD}"']
    environment:
      REDIS_PASSWORD: \${REDIS_PASSWORD:?Set REDIS_PASSWORD in .env}
    ports:
      - '127.0.0.1:6379:6379'
    volumes:
      - redis_data:/data
    healthcheck:
      test: ['CMD-SHELL', 'redis-cli -a "$\${REDIS_PASSWORD}" --no-auth-warning ping']
      interval: 10s
      timeout: 5s
      retries: 5

{{#if includeMeilisearch}}
  meilisearch:
    image: getmeili/meilisearch:v1.6
    restart: unless-stopped
    ports:
      - '127.0.0.1:7700:7700'
    environment:
      - MEILI_MASTER_KEY=\${MEILISEARCH_MASTER_KEY:?Set MEILISEARCH_MASTER_KEY in .env}
    volumes:
      - meilisearch_data:/meili_data
{{/if}}
volumes:
  postgres_data:
  redis_data:
{{#if includeMeilisearch}}
  meilisearch_data:
{{/if}}
`;
