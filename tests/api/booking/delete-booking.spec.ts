import { test, expect } from '../../../fixtures/base-test';
import { TestDataFactory } from '../../../utils/test-data-factory';

test.describe('Booking - Delete', () => {
  test('deletes a booking and confirms it no longer exists', async ({ bookingApi, authToken }) => {
    const createResponse = await bookingApi.createBooking(TestDataFactory.generateValidBooking());
    const created = await createResponse.json();

    const deleteResponse = await bookingApi.deleteBooking(created.bookingid, authToken);
    expect(deleteResponse.status()).toBe(201);

    const getResponse = await bookingApi.getBooking(created.bookingid);
    expect(getResponse.status()).toBe(404);
  });
});
