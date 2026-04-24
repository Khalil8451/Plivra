import { API_URL } from '@/config/env';
import { PlivraClient } from '@internal/client';

/**
 * Creates a PlivraClient instance for browser usage.
 * Pass the access token from session context.
 */
export function createApiClient(accessToken?: string): PlivraClient {
  return new PlivraClient({
    baseUrl: API_URL,
    ...(accessToken !== undefined ? { accessToken } : {}),
  });
}

/**
 * Server-side PlivraClient (uses INTERNAL_API_URL when available).
 * Import INTERNAL_API_URL from env only in server components.
 */
export function createServerApiClient(accessToken?: string): PlivraClient {
  const base =
    typeof process !== 'undefined'
      ? (process.env['INTERNAL_API_URL'] ??
        process.env['NEXT_PUBLIC_API_URL'] ??
        'http://localhost:3000')
      : API_URL;
  return new PlivraClient({ baseUrl: base, ...(accessToken !== undefined ? { accessToken } : {}) });
}
