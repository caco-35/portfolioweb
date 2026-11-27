import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolioData';
import { BrandLogo, CloseIcon, MenuIcon } from './Icons';
import Navbar from './Navbar';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const [navOpen, setNavOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!navOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setNavOpen(false);
    };

    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setNavOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [navOpen]);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 w-full h-20 flex items-center z-40 bg-[#F4F4F5]/80 dark:bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-200/80 dark:border-zinc-800/80 transition-colors duration-300"
    >
      <div className="container relative flex items-center justify-between gap-4 w-full">
        {/* Marca */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-zinc-950 dark:text-zinc-50 hover:opacity-85 transition-opacity shrink-0"
          aria-label={`Ir al inicio — ${profile.name}`}
          onClick={() => setNavOpen(false)}
        >
          <BrandLogo className="w-9 h-9" />
          <span className="font-black text-lg tracking-wider uppercase">
            {profile.shortName}
          </span>
        </a>

        {/* Navegación única (desktop pill + mobile dropdown) */}
        <Navbar navOpen={navOpen} onClose={() => setNavOpen(false)} />

        {/* Acciones */}
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <a
            href="#contact"
            className="btn btn-secondary hidden md:inline-flex h-10 px-5 text-xs"
          >
            Contáctame
          </a>
          <button
            type="button"
            className="icon-btn md:hidden"
            onClick={() => setNavOpen((prev) => !prev)}
            aria-label={navOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={navOpen}
          >
            {navOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
