import { APIRequestContext } from '@playwright/test';

export class PingAPI {
  constructor(
    private request: APIRequestContext,
    private baseURL: string
  ) {}

  async healthCheck() {
    return this.request.get(`${this.baseURL}/ping`);
  }
}
