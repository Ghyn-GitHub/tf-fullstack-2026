const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const POSTAL_CODE_REGEX = /^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/;
const PHONE_REGEX = /^[6-9]\d{8}$/;
const ELEVATOR_CODE_REGEX = /^ASC-\d{4}$/;

export const isValidEmail = (email) => EMAIL_REGEX.test(email.trim());

export const isValidPostalCode = (postalCode) =>
  POSTAL_CODE_REGEX.test(postalCode.trim());

export const isValidPhone = (phone) => PHONE_REGEX.test(phone.trim());

export const isValidElevatorCode = (code) =>
  ELEVATOR_CODE_REGEX.test(code.trim().toUpperCase());
