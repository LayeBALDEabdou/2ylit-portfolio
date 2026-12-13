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
      "Application web full-stack dédiée à la gestion agricole : suivi des stocks, pilotage de la production et analyse des performances financières sur un tableau de bord clair.",
    techs: ['Django', 'Alpine.js', 'Python', 'Oracle'],
    features: [
      'Suivi en temps réel des stocks et de la production agricole',
      'Tableaux de bord analytiques et rapports de performances financières',
      'Backend Django connecté à une base de données Oracle',
      'Interface fluide et réactive grâce à Alpine.js',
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
      "Outil système Linux permettant de détecter automatiquement les dépendances réelles d'un projet par observation directe du noyau Linux.",
    techs: ['C', 'Go', 'Linux', 'eBPF'],
    features: [
      'Observation directe des appels système au niveau du kernel via eBPF',
      'Détection automatique des dépendances réellement utilisées',
      'Sondes bas niveau écrites en C avec orchestration et CLI en Go',
      'Aucune modification requise sur le projet observé',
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
      "Plateforme d'examen anti-triche conçue pour les épreuves de programmation, combinant une application desktop en mode kiosk sécurisé et un backend web de gestion.",
    techs: ['Electron', 'Laravel', 'JavaScript', 'Node.js'],
    features: [
      'Mode kiosk sécurisé limitant les tentatives de triche durant les épreuves',
      'Application desktop développée avec Electron',
      'Gestion des sessions, sujets et soumissions via Laravel',
      'Adapté aux évaluations pratiques de programmation',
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
      "Outil en ligne de commande développé en C pour surveiller l'utilisation de la mémoire RAM sous Linux en temps réel et repérer rapidement les processus gourmands.",
    techs: ['C', 'Linux', 'System Programming'],
    features: [
      'Lecture directe des métriques mémoire Linux depuis /proc',
      'Identification instantanée des processus les plus gourmands en RAM',
      'Écrit entièrement en C avec une empreinte système minimale',
      'Affichage terminal léger et mis à jour en temps réel',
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
      "Mon site portfolio personnel construit avec React et Vite, dans une direction visuelle néo-brutaliste sur mesure avec formulaire de contact fonctionnel.",
    techs: ['React', 'Vite', 'Tailwind CSS', 'EmailJS'],
    features: [
      'Design néo-brutaliste sur mesure avec fond texture papier plié',
      'Navigation multi-pages fluide avec React Router',
      'Formulaire de contact fonctionnel relié à EmailJS',
      'Mise en page responsive adaptée desktop et mobile',
    ],
    github: 'https://github.com/LayeBALDEabdou/2ylit-portfolio',
    live: 'https://2ylit-portfolio.vercel.app',
  },
];

export default projects;
