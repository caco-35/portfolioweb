import { projects } from '../data/portfolioData';
import { ArrowUpRightIcon, GitHubIcon } from './Icons';

const Work = () => {
  return (
    <section
      id="work"
      className="section bg-white dark:bg-zinc-900/60 border-y border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="container">
        <div className="flex flex-col items-center text-center mb-14 reveal-up">
          <span className="eyebrow mb-3">Portafolio seleccionado</span>
          <h2 className="headline-2 mb-4">Mis Proyectos</h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-xl text-base md:text-lg">
            Una selección de proyectos prácticos enfocados en maquetación responsive, lógica en JavaScript y experiencia de usuario.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map(
            ({ imgSrc, title, description, tags, repoLink, demoLink }, index) => (
              <article
                key={title}
                className="reveal-up card-surface group overflow-hidden flex flex-col hover:border-blue-600 dark:hover:border-blue-500 hover:-translate-y-1 hover:shadow-2xl"
              >
                {/* Vista previa panorámica */}
                <figure className="relative aspect-[16/10] w-full bg-zinc-100 dark:bg-zinc-950 overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800">
                  <img
                    src={imgSrc}
                    alt={`Captura del proyecto ${title}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-zinc-950/75 text-white text-xs font-black tracking-widest backdrop-blur-md">
                    0{index + 1}
                  </span>
                </figure>

                {/* Contenido */}
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-950 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-3">
                    {title}
                  </h3>

                  <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed mb-5">
                    {description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-bold uppercase tracking-wide"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Acciones */}
                  <div className="mt-auto pt-5 border-t border-zinc-200/80 dark:border-zinc-800 flex flex-wrap items-center gap-3">
                    {demoLink && (
                      <a
                        href={demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary h-10 px-5 text-xs flex-1 sm:flex-initial"
                      >
                        <span>Ver demo</span>
                        <ArrowUpRightIcon className="w-4 h-4" />
                      </a>
                    )}

                    <a
                      href={repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn h-10 px-5 text-xs ${
                        demoLink
                          ? 'btn-outline flex-1 sm:flex-initial'
                          : 'btn-secondary w-full sm:w-auto'
                      }`}
                    >
                      <GitHubIcon className="w-4 h-4" />
                      <span>Ver código</span>
                      <ArrowUpRightIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Work;
