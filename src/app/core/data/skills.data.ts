import { SkillGroup } from '../models/skill';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    label: { es: 'Frontend', en: 'Frontend' },
    skills: ['Angular', 'TypeScript', 'Ionic', 'Capacitor'],
  },
  {
    id: 'backend',
    label: { es: 'Backend', en: 'Backend' },
    skills: ['Django REST Framework', 'APIs REST', 'Python'],
  },
  {
    id: 'data',
    label: { es: 'Datos', en: 'Data' },
    skills: ['MySQL', 'MariaDB', 'Firestore'],
  },
  {
    id: 'devops',
    label: { es: 'DevOps', en: 'DevOps' },
    skills: ['Git', 'Docker', 'Kubernetes'],
  },
];