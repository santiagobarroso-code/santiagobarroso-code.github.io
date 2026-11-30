import { Project } from '../models/project';

export const PROJECTS: Project[] = [
  {
    id: 'gymtracker',
    slug: 'gymtracker',
    title: { es: 'GymTracker', en: 'GymTracker' },
    summary: {
      es: 'Panel web en Angular y app Android con Capacitor para gimnasios. Rutinas con IA, pesajes y notificaciones.',
      en: 'Angular web panel and Android app with Capacitor for gyms. AI-generated routines, weigh-ins and notifications.',
    },
    categories: ['fullstack', 'mobile'],
    technologies: ['Angular', 'Capacitor', 'Spring Boot', 'Gemini'],
    coverImage: '', // [PENDIENTE: captura de GymTracker]
    featured: true,
  },
];