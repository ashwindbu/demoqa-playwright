import { test, expect } from '../../../fixtures/base-test';
import { CreateTokenRequest } from '../../../types/booking-types';

test.describe('Auth - Create Token', () => {
  test('returns token with valid credentials', async ({ authApi }) => {
    const response = await authApi.createToken({ username: 'admin', password: 'password123' });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.token).toBeTruthy();
    expect(typeof body.token).toBe('string');
  });

  test('returns reason field with invalid credentials', async ({ authApi }) => {
    const invalidCreds: CreateTokenRequest = { username: 'wronguser', password: 'wrongpass' };
    const response = await authApi.createToken(invalidCreds);

    const body = await response.json();
    // API returns 200 with a reason field for bad credentials
    expect(body).toHaveProperty('reason');
  });
});
