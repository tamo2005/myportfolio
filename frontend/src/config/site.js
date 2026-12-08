/**
 * config/site.js
 *
 * Site-wide settings: your name, contact details, links and the order of the
 * sections. Change a value here and it updates everywhere on the site.
 */

export const site = {
  name: 'Tamagno Roy',
  url: 'https://myportfolio-mauve-tau-42.vercel.app',
  location: 'Barrackpore, Kolkata, India',
  email: 'tamagnoroy.roy2005@gmail.com',

  /** The résumé lives in public/assets. Replace the PDF to update it. */
  resumeUrl: '/assets/Tamagno_Roy.pdf',
  resumeFileName: 'Tamagno_Roy_Resume.pdf',

  /** Google Calendar booking page used by every "Book a call" link. */
  calendarUrl:
    'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1yqo8o5Rx6xThID3r3a48rHlUceXcwnuxYB_jESVun_ben95EXcHRTxiTJKR_wKsjPAwAE4_2i?gv=true',

  /** GitHub username used by the live "Lab" section. */
  githubUser: 'tamo2005',

  links: {
    github: 'https://github.com/tamo2005',
    linkedin: 'https://www.linkedin.com/in/tamo2005/',
  },
};

/**
 * Page sections in the order they appear. The id is the anchor (#about) and
 * the label is what the navigation shows.
 */
export const sections = [
  { id: 'brief', label: 'Brief' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'ai', label: 'AI' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'awards', label: 'Awards' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];

/**
 * EmailJS keys for the contact form. They come from environment variables so
 * they never live in the code (see .env.example). Without them the form opens
 * the visitor's email app instead.
 */
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '',
};
