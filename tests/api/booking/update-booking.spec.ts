import { test, expect } from '../../../fixtures/base-test';
import { TestDataFactory } from '../../../utils/test-data-factory';

test.describe('Booking - Update', () => {
  let bookingId: number;

  test.beforeEach(async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(TestDataFactory.generateValidBooking());
    const body = await response.json();
    bookingId = body.bookingid;
  });

  test('updates booking fields with valid token', async ({ bookingApi, authToken }) => {
    const updatedData = TestDataFactory.generateBookingWithGuest('Updated', 'Name');
    const response = await bookingApi.updateBooking(bookingId, updatedData, authToken);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.firstname).toBe('Updated');
    expect(body.lastname).toBe('Name');
  });

  test('update persists on retrieval', async ({ bookingApi, authToken }) => {
    const updatedData = TestDataFactory.generateBookingWithGuest('Persist', 'Check');
    await bookingApi.updateBooking(bookingId, updatedData, authToken);

    const getResponse = await bookingApi.getBooking(bookingId);
    const body = await getResponse.json();
    expect(body.firstname).toBe('Persist');
    expect(body.lastname).toBe('Check');
  });
});
