import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBookingMessage, isBookingValid, validateBookingForm } from './booking';

test('validateBookingForm rejects empty name and invalid phone', () => {
  const emptyErrors = validateBookingForm({
    name: '',
    phone: '',
    service: 'home',
    date: '',
    address: '',
    notes: '',
  });
  assert.equal(emptyErrors.name, 'required');
  assert.equal(emptyErrors.phone, 'required');
  assert.equal(isBookingValid(emptyErrors), false);

  const shortPhoneErrors = validateBookingForm({
    name: 'Aram',
    phone: '1234',
    service: 'home',
    date: '',
    address: '',
    notes: '',
  });
  assert.equal(shortPhoneErrors.name, undefined);
  assert.equal(shortPhoneErrors.phone, 'invalid');
});

test('validateBookingForm accepts valid Armenian phone numbers', () => {
  const errors = validateBookingForm({
    name: 'Ani Sargsyan',
    phone: '+374 77 442554',
    service: 'sofa',
    date: 'Tomorrow 14:00',
    address: 'Kentron',
    notes: 'L-shaped sofa',
  });
  assert.equal(isBookingValid(errors), true);
});

test('buildBookingMessage formats clean trilingual summaries', () => {
  const hy = buildBookingMessage(
    {
      name: 'Արամ',
      phone: '+37477442554',
      service: 'renovation',
      date: 'Երկուշաբթի 10:00',
      address: 'Կենտրոն',
      notes: '90 մ²',
    },
    'Վերանորոգումից հետո մաքրում',
    'hy',
  );
  assert.match(hy, /Նոր պատվեր — Shine Cleaning/);
  assert.match(hy, /Արամ/);
  assert.match(hy, /90 մ²/);

  const en = buildBookingMessage(
    {
      name: 'Elena',
      phone: '+37477442554',
      service: 'sofa',
      date: '',
      address: '',
      notes: '',
    },
    'Upholstery & Sofa Dry Cleaning',
    'en',
  );
  assert.match(en, /New Booking — Shine Cleaning/);
  assert.doesNotMatch(en, /Preferred Date/);
});
