import { skillGroups } from '../data/portfolioData';

const Skill = () => {
  return (
    <section
      id="skills"
      className="section bg-white dark:bg-zinc-900/60 border-y border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="container">
        <div className="flex flex-col items-center text-center mb-14 reveal-up">
          <span className="eyebrow mb-3">Stack técnico</span>
          <h2 className="headline-2 mb-4">Tecnologías y Herramientas</h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-xl text-base md:text-lg">
            Las tecnologías con las que diseño, construyo y gestiono soluciones digitales modernas.
          </p>
        </div>

        <div className="space-y-10 max-w-5xl mx-auto">
          {skillGroups.map(({ category, items }) => (
            <div key={category} className="reveal-up">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-4 text-center md:text-left">
                {category}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map(({ imgSrc, label, desc }) => (
                  <div
                    key={label}
                    className="group flex items-center gap-4 p-4 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F4F4F5]/70 dark:bg-zinc-950/70 hover:border-blue-600 dark:hover:border-blue-500 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
                  >
                    <figure className="w-12 h-12 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800 flex items-center justify-center p-2.5 shrink-0 group-hover:scale-105 transition-transform">
                      <img
                        src={imgSrc}
                        alt={label}
                        width={28}
                        height={28}
                        loading="lazy"
                        className="w-7 h-7 object-contain"
                      />
                    </figure>
                    <div className="min-w-0">
                      <p className="font-bold text-base text-zinc-950 dark:text-zinc-50 truncate">
                        {label}
                      </p>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 truncate">
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skill;
