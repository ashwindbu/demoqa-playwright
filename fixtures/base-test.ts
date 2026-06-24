import { test as base } from '@playwright/test';
import { AuthAPI } from '../api/AuthAPI';
import { BookingAPI } from '../api/BookingAPI';
import { PingAPI } from '../api/PingAPI';

type ApiFixtures = {
  authApi: AuthAPI;
  bookingApi: BookingAPI;
  pingApi: PingAPI;
  authToken: string;
};

export const test = base.extend<ApiFixtures>({
  authApi: async ({ request, baseURL }, use) => {
    await use(new AuthAPI(request, baseURL || ''));
  },

  bookingApi: async ({ request, baseURL }, use) => {
    await use(new BookingAPI(request, baseURL || ''));
  },

  pingApi: async ({ request, baseURL }, use) => {
    await use(new PingAPI(request, baseURL || ''));
  },

  authToken: async ({ authApi }, use) => {
    const token = await authApi.getValidToken({
      username: process.env.AUTH_USERNAME || 'admin',
      password: process.env.AUTH_PASSWORD || 'password123',
    });
    if (!token) throw new Error('Failed to get auth token');
    await use(token);
  },
});

export { expect } from '@playwright/test';
