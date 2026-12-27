export type Lang = 'hy' | 'ru' | 'en';

export type BookingServiceKey =
  | 'home'
  | 'sofa'
  | 'office'
  | 'renovation'
  | 'windows'
  | 'carpet';

export interface BookingFormValues {
  name: string;
  phone: string;
  service: BookingServiceKey;
  date: string;
  address: string;
  notes: string;
}

export interface BookingValidationErrors {
  name?: 'required';
  phone?: 'required' | 'invalid';
}

export const BRAND_CONTACT = {
  phoneDisplay: '+374 77 442554',
  phoneHref: 'tel:+37477442554',
  telegramUrl: 'https://t.me/+37477442554',
  instagramUrl: 'https://www.instagram.com/shinecleaning.yvn?srtk=c3FyMHpyYnBpOGgz',
  facebookUrl: 'https://www.facebook.com/share/19wRCchvet/?mibextid=wwXIfr',
} as const;

export function validateBookingForm(values: BookingFormValues): BookingValidationErrors {
  const errors: BookingValidationErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'required';
  }
  const trimmedPhone = values.phone.trim();
  const digits = trimmedPhone.replace(/\D/g, '');
  if (!trimmedPhone) {
    errors.phone = 'required';
  } else if (digits.length < 8 || digits.length > 15) {
    errors.phone = 'invalid';
  }
  return errors;
}

export function isBookingValid(errors: BookingValidationErrors): boolean {
  return !errors.name && !errors.phone;
}

export function buildBookingMessage(
  values: BookingFormValues,
  serviceLabel: string,
  lang: Lang,
): string {
  const labels = {
    hy: {
      heading: 'Նոր պատվեր — Shine Cleaning',
      name: 'Անուն',
      phone: 'Հեռախոս',
      service: 'Ծառայություն',
      date: 'Օր / Ժամ',
      address: 'Հասցե',
      notes: 'Մանրամասներ',
    },
    ru: {
      heading: 'Новая заявка — Shine Cleaning',
      name: 'Имя',
      phone: 'Телефон',
      service: 'Услуга',
      date: 'Дата / Время',
      address: 'Адрес',
      notes: 'Детали',
    },
    en: {
      heading: 'New Booking — Shine Cleaning',
      name: 'Name',
      phone: 'Phone',
      service: 'Service',
      date: 'Preferred Date / Time',
      address: 'Address',
      notes: 'Details',
    },
  }[lang];

  const lines = [
    labels.heading,
    `${labels.name}: ${values.name.trim()}`,
    `${labels.phone}: ${values.phone.trim()}`,
    `${labels.service}: ${serviceLabel}`,
  ];

  if (values.date.trim()) {
    lines.push(`${labels.date}: ${values.date.trim()}`);
  }
  if (values.address.trim()) {
    lines.push(`${labels.address}: ${values.address.trim()}`);
  }
  if (values.notes.trim()) {
    lines.push(`${labels.notes}: ${values.notes.trim()}`);
  }

  return lines.join('\n');
}
