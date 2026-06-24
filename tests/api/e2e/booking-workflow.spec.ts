import { test, expect } from '../../../fixtures/base-test';
import { TestDataFactory } from '../../../utils/test-data-factory';

test.describe('E2E - Booking Lifecycle', () => {
  test('create → read → update → delete', async ({ bookingApi, authToken }) => {
    // 1. Create
    const original = TestDataFactory.generateBookingWithGuest('E2E', 'User');
    const createResponse = await bookingApi.createBooking(original);
    expect(createResponse.status()).toBe(200);
    const created = await createResponse.json();
    const bookingId = created.bookingid;
    expect(bookingId).toBeGreaterThan(0);

    // 2. Read
    const getResponse = await bookingApi.getBooking(bookingId);
    expect(getResponse.status()).toBe(200);
    const retrieved = await getResponse.json();
    expect(retrieved.firstname).toBe('E2E');
    expect(retrieved.lastname).toBe('User');

    // 3. Update
    const updated = TestDataFactory.generateBookingWithGuest('Updated', 'User', {
      totalprice: 999,
      additionalneeds: 'Late checkout',
    });
    const updateResponse = await bookingApi.updateBooking(bookingId, updated, authToken);
    expect(updateResponse.status()).toBe(200);
    const updatedBody = await updateResponse.json();
    expect(updatedBody.firstname).toBe('Updated');
    expect(updatedBody.totalprice).toBe(999);

    // 4. Delete
    const deleteResponse = await bookingApi.deleteBooking(bookingId, authToken);
    expect(deleteResponse.status()).toBe(201);

    // 5. Confirm deletion
    const confirmResponse = await bookingApi.getBooking(bookingId);
    expect(confirmResponse.status()).toBe(404);
  });
});
