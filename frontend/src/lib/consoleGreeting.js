/**
 * lib/consoleGreeting.js
 * A note for developers who open the browser console.
 */
import { site } from '../config/site.js';

export function printConsoleGreeting() {
  const wordmark =
    'background:#ec1d24;color:#fff;font:700 28px Impact,sans-serif;padding:6px 12px;text-transform:uppercase';
  const body = 'font:14px system-ui,sans-serif;line-height:1.6';

  console.log('%cTamagno Roy', wordmark);
  console.log(
    `%cOh, a fellow developer. Nick Fury would like a word about the Avengers Initiative.\n` +
      `If you're hiring, the contact form is at the bottom, or email ${site.email}.\n` +
      `Source code: ${site.links.github}/myportfolio\n` +
      `Psst: type hulk, groot, jarvis or thanos anywhere on the page.`,
    body,
  );
}
