import { Localized } from '../models/localized';

export interface Specialty {
  id: string;
  title: Localized;
  description: Localized;
}

export interface CourseGroup {
  id: string;
  label: Localized;
  courses: Localized<string[]>;
}

export interface Education {
  degree: Localized;
  school: string;
  status: Localized;
  location: Localized;
  courseGroups: CourseGroup[];
}

export interface WorkflowStep {
  id: string;
  title: Localized;
  description: Localized;
}

export interface SpokenLanguage {
  name: Localized;
  level: Localized;
}

export const ABOUT = {
  intro: {
    es: [
      'Soy Ingeniero en Sistemas Computacionales por la UDLAP, enfocado en desarrollo frontend y full stack. Actualmente trabajo como Desarrollador Front End en Fundación Club Alpha de Puebla, donde desarrollo con Angular e Ionic y llevo los cambios de pruebas a producción.',
      'Fuera del trabajo, construí desde cero el frontend de GymTracker, una plataforma para gimnasios disponible en Google Play. En mi servicio social en el Digital Makerspace de la UDLAP lideré el equipo de frontend, y en Corteza.AI trabajé como Machine Learning Engineer.',
    ],
    en: [
      'I am a Computer Systems Engineer from UDLAP, focused on frontend and full stack development. I currently work as a Front End Developer at Fundación Club Alpha de Puebla, where I build with Angular and Ionic and take changes from staging to production.',
      'Outside of work, I built the frontend of GymTracker from scratch, a gym platform available on Google Play. During my social service at the UDLAP Digital Makerspace I led the front-end team, and at Corteza.AI I worked as a Machine Learning Engineer.',
    ],
  } satisfies Localized<string[]>,

  specialties: [
    {
      id: 'frontend',
      title: { es: 'Frontend', en: 'Frontend' },
      description: {
        es: 'Interfaces web y móviles con Angular, Ionic y TypeScript, responsivas y diseñadas en Figma.',
        en: 'Web and mobile interfaces with Angular, Ionic and TypeScript, responsive and designed in Figma.',
      },
    },
    {
      id: 'fullstack',
      title: { es: 'Full Stack', en: 'Full Stack' },
      description: {
        es: 'APIs REST con Django REST Framework conectadas a frontends en Angular, con roles y actualizaciones en tiempo real.',
        en: 'REST APIs with Django REST Framework connected to Angular frontends, with roles and real-time updates.',
      },
    },
    {
      id: 'mobile',
      title: { es: 'Mobile', en: 'Mobile' },
      description: {
        es: 'Apps Android con Kotlin y Firebase, y apps híbridas con Ionic y Capacitor.',
        en: 'Android apps with Kotlin and Firebase, and hybrid apps with Ionic and Capacitor.',
      },
    },
    {
      id: 'ai-ml',
      title: { es: 'IA / ML', en: 'AI / ML' },
      description: {
        es: 'Experiencia con PyTorch y SpeechBrain, y despliegue de workers de IA en Kubernetes con GPU.',
        en: 'Experience with PyTorch and SpeechBrain, and deploying AI workers on Kubernetes with GPUs.',
      },
    },
  ] satisfies Specialty[],


  workflow: [
    {
      id: 'requirements',
      title: { es: 'Entender los requisitos', en: 'Understand the requirements' },
      description: {
        es: 'Reviso qué se necesita implementar antes de escribir código.',
        en: 'I review what needs to be built before writing any code.',
      },
    },
    {
      id: 'research',
      title: { es: 'Investigar y proponer', en: 'Research and propose' },
      description: {
        es: 'Investigo opciones, preparo propuestas y hago maquetas de la solución.',
        en: 'I research options, prepare proposals and make mockups of the solution.',
      },
    },
    {
      id: 'scope',
      title: { es: 'Definir dónde trabajo', en: 'Define my part' },
      description: {
        es: 'Defino en qué parte del sistema voy a trabajar: frontend, backend o full stack.',
        en: 'I define which part of the system I will work on: frontend, backend or full stack.',
      },
    },
    {
      id: 'build',
      title: { es: 'Implementar y probar en el camino', en: 'Build and test as I go' },
      description: {
        es: 'Desarrollo por partes y pruebo cada botón y cada petición al backend, por ejemplo con Postman.',
        en: 'I build step by step and test every button and every backend request, for example with Postman.',
      },
    },
    {
      id: 'break',
      title: { es: 'Intentar romperlo', en: 'Try to break it' },
      description: {
        es: 'Hago pruebas buscando romper lo que construí, encuentro errores y los corrijo.',
        en: 'I test the app trying to break it, find bugs and fix them.',
      },
    },
    {
      id: 'release',
      title: { es: 'Revisar y publicar', en: 'Review and release' },
      description: {
        es: 'Reviso cómo se ve en distintas pantallas y lo publico.',
        en: 'I check how it looks on different screens and release it.',
      },
    },
  ] satisfies WorkflowStep[],

  education: {
    degree: {
      es: 'Ingeniería en Sistemas Computacionales',
      en: 'B.S. in Computer Systems Engineering',
    },
    school: 'Universidad de las Américas Puebla (UDLAP)',
    status: { es: 'Egresado, junio 2026', en: 'Graduated, June 2026' },
    location: { es: 'Puebla, México', en: 'Puebla, Mexico' },
    courseGroups: [
      {
        id: 'software',
        label: { es: 'Programación y software', en: 'Programming and software' },
        courses: {
          es: [
            'Algoritmos y Programación',
            'Programación Orientada a Objetos',
            'Estructuras de Datos',
            'Ingeniería de Software',
            'Diseño y Gestión de Sistemas',
            'Desarrollo de Aplicaciones Móviles',
            'Teoría de la Computación',
          ],
          en: [
            'Algorithms and Programming',
            'Object-Oriented Programming',
            'Data Structures',
            'Software Engineering',
            'Systems Design and Management',
            'Mobile App Development',
            'Theory of Computation',
          ],
        },
      },
      {
        id: 'data-ai',
        label: { es: 'Datos e IA', en: 'Data and AI' },
        courses: {
          es: [
            'Bases de Datos',
            'Bases de Datos Avanzadas',
            'Inteligencia Artificial',
            'Aprendizaje Automático',
            'Visión Artificial',
            'Cómputo en la Nube y Datos Masivos',
          ],
          en: [
            'Databases',
            'Advanced Databases',
            'Artificial Intelligence',
            'Machine Learning',
            'Computer Vision',
            'Cloud Computing and Big Data',
          ],
        },
      },
      {
        id: 'systems',
        label: { es: 'Sistemas e infraestructura', en: 'Systems and infrastructure' },
        courses: {
          es: [
            'Arquitecturas Computacionales',
            'Sistemas Operativos',
            'Redes y Telecomunicaciones',
            'Sistemas Distribuidos',
            'Seguridad Informática',
            'Sistemas Embebidos',
            'Diseño Digital',
            'Circuitos Eléctricos',
          ],
          en: [
            'Computer Architecture',
            'Operating Systems',
            'Networks and Telecommunications',
            'Distributed Systems',
            'Information Security',
            'Embedded Systems',
            'Digital Design',
            'Electric Circuits',
          ],
        },
      },
      {
        id: 'interfaces',
        label: { es: 'Interfaces y gráficos', en: 'Interfaces and graphics' },
        courses: {
          es: ['Interacción Humano-Computadora', 'Graficación y Videojuegos'],
          en: ['Human-Computer Interaction', 'Computer Graphics and Video Games'],
        },
      },
      {
        id: 'math',
        label: { es: 'Matemáticas', en: 'Mathematics' },
        courses: {
          es: [
            'Matemáticas Discretas',
            'Álgebra Lineal',
            'Cálculo I y II',
            'Ecuaciones Diferenciales Ordinarias',
            'Análisis Numérico',
            'Probabilidad y Estadística',
          ],
          en: [
            'Discrete Mathematics',
            'Linear Algebra',
            'Calculus I and II',
            'Ordinary Differential Equations',
            'Numerical Analysis',
            'Probability and Statistics',
          ],
        },
      },
    ],

  } satisfies Education,

  languages: [
    { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
    { name: { es: 'Inglés', en: 'English' }, level: { es: 'C2', en: 'C2' } },
    { name: { es: 'Francés', en: 'French' }, level: { es: 'A1', en: 'A1' } },
    { name: { es: 'Alemán', en: 'German' }, level: { es: 'A1', en: 'A1' } },
  ] satisfies SpokenLanguage[],
};