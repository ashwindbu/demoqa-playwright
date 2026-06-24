import { APIRequestContext } from '@playwright/test';
import { CreateBookingRequest, UpdateBookingRequest, GetBookingIdsParams } from '../types/booking-types';

export class BookingAPI {
  constructor(
    private request: APIRequestContext,
    private baseURL: string
  ) {}

  async getBookingIds(params?: GetBookingIdsParams) {
    return this.request.get(`${this.baseURL}/booking`, {
      params: params as Record<string, string>,
    });
  }

  async getBooking(bookingId: number) {
    return this.request.get(`${this.baseURL}/booking/${bookingId}`);
  }

  async createBooking(booking: CreateBookingRequest) {
    return this.request.post(`${this.baseURL}/booking`, {
      headers: { 'Content-Type': 'application/json' },
      data: booking,
    });
  }

  async updateBooking(
    bookingId: number,
    booking: UpdateBookingRequest,
    token: string
  ) {
    return this.request.put(`${this.baseURL}/booking/${bookingId}`, {
      headers: {
        'Content-Type': 'application/json',
        Cookie: `token=${token}`,
      },
      data: booking,
    });
  }

  async deleteBooking(bookingId: number, token: string) {
    return this.request.delete(`${this.baseURL}/booking/${bookingId}`, {
      headers: {
        'Content-Type': 'application/json',
        Cookie: `token=${token}`,
      },
    });
  }
}
