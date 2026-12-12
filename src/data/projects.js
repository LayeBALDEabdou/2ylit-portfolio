import portfolio from '../assets/projet-portfolio.webp';
import ram_monitor from '../assets/projet-ram-monitor.webp';
import easyTol from '../assets/projet-easytol.webp';
import knyxis from '../assets/projet-knyxis.webp';
import enclos from '../assets/projet-enclos.webp';

// Catégories de filtres sur la page /projets
export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'TOUS' },
  { id: 'web', label: 'WEB APP' },
  { id: 'systeme', label: 'SYSTÈME & LINUX' },
  { id: 'desktop', label: 'DESKTOP' },
];

// slug : utilisé dans l'adresse de la page (/projets/<slug>)
const projects = [
  {
    slug: 'easytol',
    title: 'easyTol',
    category: 'web',
    badge: 'DJANGO • ALPINE.JS',
    desc: 'Gestion agricole & analytique',
    img: easyTol,
    details:
      "Application web full-stack de gestion agricole développée avec Django, Alpine.js et Oracle : suivi des stocks, gestion de la production et analyse des performances financières en temps réel.",
    techs: ['Django', 'Alpine.js', 'Python', 'Oracle'],
    highlights: [
      { value: 'FULLSTACK', label: 'Django + Alpine.js' },
      { value: 'ORACLE', label: 'Base de données' },
      { value: 'TEMPS RÉEL', label: 'Suivi stocks & prod.' },
      { value: 'ANALYTIQUE', label: 'Rapports financiers' },
    ],
    github: 'https://github.com/LayeBALDEabdou/',
    live: '',
  },
  {
    slug: 'enclos',
    title: 'enclos',
    category: 'systeme',
    badge: 'C • GO • EBPF',
    desc: 'Observation kernel Linux',
    img: enclos,
    details:
      "Outil système Linux de détection automatique des dépendances de projets par observation directe du kernel avec eBPF, C et Go.",
    techs: ['C', 'Go', 'Linux', 'eBPF'],
    highlights: [
      { value: 'KERNEL', label: 'Observation eBPF' },
      { value: 'C / GO', label: 'Bas niveau & CLI' },
      { value: 'LINUX', label: 'Système natif' },
      { value: 'AUTO', label: 'Détection dépendances' },
    ],
    github: 'https://github.com/LayeBALDEabdou/',
    live: '',
  },
  {
    slug: 'knyxis',
    title: 'knyxis',
    category: 'desktop',
    badge: 'ELECTRON • LARAVEL',
    desc: 'Examens kiosk sécurisés',
    img: knyxis,
    details:
      "Plateforme d'examen anti-triche avec environnement kiosk sécurisé pour les épreuves de programmation, construite avec Electron et Laravel.",
    techs: ['Electron', 'Laravel', 'JavaScript', 'Node.js'],
    highlights: [
      { value: 'KIOSK', label: 'Mode sécurisé' },
      { value: 'DESKTOP', label: 'App Electron native' },
      { value: 'LARAVEL', label: 'Backend & gestion' },
      { value: 'ANTI-TRICHE', label: 'Épreuves de code' },
    ],
    github: 'https://github.com/LayeBALDEabdou/',
    live: '',
  },
  {
    slug: 'ram-monitor',
    title: 'Ram_monitor',
    category: 'systeme',
    badge: 'C • LINUX',
    desc: 'Monitoring mémoire CLI',
    img: ram_monitor,
    details:
      "Outil CLI développé en C pour surveiller la mémoire RAM en temps réel sous Linux et identifier rapidement les processus les plus gourmands.",
    techs: ['C', 'Linux', 'System Programming'],
    highlights: [
      { value: 'CLI', label: 'Interface terminal' },
      { value: '100% C', label: 'Empreinte minimale' },
      { value: 'LINUX', label: 'Lecture /proc' },
      { value: 'TEMPS RÉEL', label: 'Suivi processus' },
    ],
    github: 'https://github.com/LayeBALDEabdou/',
    live: '',
  },
  {
    slug: 'portfolio',
    title: 'Portfolio',
    category: 'web',
    badge: 'REACT • VITE',
    desc: 'Site personnel 2YLIT',
    img: portfolio,
    logo: '/favicon.svg',
    details:
      "Mon site portfolio personnel construit avec React, Vite et Tailwind CSS. Direction néo-brutaliste, navigation fluide et formulaire de contact connecté à EmailJS.",
    techs: ['React', 'Vite', 'Tailwind CSS', 'EmailJS'],
    highlights: [
      { value: 'REACT 19', label: 'SPA moderne' },
      { value: 'VITE', label: 'Build ultra-rapide' },
      { value: 'EMAILJS', label: 'Contact fonctionnel' },
      { value: '100%', label: 'Design responsive' },
    ],
    github: 'https://github.com/LayeBALDEabdou/2ylit-portfolio',
    live: 'https://2ylit-portfolio.vercel.app',
  },
];

export default projects;
