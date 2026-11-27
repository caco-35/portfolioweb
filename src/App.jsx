import { useEffect, useRef, useState } from 'react';
import { ReactLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skill from './components/Skill';
import Certificates from './components/Certificates';
import Work from './components/Work';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const App = () => {
  const lenisRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (event) => setReducedMotion(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const update = (time) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, [reducedMotion]);

  useGSAP(
    () => {
      if (reducedMotion) {
        gsap.set('.reveal-up, .hero-reveal', { opacity: 1, y: 0, clearProps: 'transform' });
        return;
      }

      // Animación de entrada inmediata para el Hero (above the fold)
      gsap.fromTo(
        '.hero-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      // Animación suave al entrar en viewport (once: true para evitar elementos invisibles)
      const elements = gsap.utils.toArray('.reveal-up');
      elements.forEach((element) => {
        gsap.to(element, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: element,
            start: 'top 90%',
            once: true,
          },
        });
      });
    },
    { dependencies: [reducedMotion] }
  );

  const content = (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-blue-600 focus:text-white focus:font-semibold"
      >
        Saltar al contenido principal
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Skill />
        <Certificates />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  );

  if (reducedMotion) {
    return content;
  }

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: false, lerp: 0.1, smoothWheel: true }}
    >
      {content}
    </ReactLenis>
  );
};

export default App;
