import { navLinks, profile, socialLinks } from '../data/portfolioData';
import { ButtonOutline, ButtonPrimary } from './Button';
import { ArrowUpRightIcon, BrandLogo, SendIcon } from './Icons';

const Footer = () => {
  const footerMenu = [...navLinks, { label: 'Contacto', href: '#contact', id: 'contact' }];

  return (
    <footer className="pt-20 lg:pt-28 pb-10 bg-zinc-950 text-zinc-50 rounded-t-[40px] md:rounded-t-[64px] mt-10 overflow-hidden border-t border-zinc-800/80">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-16 lg:mb-20">
          <div className="lg:col-span-7 reveal-up">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-500 mb-4">
              Trabajemos juntos
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl xl:text-[84px] font-black uppercase leading-[0.95] tracking-tighter mb-8">
              ¿Buscas un{' '}
              <span className="text-blue-500 block mt-1">Desarrollador?</span>
            </h2>

            <div className="flex flex-wrap items-center gap-4">
              <ButtonPrimary
                href={profile.whatsappUrl}
                target="_blank"
                label="Escribir por WhatsApp"
                icon={<SendIcon className="w-4 h-4" />}
              />
              <ButtonOutline
                href={`mailto:${profile.email}`}
                label="Enviar correo"
                icon={<ArrowUpRightIcon className="w-4 h-4" />}
                className="!border-zinc-700 !text-zinc-100 hover:!border-blue-500 hover:!text-blue-400"
              />
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-8 lg:pl-10 reveal-up">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Menú
              </p>
              <ul className="flex flex-col gap-3">
                {footerMenu.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-base font-semibold text-zinc-300 hover:text-white hover:pl-1.5 transition-all"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Social
              </p>
              <ul className="flex flex-col gap-3">
                {socialLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-base font-semibold text-zinc-300 hover:text-white hover:pl-1.5 transition-all"
                    >
                      <span>{label}</span>
                      <ArrowUpRightIcon className="w-3.5 h-3.5 text-zinc-500" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-zinc-800/90">
          <a
            href="#home"
            className="flex items-center gap-2.5 text-white hover:opacity-85 transition-opacity"
            aria-label={`Volver arriba — ${profile.name}`}
          >
            <BrandLogo className="w-9 h-9 text-white" />
            <span className="font-black text-xl tracking-widest uppercase">
              {profile.shortName}
            </span>
          </a>

          <p className="text-zinc-500 text-xs sm:text-sm font-semibold uppercase tracking-widest text-center sm:text-right">
            &copy; {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
