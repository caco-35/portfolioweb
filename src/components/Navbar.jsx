import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { navLinks } from '../data/portfolioData';

const Navbar = ({ navOpen, onClose }) => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = [...navLinks.map((item) => item.id), 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id) => {
    setActiveSection(id);
    onClose();
  };

  return (
    <nav
      aria-label="Navegación principal"
      className={`absolute top-full left-4 right-4 mt-3 p-3 rounded-3xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 shadow-2xl transition-all duration-200 origin-top md:static md:mt-0 md:p-1 md:rounded-full md:bg-zinc-200/50 md:dark:bg-zinc-900/80 md:border md:border-zinc-200/80 md:dark:border-zinc-800 md:shadow-none md:opacity-100 md:visible md:scale-100 md:pointer-events-auto ${
        navOpen
          ? 'opacity-100 visible scale-100 pointer-events-auto'
          : 'opacity-0 invisible scale-95 pointer-events-none'
      }`}
    >
      <ul className="flex flex-col gap-1 md:flex-row md:items-center">
        {navLinks.map(({ label, href, id }) => {
          const isActive = activeSection === id;
          return (
            <li key={id}>
              <a
                href={href}
                onClick={() => handleLinkClick(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`nav-link w-full md:w-auto ${isActive ? 'active' : ''}`}
              >
                {label}
              </a>
            </li>
          );
        })}
        <li className="md:hidden pt-2 mt-1 border-t border-zinc-200 dark:border-zinc-800">
          <a
            href="#contact"
            onClick={() => handleLinkClick('contact')}
            className="btn btn-primary w-full h-11 text-xs"
          >
            Contáctame
          </a>
        </li>
      </ul>
    </nav>
  );
};

Navbar.propTypes = {
  navOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default Navbar;
