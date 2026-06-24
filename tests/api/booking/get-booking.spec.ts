import { test, expect } from '../../../fixtures/base-test';
import { TestDataFactory } from '../../../utils/test-data-factory';

test.describe('Booking - Get', () => {
  let bookingId: number;

  test.beforeAll(async ({ bookingApi }) => {
    const response = await bookingApi.createBooking(TestDataFactory.generateValidBooking());
    const body = await response.json();
    bookingId = body.bookingid;
  });

  test('retrieves an existing booking by ID', async ({ bookingApi }) => {
    const response = await bookingApi.getBooking(bookingId);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.firstname).toBeTruthy();
    expect(body.lastname).toBeTruthy();
    expect(typeof body.totalprice).toBe('number');
    expect(typeof body.depositpaid).toBe('boolean');
  });

  test('returns 404 for a non-existent booking ID', async ({ bookingApi }) => {
    const response = await bookingApi.getBooking(9999999);
    expect(response.status()).toBe(404);
  });

  test('data is consistent across multiple retrievals', async ({ bookingApi }) => {
    const r1 = await bookingApi.getBooking(bookingId);
    const r2 = await bookingApi.getBooking(bookingId);
    expect(await r1.json()).toEqual(await r2.json());
  });
});
