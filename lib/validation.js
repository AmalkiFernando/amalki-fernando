/**
 * Contact-form validation shared by the client form and the API route,
 * so the browser and the server can never disagree about what is valid.
 */

export const FIELD_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 160 },
  subject: { min: 3, max: 120 },
  message: { min: 20, max: 3000 },
};

// Pragmatic address check: one @, a dot-bearing domain, no whitespace.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

/**
 * @param {{name?: string, email?: string, subject?: string, message?: string}} values
 * @returns {Record<string, string>} field name → error message (empty when valid)
 */
export function validateContact(values) {
  const errors = {};
  const name = (values.name ?? "").trim();
  const email = (values.email ?? "").trim();
  const subject = (values.subject ?? "").trim();
  const message = (values.message ?? "").trim();

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < FIELD_LIMITS.name.min) {
    errors.name = `Name must be at least ${FIELD_LIMITS.name.min} characters.`;
  } else if (name.length > FIELD_LIMITS.name.max) {
    errors.name = `Name must be under ${FIELD_LIMITS.name.max} characters.`;
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > FIELD_LIMITS.email.max) {
    errors.email = "That email address is too long.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!subject) {
    errors.subject = "Please enter a subject.";
  } else if (subject.length < FIELD_LIMITS.subject.min) {
    errors.subject = `Subject must be at least ${FIELD_LIMITS.subject.min} characters.`;
  } else if (subject.length > FIELD_LIMITS.subject.max) {
    errors.subject = `Subject must be under ${FIELD_LIMITS.subject.max} characters.`;
  }

  if (!message) {
    errors.message = "Please enter a message.";
  } else if (message.length < FIELD_LIMITS.message.min) {
    errors.message = `Message must be at least ${FIELD_LIMITS.message.min} characters.`;
  } else if (message.length > FIELD_LIMITS.message.max) {
    errors.message = `Message must be under ${FIELD_LIMITS.message.max} characters.`;
  }

  return errors;
}
