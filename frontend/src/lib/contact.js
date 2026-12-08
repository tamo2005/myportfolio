/**
 * lib/contact.js
 *
 * Sends contact-form messages. With EmailJS keys set (see .env.example) the
 * message is sent straight from the browser. Without them, the form builds a
 * mailto: link so the visitor's own email app sends it. It never pretends a
 * message was sent when it wasn't.
 */
import { emailjsConfig, site } from '../config/site.js';

export const canSendDirectly = Boolean(
  emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey,
);

/** Send through EmailJS. Rejects if the service is unreachable or refuses. */
export async function sendMessage({ name, email, message }) {
  const { default: emailjs } = await import('@emailjs/browser');
  return emailjs.send(
    emailjsConfig.serviceId,
    emailjsConfig.templateId,
    { from_name: name, from_email: email, reply_to: email, message, to_name: 'Tamagno' },
    { publicKey: emailjsConfig.publicKey },
  );
}

/** A mailto: link with the message already filled in. */
export function mailtoLink({ name, email, message }) {
  const subject = `Hello from ${name || 'your portfolio'}`;
  const body = `${message}\n\n${name}\n${email}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Returns an error message for each invalid field, or an empty object. */
export function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter an email address like you@example.com.';
  if (message.trim().length < 10) errors.message = 'Write at least 10 characters.';
  return errors;
}
