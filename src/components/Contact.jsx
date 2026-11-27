import { useState } from 'react';
import { profile, socialLinks } from '../data/portfolioData';
import { CheckIcon, CopyIcon, MailIcon, SendIcon, SocialIcon } from './Icons';

const Contact = () => {
  const [formState, setFormState] = useState('idle'); // idle | submitting | success | error
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormState('submitting');

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(profile.formAction, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setFormState('success');
        form.reset();
      } else {
        setFormState('error');
      }
    } catch {
      setFormState('error');
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Columna izquierda: info y redes */}
          <div className="lg:col-span-5 flex flex-col reveal-up">
            <span className="eyebrow mb-3">Contacto</span>
            <h2 className="headline-2 mb-5">
              Hablemos de tu próximo proyecto.
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed mb-8 max-w-md">
              ¿Tienes una idea, proyecto web o una oportunidad laboral en mente? Escríbeme y conversemos sobre cómo puedo aportar valor a tu equipo.
            </p>

            {/* Tarjeta de correo directo */}
            <div className="card-surface p-4 sm:p-5 mb-8 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-3 text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors min-w-0"
              >
                <span className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 grid place-items-center shrink-0">
                  <MailIcon className="w-5 h-5" />
                </span>
                <span className="truncate">{profile.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wide bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-blue-600 hover:text-white transition-colors"
                aria-label="Copiar dirección de correo electrónico"
              >
                {copied ? (
                  <>
                    <CheckIcon className="w-3.5 h-3.5" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="w-3.5 h-3.5" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>

            {/* Redes sociales */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-3">
                Redes sociales
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.map(({ id, label, href }) => (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visitar perfil en ${label}`}
                    title={label}
                    className="w-12 h-12 grid place-items-center rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white hover:-translate-y-0.5 transition-all"
                  >
                    <SocialIcon id={id} className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Columna derecha: formulario */}
          <div className="lg:col-span-7 reveal-up">
            <form
              onSubmit={handleSubmit}
              className="card-surface p-6 sm:p-8 lg:p-10 shadow-sm"
              noValidate={false}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="name" className="label">
                    Nombre
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    autoComplete="name"
                    required
                    placeholder="Tu nombre"
                    className="text-field"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="label">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    autoComplete="email"
                    required
                    placeholder="tu@email.com"
                    className="text-field"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="label">
                  Mensaje
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={5}
                  required
                  placeholder="Cuéntame sobre tu proyecto, equipo o consulta..."
                  className="text-field resize-y min-h-[140px] max-h-80"
                />
              </div>

              {formState === 'success' && (
                <div
                  role="status"
                  className="mb-5 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-sm font-medium flex items-center gap-2.5"
                >
                  <CheckIcon className="w-4 h-4 shrink-0" />
                  <span>
                    ¡Gracias por escribir! Tu mensaje fue enviado correctamente y te responderé a la brevedad.
                  </span>
                </div>
              )}

              {formState === 'error' && (
                <div
                  role="alert"
                  className="mb-5 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-400 text-sm font-medium"
                >
                  Hubo un inconveniente al enviar el formulario. Puedes escribirme directamente a{' '}
                  <a
                    href={`mailto:${profile.email}`}
                    className="underline font-bold"
                  >
                    {profile.email}
                  </a>
                  .
                </div>
              )}

              <button
                type="submit"
                disabled={formState === 'submitting'}
                className="btn btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span>
                  {formState === 'submitting' ? 'Enviando mensaje...' : 'Enviar mensaje'}
                </span>
                <SendIcon className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
