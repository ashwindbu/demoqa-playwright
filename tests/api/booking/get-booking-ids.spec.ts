import { test, expect } from '../../../fixtures/base-test';
import { TestDataFactory } from '../../../utils/test-data-factory';
import { BookingIdObject } from '../../../types/booking-types';

test.describe('Booking - Get IDs', () => {
  test('returns list of all booking IDs', async ({ bookingApi }) => {
    const response = await bookingApi.getBookingIds();

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });

  test('filters bookings by firstname', async ({ bookingApi }) => {
    const uniqueName = `Test_${Date.now()}`;
    const createResponse = await bookingApi.createBooking(
      TestDataFactory.generateBookingWithGuest(uniqueName, 'Filter')
    );
    const created = await createResponse.json();

    const filterResponse = await bookingApi.getBookingIds({ firstname: uniqueName });
    const ids = await filterResponse.json();

    const found = ids.find((b: BookingIdObject) => b.bookingid === created.bookingid);
    expect(found).toBeDefined();
  });

  test('returns empty array for non-existent name', async ({ bookingApi }) => {
    const response = await bookingApi.getBookingIds({ firstname: `NoSuchUser_${Date.now()}` });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.length).toBe(0);
  });
});
