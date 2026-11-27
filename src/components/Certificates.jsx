import { useEffect, useState } from 'react';
import { certificates } from '../data/portfolioData';
import CertificatesCard from './CertificatesCard';
import { ArrowUpRightIcon, CloseIcon } from './Icons';

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedCert(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  return (
    <section id="certificates" className="section">
      <div className="container">
        <div className="flex flex-col items-center text-center mb-14 reveal-up">
          <span className="eyebrow mb-3">Formación continua</span>
          <h2 className="headline-2 mb-4">Certificaciones</h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-xl text-base md:text-lg">
            Cursos y acreditaciones que respaldan mi base en desarrollo frontend y JavaScript moderno.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal-up">
          {certificates.map((cert) => (
            <CertificatesCard
              key={cert.title}
              imgSrc={cert.imgSrc}
              title={cert.title}
              issuer={cert.issuer}
              summary={cert.summary}
              onSelect={() => setSelectedCert(cert)}
            />
          ))}
        </div>
      </div>

      {/* Modal Lightbox */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/80 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-zinc-200 dark:border-zinc-800">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {selectedCert.issuer}
                </p>
                <h3
                  id="cert-modal-title"
                  className="text-lg sm:text-xl font-extrabold text-zinc-950 dark:text-zinc-50"
                >
                  {selectedCert.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={selectedCert.imgSrc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wide bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <span>Abrir imagen</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="icon-btn"
                  aria-label="Cerrar vista previa del certificado"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center max-h-[78vh] overflow-auto">
              <img
                src={selectedCert.imgSrc}
                alt={`Certificado ${selectedCert.title} — ${selectedCert.issuer}`}
                className="max-h-[70vh] w-auto rounded-xl shadow-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
