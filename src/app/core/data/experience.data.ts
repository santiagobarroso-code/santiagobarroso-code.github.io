import { Experience } from '../models/experience';

/** Experiencia, de la más reciente a la más antigua. */
export const EXPERIENCE: Experience[] = [
  {
    id: 'club-alpha',
    company: 'Fundación Club Alpha de Puebla',
    companyShort: 'Club Alpha',
    role: { es: 'Desarrollador Front End', en: 'Front End Developer' },
    roleShort: { es: 'Front End Developer', en: 'Front End Developer' },
    startYear: 2026,
    endYear: null,
  },
  {
    id: 'digital-makerspace',
    company: 'Digital Makerspace, Universidad de las Américas Puebla',
    companyShort: 'Digital Makerspace UDLAP',
    role: {
      es: 'Desarrollador Full Stack y Líder del Equipo de Frontend',
      en: 'Full Stack Developer & Front End Team Lead',
    },
    roleShort: { es: 'Full Stack', en: 'Full Stack' },
    startYear: 2025,
    endYear: 2026,
  },
  {
    id: 'corteza',
    company: 'Corteza.AI',
    companyShort: 'Corteza.AI',
    role: { es: 'Machine Learning Engineer', en: 'Machine Learning Engineer' },
    roleShort: { es: 'ML Engineer', en: 'ML Engineer' },
    startYear: 2025,
    endYear: 2025,
  },
];