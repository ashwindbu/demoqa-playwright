import { test, expect } from '../../../fixtures/base-test';
import { TestDataFactory } from '../../../utils/test-data-factory';

test.describe('Booking - Create', () => {
  test('creates a booking and returns booking ID', async ({ bookingApi }) => {
    const bookingData = TestDataFactory.generateValidBooking();
    const response = await bookingApi.createBooking(bookingData);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.bookingid).toBeGreaterThan(0);
    expect(body.booking.firstname).toBe(bookingData.firstname);
    expect(body.booking.lastname).toBe(bookingData.lastname);
    expect(body.booking.totalprice).toBe(bookingData.totalprice);
    expect(body.booking.depositpaid).toBe(bookingData.depositpaid);
  });

  test('creates booking with depositpaid true', async ({ bookingApi }) => {
    const bookingData = TestDataFactory.generateValidBooking({ depositpaid: true });
    const response = await bookingApi.createBooking(bookingData);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.booking.depositpaid).toBe(true);
  });

  test('creates booking with depositpaid false', async ({ bookingApi }) => {
    const bookingData = TestDataFactory.generateValidBooking({ depositpaid: false });
    const response = await bookingApi.createBooking(bookingData);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.booking.depositpaid).toBe(false);
  });
});
