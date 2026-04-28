import { PlivraClient } from '@internal/client';

export const plivra = new PlivraClient({
  baseUrl: process.env.PLIVRA_API_URL ?? 'http://localhost:3000',
  apiKey: process.env.PLIVRA_API_KEY ?? 'build-placeholder',
});
