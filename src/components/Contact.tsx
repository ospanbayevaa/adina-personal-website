import { useState, type FormEvent } from 'react';
import { Copy, Check, Send, Mail, Github } from 'lucide-react';
import type { ContactStrings, PrivacyStrings } from '@/i18n';
import { Reveal } from '@/components/Reveal';

const EMAIL = 'a_ospanbayeva@kbtu.kz';
const GITHUB_URL = 'https://github.com/ospanbayevaa';

interface FormState {
  name: string;
  email: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

export function Contact({
  t,
  privacy,
}: {
  t: ContactStrings;
  privacy: PrivacyStrings;
}) {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = t.formNameError;
    if (!form.email.trim()) e.email = t.formEmailError;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t.formEmailInvalid;
    if (!form.message.trim()) e.message = t.formMessageError;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`Website message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const update = (field: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-cream-50 dark:bg-ink-800/30">
      <div className="container-ed">
        <Reveal className="mb-12 text-center">
          <p className="eyebrow mb-4">{t.eyebrow}</p>
          <h2 className="section-title mb-4">{t.title}</h2>
          <p className="mx-auto max-w-xl text-ink-500 dark:text-ink-300">{t.subtitle}</p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[0.7fr_1fr] lg:gap-12">
          {/* Email card + privacy */}
          <Reveal className="flex flex-col gap-6">
            <div className="rounded-2xl border border-ink-200 dark:border-ink-700 bg-cream-100 dark:bg-ink-900 p-7">
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-ink-400 dark:text-ink-300">
                <Mail size={16} /> {t.emailLabel}
              </p>
              <p className="font-serif text-lg font-bold break-all">{EMAIL}</p>
              <button
                onClick={copyEmail}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink-300 dark:border-ink-600 px-4 py-2 text-sm font-semibold text-ink-600 dark:text-cream-200 transition-colors hover:border-accent-500 hover:text-accent-500"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? t.copied : t.copy}
              </button>
            </div>

            {/* GitHub card */}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-ink-200 dark:border-ink-700 bg-cream-100 dark:bg-ink-900 p-7 transition-colors hover:border-accent-500"
            >
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-ink-400 dark:text-ink-300">
                <Github size={16} /> {t.githubLabel}
              </p>
              <p className="font-serif text-lg font-bold break-all">github.com/ospanbayevaa</p>
            </a>

            {/* Privacy note */}
            <div className="rounded-2xl border border-ink-200 dark:border-ink-700 p-6">
              <h3 className="mb-2 font-serif text-lg font-bold">{privacy.title}</h3>
              <p className="text-sm leading-relaxed text-ink-500 dark:text-ink-300">
                {privacy.text}
              </p>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={150}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-ink-200 dark:border-ink-700 bg-cream-100 dark:bg-ink-900 p-7"
            >
              <div className="mb-5">
                <label htmlFor="cf-name" className="mb-1.5 block text-sm font-semibold">
                  {t.formName}
                </label>
                <input
                  id="cf-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder={t.namePlaceholder}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'cf-name-err' : undefined}
                  className="w-full rounded-lg border border-ink-200 dark:border-ink-700 bg-cream-50 dark:bg-ink-800 px-4 py-3 text-sm focus:border-accent-500 focus:outline-none"
                />
                {errors.name && (
                  <p id="cf-name-err" className="mt-1.5 text-sm text-accent-600 dark:text-accent-300">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="mb-5">
                <label htmlFor="cf-email" className="mb-1.5 block text-sm font-semibold">
                  {t.formEmail}
                </label>
                <input
                  id="cf-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder={t.emailPlaceholder}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'cf-email-err' : undefined}
                  className="w-full rounded-lg border border-ink-200 dark:border-ink-700 bg-cream-50 dark:bg-ink-800 px-4 py-3 text-sm focus:border-accent-500 focus:outline-none"
                />
                {errors.email && (
                  <p id="cf-email-err" className="mt-1.5 text-sm text-accent-600 dark:text-accent-300">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="mb-6">
                <label htmlFor="cf-msg" className="mb-1.5 block text-sm font-semibold">
                  {t.formMessage}
                </label>
                <textarea
                  id="cf-msg"
                  rows={5}
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder={t.messagePlaceholder}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'cf-msg-err' : undefined}
                  className="w-full resize-none rounded-lg border border-ink-200 dark:border-ink-700 bg-cream-50 dark:bg-ink-800 px-4 py-3 text-sm focus:border-accent-500 focus:outline-none"
                />
                {errors.message && (
                  <p id="cf-msg-err" className="mt-1.5 text-sm text-accent-600 dark:text-accent-300">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-ink-800 px-6 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-accent-500 dark:bg-cream-100 dark:text-ink-900 dark:hover:bg-accent-500 dark:hover:text-white"
              >
                <Send size={16} />
                {t.formSubmit}
              </button>

              {sent && (
                <p className="mt-4 rounded-lg bg-green-50 dark:bg-green-900/20 px-4 py-3 text-sm font-medium text-green-700 dark:text-green-300">
                  {t.formSuccess}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
