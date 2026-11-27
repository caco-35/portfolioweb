import { profile } from '../data/portfolioData';
import { ButtonOutline, ButtonPrimary } from './Button';
import { ArrowDownIcon, DownloadIcon, MapPinIcon } from './Icons';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28 min-h-[92vh] flex flex-col justify-center"
    >
      {/* Brillo ambiental sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[360px] md:w-[780px] md:h-[420px] rounded-full bg-blue-600/10 dark:bg-blue-600/15 blur-3xl"
      />

      <div className="container relative flex flex-col items-center text-center">
        {/* Badge de disponibilidad y ubicación */}
        <div className="hero-reveal inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-4 py-2 mb-8 rounded-full bg-white/90 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 shadow-sm text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300">
          <span className="inline-flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            {profile.availability}
          </span>
          <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700">|</span>
          <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
            <MapPinIcon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-500" />
            {profile.location}
          </span>
        </div>

        <p className="hero-reveal display-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4">
          ¡Hey, soy Carlos!
        </p>

        <h1 className="hero-reveal headline-1 max-w-[14ch] mx-auto">
          {profile.role}
        </h1>

        <p className="hero-reveal mt-7 text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed">
          {profile.tagline}
        </p>

        <div className="hero-reveal flex flex-wrap justify-center items-center gap-4 mt-10">
          <ButtonPrimary
            href={profile.cvUrl}
            target="_blank"
            label="Descargar CV"
            icon={<DownloadIcon className="w-4 h-4" />}
          />
          <ButtonOutline
            href="#work"
            label="Ver proyectos"
            icon={<ArrowDownIcon className="w-4 h-4" />}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
