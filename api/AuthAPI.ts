import { APIRequestContext } from '@playwright/test';
import { CreateTokenRequest, CreateTokenResponse } from '../types/booking-types';

export class AuthAPI {
  constructor(
    private request: APIRequestContext,
    private baseURL: string
  ) {}

  async createToken(credentials: CreateTokenRequest) {
    return this.request.post(`${this.baseURL}/auth`, {
      headers: { 'Content-Type': 'application/json' },
      data: credentials,
    });
  }

  async getValidToken(credentials: CreateTokenRequest): Promise<string | null> {
    const response = await this.createToken(credentials);
    if (response.ok()) {
      const body = (await response.json()) as CreateTokenResponse;
      return body.token;
    }
    return null;
  }
}
