import type { PlivraClient } from './client';
import type { PluginRecord } from './plugin-types';
import type { ApiListResponse, ApiResponse } from './types';

export class PluginsResource {
  constructor(private readonly client: PlivraClient) {}

  list(): Promise<ApiListResponse<PluginRecord>> {
    return this.client.request('/api/v1/plugins');
  }

  enable(name: string): Promise<ApiResponse<PluginRecord>> {
    return this.client.request(`/api/v1/plugins/${encodeURIComponent(name)}/enable`, {
      method: 'POST',
    });
  }

  disable(name: string): Promise<ApiResponse<PluginRecord>> {
    return this.client.request(`/api/v1/plugins/${encodeURIComponent(name)}/disable`, {
      method: 'POST',
    });
  }

  getConfig(name: string): Promise<ApiResponse<Record<string, unknown>>> {
    return this.client.request(`/api/v1/plugins/${encodeURIComponent(name)}/config`);
  }

  updateConfig(
    name: string,
    config: Record<string, unknown>,
  ): Promise<ApiResponse<Record<string, unknown>>> {
    return this.client.request(`/api/v1/plugins/${encodeURIComponent(name)}/config`, {
      method: 'PATCH',
      body: config,
    });
  }
}
