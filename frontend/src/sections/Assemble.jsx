/**
 * sections/Assemble.jsx
 *
 * "Avengers, assemble.": the Contact section, on a full Marvel-red field.
 * The form sends through EmailJS when its keys are set; otherwise it opens
 * the visitor's email app with the message filled in (see lib/contact.js).
 */
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RevealTitle } from '../components/ui/SectionHeader.jsx';
import Icon from '../components/ui/Icon.jsx';
import { site } from '../config/site.js';
import { canSendDirectly, mailtoLink, sendMessage, validate } from '../lib/contact.js';

const contactLinks = [
  { icon: 'mail', label: site.email, href: `mailto:${site.email}` },
  { icon: 'linkedin', label: 'LinkedIn', href: site.links.linkedin, external: true },
  { icon: 'github', label: 'GitHub', href: site.links.github, external: true },
  { icon: 'calendar', label: 'Book a 30-minute call', href: site.calendarUrl, external: true },
  { icon: 'download', label: 'Download my résumé', href: site.resumeUrl, download: site.resumeFileName },
];

const empty = { name: '', email: '', message: '', company: '' };

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block font-bold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-red-deep">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed | handed-off

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const submit = async (event) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    // Bots fill in the hidden "company" field; people never see it.
    if (form.company) {
      setStatus('sent');
      return;
    }

    if (!canSendDirectly) {
      window.location.href = mailtoLink(form);
      setStatus('handed-off');
      return;
    }

    setStatus('sending');
    try {
      await sendMessage(form);
      setStatus('sent');
      setForm(empty);
    } catch {
      setStatus('failed');
    }
  };

  const input = 'mt-2 block w-full border-[2.5px] border-ink bg-paper px-3.5 py-3 text-ink placeholder:text-ink/45 focus:outline-none focus-visible:shadow-[4px_4px_0_var(--color-red)]';
  const describedBy = (field) => (errors[field] ? `${field}-error` : undefined);

  if (status === 'sent' || status === 'handed-off') {
    return (
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-8 text-center" role="status">
        <p className="sfx !text-red">{status === 'sent' ? 'Thwip!' : 'Whoosh!'}</p>
        <h3 className="display mt-4 text-5xl">{status === 'sent' ? 'Message sent.' : 'Check your email app.'}</h3>
        <p className="mx-auto mt-3 max-w-sm">
          {status === 'sent'
            ? "I'll reply within a day. Probably faster than a Quinjet."
            : `Your message should be open and ready to send. If nothing opened, email me at ${site.email}.`}
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="btn btn-outline-ink mt-6">
          Write another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <h3 className="display text-4xl">Send a message</h3>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" value={form.name} onChange={update} aria-invalid={Boolean(errors.name)} aria-describedby={describedBy('name')} className={input} />
        </Field>
        <Field id="email" label="Your email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={update} aria-invalid={Boolean(errors.email)} aria-describedby={describedBy('email')} className={input} />
        </Field>
      </div>

      <Field id="message" label="Message" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={form.message}
          onChange={update}
          placeholder="We're putting a team together…"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message')}
          className={`${input} resize-y`}
        />
      </Field>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" value={form.company} onChange={update} />
      </div>

      <AnimatePresence>
        {status === 'failed' && (
          <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="border-l-4 border-red-deep pl-3 font-semibold">
            Your message didn’t send. Try again, or email me at{' '}
            <a href={`mailto:${site.email}`} className="text-link">{site.email}</a>.
          </motion.p>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === 'sending'} className="btn btn-ink">
          <Icon name="mail" size={18} />
          {status === 'sending' ? 'Sending…' : canSendDirectly ? 'Send message' : 'Open in my email app'}
        </button>
        {!canSendDirectly && <p className="text-sm text-ink/70">Opens your email app with the message filled in.</p>}
      </div>
    </form>
  );
}

export default function Assemble() {
  return (
    <section id="contact" className="section overflow-hidden bg-red text-paper">
      <div
        aria-hidden="true"
        className="dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(circle_at_100%_0%,#000,transparent_60%)]"
        style={{ '--dot': 'rgb(0 0 0 / 0.3)', '--dot-size': '14px' }}
      />
      <div className="container-x relative grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="min-w-0">
          <RevealTitle text="Avengers, assemble." className="display text-[clamp(3.75rem,10vw,8.5rem)]" />
          <p className="mt-6 max-w-[30rem] text-[1.2rem] font-semibold leading-snug">
            Hiring, building something, or want to argue about the best MCU movie? Send me a message. I usually reply within a day.
          </p>

          <ul className="mt-10 space-y-3">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  {...(link.download ? { download: link.download } : {})}
                  className="group inline-flex max-w-full items-center gap-3 text-[1.15rem] font-bold"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center border-[2.5px] border-paper transition-colors group-hover:bg-paper group-hover:text-red">
                    <Icon name={link.icon} size={18} />
                  </span>
                  {/* Long labels (the email address) wrap instead of running off a narrow phone. */}
                  <span className="min-w-0 underline decoration-2 underline-offset-4 [overflow-wrap:anywhere] group-hover:decoration-ink">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          className="panel p-6 shadow-[12px_12px_0_var(--color-ink)] md:p-9"
          initial={{ opacity: 0, y: 50, rotate: 2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: 'spring', stiffness: 140, damping: 18 }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
