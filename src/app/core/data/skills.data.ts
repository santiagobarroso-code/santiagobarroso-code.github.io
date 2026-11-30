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

export const FULL_SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: { es: 'Lenguajes', en: 'Languages' },
    skills: ['TypeScript', 'JavaScript', 'Python', 'Kotlin', 'Java', 'SQL', 'PHP', 'C', 'Golang', 'Swift'],
  },
  {
    id: 'frameworks',
    label: { es: 'Frameworks', en: 'Frameworks' },
    skills: ['Angular', 'Ionic', 'React', 'React Native', 'Django REST Framework', 'Capacitor'],
  },
  {
    id: 'tools',
    label: { es: 'Herramientas', en: 'Tools' },
    skills: ['Git', 'Docker', 'Kubernetes', 'Firebase', 'MySQL', 'MariaDB', 'Postman', 'Linux'],
  },
  {
    id: 'ai-ml',
    label: { es: 'IA / ML', en: 'AI / ML' },
    skills: ['PyTorch', 'OpenCV', 'Scikit-learn', 'SpeechBrain', 'Pandas'],
  },
  {
    id: 'design',
    label: { es: 'Diseño', en: 'Design' },
    skills: ['Figma', 'UX/UI'],
  },
];