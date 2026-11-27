import CV from '../assets/data/CV - Carlos Couste.pdf';
import Avatar from '../assets/images/avatar-1.jpg';

// Skills icons
import html5 from '../assets/images/html5.svg';
import css3 from '../assets/images/css3.svg';
import JavaScript from '../assets/images/javascript.svg';
import ReactJS from '../assets/images/react.svg';
import TailwindCSS from '../assets/images/tailwindcss.svg';
import Sass from '../assets/images/sass.svg';
import bootstrap from '../assets/images/bootstrap.svg';
import nodeJS from '../assets/images/nodejs.svg';
import Jira from '../assets/images/jira.svg';

// Certificates images
import CertificadoDesarrolloweb from '../assets/images/certificates/certificado-desarrollo-web.jpg';
import CertificadoJSYJQ from '../assets/images/certificates/certificado-js-jquery.jpg';
import CertificadoReactRedux from '../assets/images/certificates/certificado-react-redux.jpg';
import CertificadoJavaScriptFlex from '../assets/images/certificates/certificado-javascript-flex.jpg';

// Projects images
import FisioWeb from '../assets/images/projects/fisioterapia-360.jpg';
import eCommerceJS from '../assets/images/projects/ecommerce-js.jpg';
import SnakeGame from '../assets/images/projects/Snake.png';
import Cronometro from '../assets/images/projects/Cronometro.png';

export const profile = {
  name: 'Carlos Cousté',
  shortName: 'Caco.',
  role: 'Desarrollador Web Full Stack',
  tagline:
    'Diseño interfaces modernas y construyo aplicaciones web sólidas con React, JavaScript y foco en experiencia de usuario.',
  email: 'coustecarlos@gmail.com',
  location: 'Montevideo, Uruguay',
  availability: 'Disponible para nuevos proyectos y oportunidades IT',
  cvUrl: CV,
  avatarUrl: Avatar,
  whatsappUrl: 'https://w.app/Okh4Q9',
  formAction: 'https://getform.io/f/bxoowlja',
  aboutParagraphs: [
    'Soy Tecnólogo en Informática en formación (UTEC / Udelar - UTU), enfocado en el desarrollo web, puesta en marcha y mejora continua de productos digitales.',
    'Actualmente me desempeño como Gerente de Soporte y Consultoría en facturación electrónica, liderando equipos y acompañando a empresas en la optimización de sus procesos. Busco nuevos desafíos IT donde combinar mi perfil técnico en React, JavaScript y UI/UX con mi experiencia real resolviendo problemas de negocio.',
  ],
};

export const navLinks = [
  { label: 'Inicio', href: '#home', id: 'home' },
  { label: 'Sobre Mí', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Certificados', href: '#certificates', id: 'certificates' },
  { label: 'Proyectos', href: '#work', id: 'work' },
];

export const aboutStats = [
  {
    number: '4+',
    label: 'Proyectos publicados',
  },
  {
    number: '3+',
    label: 'Años en Soporte IT',
  },
  {
    number: '4',
    label: 'Certificaciones tech',
  },
];

export const skillGroups = [
  {
    category: 'Frontend & UI',
    items: [
      { imgSrc: ReactJS, label: 'React', desc: 'Interfaces interactivas' },
      { imgSrc: JavaScript, label: 'JavaScript', desc: 'ES6+ y lógica web' },
      { imgSrc: TailwindCSS, label: 'Tailwind CSS', desc: 'Estilos utility-first' },
      { imgSrc: html5, label: 'HTML5', desc: 'Semántica y accesibilidad' },
      { imgSrc: css3, label: 'CSS3', desc: 'Layouts y animaciones' },
      { imgSrc: Sass, label: 'Sass', desc: 'Preprocesador CSS' },
      { imgSrc: bootstrap, label: 'Bootstrap', desc: 'Sistema de componentes' },
    ],
  },
  {
    category: 'Backend & Gestión',
    items: [
      { imgSrc: nodeJS, label: 'Node.js', desc: 'Entorno de servidor' },
      { imgSrc: Jira, label: 'Jira', desc: 'Gestión ágil de proyectos' },
    ],
  },
];

export const certificates = [
  {
    imgSrc: CertificadoReactRedux,
    title: 'ReactJS + Redux',
    issuer: 'Udemy',
    summary: 'Componentes, Hooks, React Router y manejo de estado global con Redux.',
  },
  {
    imgSrc: CertificadoJavaScriptFlex,
    title: 'JavaScript Flex',
    issuer: 'CoderHouse',
    summary: 'Fundamentos avanzados, asincronía, manipulación del DOM y consumo de APIs.',
  },
  {
    imgSrc: CertificadoDesarrolloweb,
    title: 'Desarrollo Web Flex',
    issuer: 'CoderHouse',
    summary: 'Maquetación responsive, Sass, Git, SEO básico y despliegue en producción.',
  },
  {
    imgSrc: CertificadoJSYJQ,
    title: 'JavaScript & jQuery',
    issuer: 'Udemy',
    summary: 'Interactividad en navegador, eventos y manipulación dinámica de interfaces.',
  },
];

export const projects = [
  {
    imgSrc: FisioWeb,
    title: 'Fisioterapia 360',
    description:
      'Sitio web institucional responsive para un centro de fisioterapia, con secciones de servicios, agentes físicos, presentación del equipo y acceso directo por WhatsApp.',
    tags: ['HTML5', 'SASS', 'CSS3', 'JavaScript'],
    repoLink: 'https://github.com/caco-35/proyectofisio',
    demoLink: null,
  },
  {
    imgSrc: eCommerceJS,
    title: 'Tienda Online eCommerce',
    description:
      'Aplicación de tienda online con catálogo dinámico, buscador de productos en tiempo real, selector de cantidades y carrito de compras interactivo en JavaScript.',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    repoLink: 'https://github.com/caco-35/primerentregajs',
    demoLink: null,
  },
  {
    imgSrc: SnakeGame,
    title: 'Juego Snake Clásico',
    description:
      'Recreación del clásico juego Snake en navegador con control por teclado, detección de colisiones, crecimiento dinámico y lógica de puntuación en tiempo real.',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    repoLink: 'https://github.com/caco-35/Snake',
    demoLink: null,
  },
  {
    imgSrc: Cronometro,
    title: 'Cronómetro Web',
    description:
      'Herramienta minimalista de medición de tiempo con controles de inicio, pausa y reinicio implementada con temporizadores de precisión en JavaScript puro.',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    repoLink: 'https://github.com/caco-35/Cronometro',
    demoLink: null,
  },
];

export const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/caco-35',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/carlos-alberto-couste-montesdeoca-2b31bb204',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    href: 'https://x.com/cacocouste',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/cacoc35',
  },
];
