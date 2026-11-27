import { aboutStats, profile } from '../data/portfolioData';
import { MapPinIcon } from './Icons';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Columna 1: Bio */}
          <div className="reveal-up order-2 lg:order-1 lg:col-span-5 flex flex-col justify-center">
            <span className="eyebrow mb-3">Trayectoria y perfil</span>
            <h2 className="headline-2 mb-6">Sobre Mí</h2>

            <div className="space-y-4 text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                <MapPinIcon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-500" />
                {profile.location}
              </span>
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-600/10 text-blue-700 dark:text-blue-400 text-xs font-semibold">
                Tecnólogo en Informática (UTEC / Udelar)
              </span>
            </div>
          </div>

          {/* Columna 2: Retrato editorial */}
          <div className="reveal-up order-1 lg:order-2 lg:col-span-4 flex justify-center">
            <figure className="w-64 h-80 sm:w-72 sm:h-96 lg:w-[320px] lg:h-[420px] bg-zinc-200 dark:bg-zinc-800 rounded-t-full rounded-b-[40px] overflow-hidden border-4 md:border-8 border-white dark:border-zinc-900 shadow-2xl relative group">
              <img
                src={profile.avatarUrl}
                alt={`Retrato de ${profile.name}`}
                width={320}
                height={420}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
              />
            </figure>
          </div>

          {/* Columna 3: Métricas */}
          <div className="reveal-up order-3 lg:col-span-3 grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-6">
            {aboutStats.map(({ number, label }) => (
              <div
                key={label}
                className="card-surface p-5 lg:p-6 flex flex-col items-center lg:items-end text-center lg:text-right hover:border-blue-600/60 dark:hover:border-blue-500/60"
              >
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-zinc-950 dark:text-zinc-50">
                  {number.replace('+', '')}
                  {number.includes('+') && (
                    <span className="text-blue-600 dark:text-blue-500">+</span>
                  )}
                </span>
                <p className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
