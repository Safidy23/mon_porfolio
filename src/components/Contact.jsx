import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  Instagram,
  Facebook,
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useI18n } from '../i18n/LanguageContext';
import Reveal from './Reveal';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

function validate(form, t) {
  const errors = {};
  if (!form.name.trim()) errors.name = t('contact.errName');
  if (!form.email.trim()) {
    errors.email = t('contact.errEmailReq');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = t('contact.errEmailBad');
  }
  if (!form.subject.trim()) errors.subject = t('contact.errSubject');
  if (!form.message.trim()) errors.message = t('contact.errMessage');
  return errors;
}

export default function Contact() {
  const { t, c } = useI18n();
  const CONTACT_ITEMS = [
    { icon: Mail, label: t('contact.email'), value: c.personal.email, href: `mailto:${c.personal.email}` },
    {
      icon: Phone,
      label: t('contact.phone'),
      value: c.personal.phone,
      href: `tel:${c.personal.phone.replace(/\s+/g, '')}`,
    },
    { icon: MapPin, label: t('contact.location'), value: c.personal.location, href: null },
    { icon: Github, label: 'GitHub', value: 'GitHub', href: c.social.github },
    { icon: Facebook, label: 'Facebook', value: 'Facebook', href: c.social.facebook },
    { icon: Instagram, label: 'Instagram', value: 'Instagram', href: c.social.instagram },
  ];
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [honeypot, setHoneypot] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const validationErrors = validate(form, t);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    // Anti-spam : un robot remplit le champ caché, un humain non.
    if (honeypot) return;

    setStatus('sending');
    try {
      const response = await fetch(c.contactForm.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `[Portfolio] ${form.subject}`,
          _replyto: form.email,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || String(result.success) === 'false') throw new Error('send-failed');
      setStatus('success');
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section-container py-12 sm:py-20">
      <Reveal>
        <p className="font-mono text-sm font-medium text-accent">{t('contact.kicker')}</p>
        <h2 className="section-heading mt-2">{t('contact.title')}</h2>
        <p className="section-subheading">
          {t('contact.subtitle')}
        </p>
      </Reveal>

      <div className="mt-14 grid gap-8 lg:grid-cols-5">
        <Reveal direction="left" className="lg:col-span-2">
          <div className="glass-panel h-full rounded-2xl p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{t('contact.details')}</h3>
            <ul className="mt-6 space-y-5">
              {CONTACT_ITEMS.map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <item.icon size={18} />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="link-underline text-sm font-medium text-zinc-800 dark:text-zinc-200"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                        {item.value}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal direction="right" className="lg:col-span-3">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass-panel relative space-y-5 overflow-hidden rounded-2xl p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {t('contact.name')}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className="w-full rounded-xl border border-zinc-300 bg-transparent px-4 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-accent dark:border-white/15 dark:text-white"
                  placeholder={t('contact.namePh')}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1.5 text-xs text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {t('contact.email')}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className="w-full rounded-xl border border-zinc-300 bg-transparent px-4 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-accent dark:border-white/15 dark:text-white"
                  placeholder={t('contact.emailPh')}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-xs text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {t('contact.subject')}
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
                className="w-full rounded-xl border border-zinc-300 bg-transparent px-4 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-accent dark:border-white/15 dark:text-white"
                placeholder={t('contact.subjectPh')}
              />
              {errors.subject && (
                <p id="subject-error" className="mt-1.5 text-xs text-red-500">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {t('contact.message')}
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className="w-full resize-none rounded-xl border border-zinc-300 bg-transparent px-4 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-accent dark:border-white/15 dark:text-white"
                placeholder={t('contact.messagePh')}
              />
              {errors.message && (
                <p id="message-error" className="mt-1.5 text-xs text-red-500">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
              <label htmlFor="website">{t('contact.honeypot')}</label>
              <input
                id="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  {t('contact.sending')}
                </>
              ) : (
                <>
                  <Send size={16} />
                  {t('contact.send')}
                </>
              )}
            </button>

            <div aria-live="polite">
              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-2 text-sm font-medium text-emerald-500"
                >
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                  {t('contact.success')}
                </motion.p>
              )}
              {status === 'error' && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-2 text-sm font-medium text-red-500"
                >
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  <span>
                    {t('contact.errorPre')}{' '}
                    <a href={`mailto:${c.personal.email}`} className="underline">
                      {c.personal.email}
                    </a>
                    .
                  </span>
                </motion.p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
