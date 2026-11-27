import PropTypes from 'prop-types';
import { EyeIcon } from './Icons';

const CertificatesCard = ({ imgSrc, title, issuer, summary, onSelect }) => {
  return (
    <article className="card-surface group overflow-hidden flex flex-col hover:border-blue-600 dark:hover:border-blue-500 hover:-translate-y-1 hover:shadow-xl">
      <button
        type="button"
        onClick={onSelect}
        className="text-left flex flex-col flex-1 w-full focus-visible:ring-inset"
        aria-label={`Ampliar certificado ${title} de ${issuer}`}
      >
        <figure className="relative aspect-[16/10] w-full bg-zinc-100 dark:bg-zinc-950 overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800">
          <img
            src={imgSrc}
            alt={`Certificado ${title} — ${issuer}`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-zinc-950/0 group-hover:bg-zinc-950/35 transition-colors duration-300 flex items-center justify-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 text-zinc-950 text-xs font-bold uppercase tracking-wider shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <EyeIcon className="w-4 h-4 text-blue-600" />
              Ver certificado
            </span>
          </div>
        </figure>

        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-600/10 text-blue-700 dark:text-blue-400">
              {issuer}
            </span>
          </div>

          <h3 className="title-1 text-zinc-950 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
            {title}
          </h3>

          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {summary}
          </p>
        </div>
      </button>
    </article>
  );
};

CertificatesCard.propTypes = {
  imgSrc: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  issuer: PropTypes.string.isRequired,
  summary: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default CertificatesCard;
