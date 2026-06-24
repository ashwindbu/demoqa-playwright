import { test, expect } from '../../../fixtures/base-test';

test.describe('Ping - Health Check', () => {
  test('API is healthy', async ({ pingApi }) => {
    const response = await pingApi.healthCheck();
    expect(response.status()).toBe(201);
  });
});
