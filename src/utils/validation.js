/**
 * Reusable form validation helpers for the WorkSphere authentication flows.
 * Pure functions return an error message string, or an empty string when valid.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_CHARS_REGEX = /^[+\d\s()-]+$/;

/**
 * Validates that a required text field is not blank.
 * @param {string} value - The input value to check.
 * @param {string} fieldLabel - Human-readable field name for error messages.
 * @returns {string} Error message or empty string.
 */
export function validateRequired(value, fieldLabel) {
  if (!value || !value.trim()) {
    return `${fieldLabel} is required.`;
  }
  return '';
}

/**
 * Validates an email address for presence and standard format.
 * @param {string} email - Email string entered by the user.
 * @returns {string} Error message or empty string.
 */
export function validateEmail(email) {
  const requiredError = validateRequired(email, 'Email address');
  if (requiredError) {
    return requiredError;
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return 'Please enter a valid corporate or personal email address (e.g., name@company.com).';
  }
  return '';
}

/**
 * Validates a phone number for presence, allowed characters, and 10-15 digits.
 * @param {string} phone - Phone number entered by the user.
 * @returns {string} Error message or empty string.
 */
export function validatePhone(phone) {
  const requiredError = validateRequired(phone, 'Phone number');
  if (requiredError) {
    return requiredError;
  }

  const trimmed = phone.trim();
  if (!PHONE_ALLOWED_CHARS_REGEX.test(trimmed)) {
    return 'Phone number may only include digits, spaces, parentheses, hyphens, and +.';
  }

  const digitsOnly = trimmed.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    return 'Please enter a valid phone number with 10 to 15 digits.';
  }

  return '';
}

/**
 * Validates all Login form fields and returns an errors object.
 * @param {{ email: string, password: string }} values
 * @returns {{ email?: string, password?: string }}
 */
export function validateLoginForm(values) {
  const errors = {};

  const emailError = validateEmail(values.email);
  if (emailError) {
    errors.email = emailError;
  }

  const passwordError = validateRequired(values.password, 'Password');
  if (passwordError) {
    errors.password = passwordError;
  }

  return errors;
}

/**
 * Validates all Registration form fields and returns an errors object.
 * @param {{
 *   fullName: string,
 *   email: string,
 *   phone: string,
 *   password: string,
 *   confirmPassword: string
 * }} values
 * @returns {Record<string, string>}
 */
export function validateRegisterForm(values) {
  const errors = {};

  const fullNameError = validateRequired(values.fullName, 'Full name');
  if (fullNameError) {
    errors.fullName = fullNameError;
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters long.';
  }

  const emailError = validateEmail(values.email);
  if (emailError) {
    errors.email = emailError;
  }

  const phoneError = validatePhone(values.phone);
  if (phoneError) {
    errors.phone = phoneError;
  }

  const passwordRequired = validateRequired(values.password, 'Password');
  if (passwordRequired) {
    errors.password = passwordRequired;
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters long.';
  }

  const confirmRequired = validateRequired(values.confirmPassword, 'Confirm password');
  if (confirmRequired) {
    errors.confirmPassword = confirmRequired;
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match. Please re-enter the same password.';
  }

  return errors;
}
