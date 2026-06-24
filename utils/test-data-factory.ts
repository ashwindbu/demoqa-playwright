import { faker } from '@faker-js/faker';
import { CreateBookingRequest } from '../types/booking-types';

export class TestDataFactory {
  static generateValidBooking(overrides?: Partial<CreateBookingRequest>): CreateBookingRequest {
    const checkin = faker.date.soon({ days: 30 });
    const checkout = faker.date.soon({ days: 7, refDate: checkin });

    return {
      firstname: faker.person.firstName(),
      lastname: faker.person.lastName(),
      totalprice: faker.number.int({ min: 50, max: 500 }),
      depositpaid: faker.datatype.boolean(),
      bookingdates: {
        checkin: checkin.toISOString().split('T')[0],
        checkout: checkout.toISOString().split('T')[0],
      },
      additionalneeds: faker.helpers.arrayElement(['Breakfast', 'Lunch', 'Late checkout', 'Early checkin']),
      ...overrides,
    };
  }

  static generateBookingWithGuest(
    firstname: string,
    lastname: string,
    overrides?: Partial<CreateBookingRequest>
  ): CreateBookingRequest {
    return this.generateValidBooking({ firstname, lastname, ...overrides });
  }
}
