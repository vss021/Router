export const LIMITS = { name: 100, email: 254, tel: 30, message: 1500 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s().-]{6,}$/;

/** Returns trimmed values plus an errors object that is empty when everything is valid. */
export function validateContact(formData) {
  const values = Object.fromEntries(
    Object.keys(LIMITS).map((field) => [field, String(formData.get(field) ?? '').trim()]),
  );
  const errors = {};

  if (!values.name) errors.name = 'Enter your name.';
  if (!values.email) errors.email = 'Enter your email address.';
  else if (!EMAIL.test(values.email)) errors.email = 'Enter an email address like name@example.com.';
  if (values.tel && !PHONE.test(values.tel)) errors.tel = 'Enter a phone number using digits, or leave this empty.';
  if (!values.message) errors.message = 'Write a message.';

  for (const [field, limit] of Object.entries(LIMITS)) {
    if (values[field].length > limit) errors[field] = `Use ${limit} characters or fewer.`;
  }
  return { values, errors };
}
