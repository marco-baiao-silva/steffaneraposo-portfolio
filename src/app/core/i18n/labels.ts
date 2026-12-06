import { Language } from './language';

const pt = {
  nav: {
    about: 'Sobre',
    skills: 'Competências',
    projects: 'Projetos',
    experience: 'Experiência',
    education: 'Formação',
    contact: 'Contacto',
  },
  sectionIds: {
    about: 'sobre',
    skills: 'competencias',
    projects: 'projetos',
    experience: 'experiencia',
    education: 'formacao',
    contact: 'contacto',
  },
  actions: {
    downloadCv: 'Descarregar CV',
    linkedin: 'LinkedIn',
    skipToContent: 'Saltar para o conteúdo',
  },
  languageSwitcher: {
    label: 'Idioma',
    pt: 'Português',
    en: 'English',
  },
  meta: {
    title: '[Nome Apelido] — Engenheira de Transportes',
    description:
      'Portfólio de [Nome Apelido], engenheira de transportes em Portugal: projetos, competências e experiência.',
  },
};

export type Labels = typeof pt;

const en: Labels = {
  nav: {
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    education: 'Education',
    contact: 'Contact',
  },
  sectionIds: {
    about: 'about',
    skills: 'skills',
    projects: 'projects',
    experience: 'experience',
    education: 'education',
    contact: 'contact',
  },
  actions: {
    downloadCv: 'Download CV',
    linkedin: 'LinkedIn',
    skipToContent: 'Skip to content',
  },
  languageSwitcher: {
    label: 'Language',
    pt: 'Português',
    en: 'English',
  },
  meta: {
    title: '[Name Surname] — Transport Engineer',
    description:
      'Portfolio of [Name Surname], transport engineer in Portugal: projects, skills and experience.',
  },
};

export const LABELS: Record<Language, Labels> = { pt, en };
