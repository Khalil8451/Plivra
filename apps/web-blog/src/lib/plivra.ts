import { PlivraClient } from '@internal/client';

if (!process.env.PLIVRA_API_URL) {
  throw new Error('PLIVRA_API_URL environment variable is required');
}

if (!process.env.PLIVRA_API_KEY) {
  throw new Error('PLIVRA_API_KEY environment variable is required');
}

export const plivra = new PlivraClient({
  baseUrl: process.env.PLIVRA_API_URL,
  apiKey: process.env.PLIVRA_API_KEY,
});
