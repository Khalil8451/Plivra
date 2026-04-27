import type { PlivraClient } from './client';
import type { GlobalSetting, TestSmtpBody, UpdateSettingsBody } from './settings-types';
import type { ApiListResponse } from './types';

export class SettingsResource {
  constructor(private readonly client: PlivraClient) {}

  getAll(): Promise<ApiListResponse<GlobalSetting>> {
    return this.client.request('/api/v1/settings');
  }

  update(body: UpdateSettingsBody): Promise<ApiListResponse<GlobalSetting>> {
    return this.client.request('/api/v1/settings', { method: 'PATCH', body });
  }

  testSmtp(body: TestSmtpBody): Promise<{ success: boolean }> {
    return this.client.request('/api/v1/settings/test-smtp', { method: 'POST', body });
  }

  testStorage(): Promise<{ provider: string; status: string }> {
    return this.client.request('/api/v1/settings/test-storage', { method: 'POST' });
  }
}
