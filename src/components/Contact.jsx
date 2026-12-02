import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiAlertCircle, FiCheckCircle, FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { isFilled, isLink, profile, socials } from '../data/site';
import Reveal from './ui/Reveal';
import Section from './ui/Section';

/* ------------------------------------------------------------------
   EmailJS configuration comes from environment variables (.env).
   See .env.example and README.md for setup.
------------------------------------------------------------------- */
const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const isEmailConfigured = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

const initialValues = { name: '', email: '', subject: '', message: '', website: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MAX = 2000;

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.';
  if (values.message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.';
  else if (values.message.length > MESSAGE_MAX) errors.message = `Please keep your message under ${MESSAGE_MAX} characters.`;
  return errors;
}

function Field({ id, label, error, as = 'input', className = '', ...props }) {
  const Component = as;
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-fg">
        {label}
      </label>
      <Component
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`block w-full rounded-xl border bg-bg px-4 py-3 text-[0.95rem] text-fg placeholder:text-subtle transition-colors outline-none focus:ring-4 ${
          error
            ? 'border-red-500/70 focus:border-red-500 focus:ring-red-500/15'
            : 'border-border hover:border-border-strong focus:border-accent focus:ring-accent/15'
        } ${as === 'textarea' ? 'min-h-36 resize-y' : 'h-12'}`}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
          <FiAlertCircle aria-hidden="true" className="size-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

function ContactItem({ icon: Icon, label, value, href }) {
  const content = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-fg transition-colors group-hover:bg-accent group-hover:text-white">
        <Icon aria-hidden="true" className="size-[1.1rem]" />
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[0.7rem] tracking-wider text-subtle uppercase">{label}</span>
        <span className="block truncate font-medium text-fg">{value}</span>
      </span>
    </>
  );
  const classes =
    'group flex items-center gap-4 rounded-card border border-border bg-surface p-4 shadow-card transition-all duration-300';

  if (href) {
    const external = href.startsWith('http');
    return (
      <a
        href={href}
        className={`${classes} hover:-translate-y-0.5 hover:border-accent/50`}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }
  return <div className={classes}>{content}</div>;
}

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [feedback, setFeedback] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
    if (status === 'success' || status === 'error') setStatus('idle');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) {
      document.getElementById(Object.keys(validationErrors)[0])?.focus();
      return;
    }

    // Honeypot: real visitors never fill the hidden "website" field.
    if (values.website) {
      setStatus('success');
      setFeedback('Thanks! Your message has been sent.');
      setValues(initialValues);
      return;
    }

    if (!isEmailConfigured) {
      setStatus('error');
      setFeedback(
        isFilled(profile.email)
          ? `The contact form isn't connected yet. Please email me directly at ${profile.email}.`
          : "The contact form isn't connected yet. Please reach out through LinkedIn or GitHub for now.",
      );
      if (import.meta.env.DEV) {
        console.warn('[Contact] EmailJS is not configured. Add the VITE_EMAILJS_* variables to your .env file.');
      }
      return;
    }

    setStatus('sending');
    try {
      // Loaded on demand so it doesn't slow down the first page load.
      const emailjs = await import('@emailjs/browser');
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          name: values.name.trim(),
          email: values.email.trim(),
          reply_to: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        },
        { publicKey: EMAILJS.publicKey },
      );
      setStatus('success');
      setFeedback("Thanks for reaching out! Your message has been sent and I'll get back to you soon.");
      setValues(initialValues);
    } catch (error) {
      console.error('[Contact] Failed to send message:', error);
      setStatus('error');
      setFeedback(
        isFilled(profile.email)
          ? `Sorry, something went wrong while sending your message. Please try again or email me at ${profile.email}.`
          : 'Sorry, something went wrong while sending your message. Please try again in a moment.',
      );
    }
  };

  const isSending = status === 'sending';

  return (
    <Section
      id="contact"
      index="05"
      eyebrow="Contact"
      title="Let's work together"
      intro="I'm currently looking for internship and entry-level web development opportunities. If you have a role, a project, or just a question, I'd be glad to hear from you."
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
        {/* Contact details */}
        <Reveal className="flex flex-col gap-4">
          <ContactItem
            icon={FiMail}
            label="Email"
            value={profile.email}
            href={isFilled(profile.email) ? `mailto:${profile.email}` : undefined}
          />
          <ContactItem
            icon={FaLinkedinIn}
            label="LinkedIn"
            value={isLink(socials.linkedin) ? 'Connect on LinkedIn' : 'Link coming soon'}
            href={isLink(socials.linkedin) ? socials.linkedin : undefined}
          />
          <ContactItem
            icon={FaGithub}
            label="GitHub"
            value={isLink(socials.github) ? 'See my code on GitHub' : 'Link coming soon'}
            href={isLink(socials.github) ? socials.github : undefined}
          />
          <ContactItem icon={FiMapPin} label="Location" value={profile.location} />
        </Reveal>

        {/* Form */}
        <Reveal delay={0.08}>
          <form
            noValidate
            onSubmit={handleSubmit}
            aria-label="Contact form"
            className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id="name"
                label="Name"
                autoComplete="name"
                placeholder="Your name"
                value={values.name}
                onChange={handleChange}
                error={errors.name}
                disabled={isSending}
              />
              <Field
                id="email"
                label="Email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={handleChange}
                error={errors.email}
                disabled={isSending}
              />
              <Field
                id="subject"
                label="Subject"
                placeholder="Internship opportunity, project idea…"
                value={values.subject}
                onChange={handleChange}
                error={errors.subject}
                disabled={isSending}
                className="sm:col-span-2"
              />
              <Field
                id="message"
                as="textarea"
                label="Message"
                rows={5}
                maxLength={MESSAGE_MAX + 200}
                placeholder="Tell me a little about the opportunity or what you'd like to discuss."
                value={values.message}
                onChange={handleChange}
                error={errors.message}
                disabled={isSending}
                className="sm:col-span-2"
              />

              {/* Honeypot field — hidden from people and screen readers */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={handleChange} />
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-subtle">
                {values.message.length}/{MESSAGE_MAX} characters
              </p>
              <button
                type="submit"
                disabled={isSending}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 text-sm font-medium text-white shadow-glow transition-all hover:-translate-y-0.5 hover:brightness-110 disabled:translate-y-0 disabled:cursor-wait disabled:opacity-70"
              >
                {isSending ? (
                  <>
                    <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send Message
                    <FiSend aria-hidden="true" className="size-4" />
                  </>
                )}
              </button>
            </div>

            <div aria-live="polite" role="status">
              <AnimatePresence mode="wait">
                {(status === 'success' || status === 'error') && (
                  <motion.p
                    key={status}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-5 flex gap-3 rounded-xl border p-4 text-sm leading-relaxed ${
                      status === 'success'
                        ? 'border-green-500/30 bg-green-500/10 text-green-800 dark:text-green-300'
                        : 'border-red-500/30 bg-red-500/10 text-red-800 dark:text-red-300'
                    }`}
                  >
                    {status === 'success' ? (
                      <FiCheckCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                    ) : (
                      <FiAlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                    )}
                    {feedback}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
