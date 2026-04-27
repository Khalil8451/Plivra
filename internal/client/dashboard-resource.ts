import type { PlivraClient } from './client';
import type {
  DashboardActivityEntry,
  DashboardQueueHealth,
  DashboardStats,
} from './dashboard-types';

export class DashboardResource {
  constructor(private readonly client: PlivraClient) {}

  getStats(): Promise<DashboardStats> {
    return this.client.request('/api/v1/dashboard/stats');
  }

  getActivity(): Promise<DashboardActivityEntry[]> {
    return this.client.request('/api/v1/dashboard/activity');
  }

  getQueueHealth(): Promise<DashboardQueueHealth[]> {
    return this.client.request('/api/v1/dashboard/queue-health');
  }
}
