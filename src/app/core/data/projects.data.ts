import { Project } from '../models/project';

export const PROJECTS: Project[] = [
  // ───────────────────────────── GymTracker ─────────────────────────────
  {
    id: 'gymtracker',
    slug: 'gymtracker',
    title: { es: 'GymTracker', en: 'GymTracker' },
    summary: {
      es: 'Plataforma para gimnasios: panel web en Angular y app Android con Capacitor, con rutinas con IA, pesajes y notificaciones.',
      en: 'Gym platform: Angular web panel and Android app with Capacitor, with AI routines, weigh-ins and notifications.',
    },
    categories: ['frontend', 'mobile'],
    technologies: ['Angular', 'TypeScript', 'Capacitor', 'Firebase Cloud Messaging', 'Vitest', 'Docker', 'Nginx', 'Spring Boot (API)'],
    coverImage: 'projects/gymtracker/cover.webp',
    featured: true,
    type: { es: 'Proyecto independiente en equipo', en: 'Independent team project' },
    context: { es: 'Disponible en Google Play', en: 'Available on Google Play' },
    start: '2026-10',
    end: null,
    role: {
      es: 'Frontend completo: diseño de la interfaz, tokens de diseño y logo, desarrollo en Angular e integración con la API REST (Spring Boot).',
      en: 'Full frontend: interface design, design tokens and logo, Angular development and integration with the REST API (Spring Boot).',
    },
    problem: {
      es: 'Dar a los gimnasios una plataforma donde administradores y coaches gestionan a sus atletas y rutinas, y donde cada atleta sigue su entrenamiento desde el celular.',
      en: 'Give gyms a platform where admins and coaches manage their athletes and routines, and where each athlete follows their training from their phone.',
    },
    solution: {
      es: 'Un solo código en Angular para el panel web (superadmin, admin y coach) y la app Android del atleta con Capacitor, con marca personalizable por gimnasio.',
      en: 'A single Angular codebase for the web panel (superadmin, admin and coach) and the athletes\' Android app with Capacitor, with custom branding per gym.',
    },
    features: {
      es: [
        'Autenticación con JWT: token de acceso en memoria, renovación automática sin peticiones duplicadas y control de sesión por dispositivo.',
        'Integración con la API mediante 13 clientes tipados e interceptores HTTP.',
        'Modo sin conexión: los datos se muestran al instante desde caché y los entrenamientos registrados sin red se sincronizan al volver la conexión.',
        'Interfaces de generación de rutinas con IA, análisis semanal y una gráfica de peso en SVG hecha a mano.',
        'Notificaciones push en web y Android.',
      ],
      en: [
        'JWT authentication: in-memory access token, automatic renewal without duplicate requests and per-device session control.',
        'API integration through 13 typed clients and HTTP interceptors.',
        'Offline mode: data shows instantly from cache, and workouts logged offline sync when the connection returns.',
        'Interfaces for AI routine generation, weekly analysis and a hand-made SVG weight chart.',
        'Push notifications on web and Android.',
      ],
    },
    challenges: {
      es: [
        'Renovar la sesión cuando varias peticiones fallan al mismo tiempo, sin pedir varios tokens nuevos.',
        'Que la app del atleta siga funcionando en el gimnasio aunque no haya señal.',
      ],
      en: [
        'Renewing the session when several requests fail at the same time, without asking for several new tokens.',
        'Keeping the athlete app working at the gym even without signal.',
      ],
    },
    results: {
      es: ['Publicada en Google Play.', '91 archivos de pruebas con Vitest y despliegue con Docker + Nginx.'],
      en: ['Published on Google Play.', '91 Vitest test files and deployment with Docker + Nginx.'],
    },
    gallery: [
      {
        src: 'projects/gymtracker/01.webp',
        caption: {
          es: 'Detalle del atleta: gráfica de peso en SVG hecha a mano, con la meta marcada.',
          en: 'Athlete detail: hand-made SVG weight chart, with the goal marked.',
        },
      },
      {
        src: 'projects/gymtracker/02.webp',
        caption: {
          es: 'Interfaz del análisis semanal generado con IA.',
          en: 'Interface for the AI-generated weekly analysis.',
        },
      },
      {
        src: 'projects/gymtracker/03.webp',
        caption: {
          es: 'Marca del gimnasio: al cambiar el color, toda la interfaz se actualiza y se revisa el contraste del texto.',
          en: 'Gym branding: changing the color updates the whole interface and checks the text contrast.',
        },
      },
      {
        src: 'projects/gymtracker/04.webp',
        caption: {
          es: 'App del atleta en Android: rutina, progreso y peso.',
          en: 'Athlete app on Android: routine, progress and weight.',
        },
      },
    ],
    links: [
      {
        kind: 'code',
        url: 'https://github.com/santiagobarroso-code/gymtracker-frontend',
        label: { es: 'Código del frontend', en: 'Frontend code' },
      },
      {
        kind: 'code',
        url: 'https://github.com/gym-tracker-system/gymtracker-backend',
        label: { es: 'Código del backend (equipo)', en: 'Backend code (team)' },
      },
      // [PENDIENTE] { kind: 'store', url: 'https://play.google.com/store/apps/details?id=...' },
    ],
  },

  // ───────────────────────────── SIALICO ─────────────────────────────
  {
    id: 'sialico',
    slug: 'sialico',
    title: { es: 'SIALICO', en: 'SIALICO' },
    summary: {
      es: 'Plataforma de cumplimiento normativo para el etiquetado de alimentos, cosméticos y suplementos, con revisión de etiquetas por consultores.',
      en: 'Regulatory compliance platform for food, cosmetic and supplement labels, with label reviews by consultants.',
    },
    categories: ['frontend', 'fullstack'],
    technologies: ['Angular', 'TypeScript', 'Figma', 'Django REST Framework', 'JWT', 'MySQL', 'Stripe'],
    coverImage: 'projects/sialico/cover.webp',
    featured: false,
    type: { es: 'Servicio social · Proyecto en equipo', en: 'Social service · Team project' },
    context: { es: 'Digital Makerspace, UDLAP', en: 'Digital Makerspace, UDLAP' },
    start: '2025-09',
    end: '2026-06',
    role: {
      es: 'Líder del equipo de frontend: diseño de las pantallas en Figma, exportación a HTML/CSS e integración en Angular con la API de Django.',
      en: 'Front-end team lead: screen design in Figma, export to HTML/CSS and integration in Angular with the Django API.',
    },
    problem: {
      es: 'Las empresas de alimentos, cosméticos y suplementos necesitan que un consultor revise que las etiquetas de sus productos cumplan la normativa.',
      en: 'Food, cosmetic and supplement companies need a consultant to check that their product labels follow the regulations.',
    },
    solution: {
      es: 'Una plataforma con tres roles: el cliente sube proyectos, productos y etiquetas; el consultor las revisa y las aprueba o pide cambios; y el administrador gestiona usuarios, pagos, tickets y auditoría.',
      en: 'A platform with three roles: the client uploads projects, products and labels; the consultant reviews them and approves or asks for changes; and the admin manages users, payments, tickets and auditing.',
    },
    features: {
      es: [
        'Ciclo de revisión de etiquetas: Borrador → Enviado → En revisión → Aprobado / Cambios requeridos / Rechazado.',
        'Reserva de consultas con pago (Stripe).',
        'Bitácora de auditoría inmutable con panel de búsqueda.',
        'Pantallas dedicadas por rol, con rutas de carga diferida.',
        'Notificaciones, tickets de soporte y planes de suscripción.',
      ],
      en: [
        'Label review cycle: Draft → Submitted → In review → Approved / Changes required / Rejected.',
        'Consultation booking with payment (Stripe).',
        'Immutable audit log with a search panel.',
        'Dedicated screens for each role, with lazy-loaded routes.',
        'Notifications, support tickets and subscription plans.',
      ],
    },
    challenges: {
      es: ['Llevar el diseño de Figma a código: primero a HTML/CSS y después a componentes de Angular conectados a la API.'],
      en: ['Taking the Figma design to code: first to HTML/CSS and then to Angular components connected to the API.'],
    },
    gallery: [
      {
        src: 'projects/sialico/01.webp',
        caption: { es: 'Inicio de sesión.', en: 'Sign in.' },
      },
      {
        src: 'projects/sialico/02.webp',
        caption: { es: 'Detalle de un proyecto con sus productos y filtros por estado y categoría.', en: 'Project detail with its products and filters by status and category.' },
      },
      {
        src: 'projects/sialico/03.webp',
        caption: { es: 'Estado de una etiqueta enviada a revisión.', en: 'Status of a label sent for review.' },
      },
      {
        src: 'projects/sialico/04.webp',
        caption: { es: 'Panel del administrador con la cola de etiquetas por revisar.', en: 'Admin panel with the queue of labels to review.' },
      },
      {
        src: 'projects/sialico/05.webp',
        caption: { es: 'Gestión de usuarios con búsqueda y filtros.', en: 'User management with search and filters.' },
      },
      {
        src: 'projects/sialico/06.webp',
        caption: { es: 'Notificaciones del cliente por categoría.', en: 'Client notifications by category.' },
      },
    ],
    links: [],
    codeOnRequest: true,
  },

  // ───────────────────────────── Detección de obstáculos ─────────────────────────────
  {
    id: 'anomaly-detection',
    slug: 'anomaly-detection',
    title: {
      es: 'Detección de obstáculos para personas con discapacidad visual',
      en: 'Obstacle detection for visually impaired people',
    },
    summary: {
      es: 'Visión artificial con Vision Transformer y k-NN que detecta obstáculos en los andadores del campus: AUROC de 0.994.',
      en: 'Computer vision with a Vision Transformer and k-NN that detects obstacles on campus walkways: AUROC of 0.994.',
    },
    categories: ['ai'],
    technologies: ['Python', 'PyTorch', 'Vision Transformer (Hugging Face)', 'Scikit-learn', 'OpenCV', 'Google Colab'],
    coverImage: 'projects/anomaly-detection/cover.webp',
    featured: false,
    type: { es: 'Proyecto académico individual', en: 'Individual academic project' },
    context: { es: 'Visión Artificial, UDLAP', en: 'Computer Vision course, UDLAP' },
    start: '2025-09',
    end: '2025-11',
    role: {
      es: 'Desarrollo completo: datos, modelo, evaluación y visualización de resultados.',
      en: 'Full development: data, model, evaluation and result visualization.',
    },
    problem: {
      es: 'Los obstáculos imprevistos en los andadores del campus (raíces, escaleras, baches, obras) ponen en riesgo a las personas con discapacidad visual.',
      en: 'Unexpected obstacles on campus walkways (roots, stairs, potholes, construction) put visually impaired people at risk.',
    },
    solution: {
      es: 'Un Vision Transformer preentrenado extrae las características de cada parche de la imagen, y un banco de memoria con k-NN mide qué tan lejos está cada parche de lo "normal". Así el modelo aprende solo con imágenes sin obstáculos.',
      en: 'A pre-trained Vision Transformer extracts features from each image patch, and a memory bank with k-NN measures how far each patch is from "normal". This way the model learns only from images without obstacles.',
    },
    features: {
      es: [
        'Detección de anomalías sin necesidad de imágenes de obstáculos para entrenar (estilo PatchCore).',
        'Umbral elegido en un grupo de validación separado, buscando detectar al menos el 95% de los obstáculos.',
        'Comparación contra un autoencoder convolucional como línea base.',
        'Alertas visuales con un mapa de anomalía sobre la imagen.',
      ],
      en: [
        'Anomaly detection without needing obstacle images for training (PatchCore style).',
        'Threshold chosen on a separate validation group, aiming to detect at least 95% of obstacles.',
        'Comparison against a convolutional autoencoder baseline.',
        'Visual alerts with an anomaly map over the image.',
      ],
    },
    challenges: {
      es: [
        'La primera versión dio un AUROC por debajo del azar. Al diagnosticarlo encontré que el banco de memoria solo tenía exteriores, mientras que las imágenes normales de prueba incluían interiores.',
        'También corregí fotos giradas por la orientación EXIF y eliminé duplicados entre grupos, para que el resultado fuera confiable.',
      ],
      en: [
        'The first version had an AUROC below random. While diagnosing it, I found that the memory bank only had outdoor scenes, while the normal test images included indoor ones.',
        'I also fixed photos rotated by EXIF orientation and removed duplicates between groups, so the result would be reliable.',
      ],
    },
    results: {
      es: [
        'AUROC de 0.994 frente a 0.50 del autoencoder.',
        'Recall del 100% con solo 3 falsas alarmas en 133 imágenes que el modelo nunca vio.',
        'Dataset de 376 imágenes, casi todas tomadas por mí en el campus.',
        'Unos 231 ms por imagen en una GPU T4.',
      ],
      en: [
        'AUROC of 0.994 versus 0.50 for the autoencoder.',
        '100% recall with only 3 false alarms on 133 images the model never saw.',
        'Dataset of 376 images, almost all taken by me on campus.',
        'About 231 ms per image on a T4 GPU.',
      ],
    },
    nextSteps: {
      es: ['Reducir el tiempo de búsqueda con un banco de memoria más pequeño (coreset) o FAISS, para acercarlo a tiempo real.'],
      en: ['Reduce search time with a smaller memory bank (coreset) or FAISS, to get closer to real time.'],
    },
    gallery: [
      {
        src: 'projects/anomaly-detection/01.webp',
        caption: { es: 'Curva ROC en la prueba final: ViT + k-NN contra autoencoder.', en: 'ROC curve on the final test: ViT + k-NN versus autoencoder.' },
      },
      {
        src: 'projects/anomaly-detection/02.webp',
        caption: { es: 'Matriz de confusión con el umbral elegido en validación.', en: 'Confusion matrix with the threshold chosen on validation.' },
      },
      {
        src: 'projects/anomaly-detection/03.webp',
        caption: { es: 'Alerta generada para unas escaleras en el camino.', en: 'Alert generated for stairs on the path.' },
      },
    ],
    links: [],
    codeOnRequest: true,
  },

  // ───────────────────────────── PreventiHome ─────────────────────────────
  {
    id: 'preventihome',
    slug: 'preventihome',
    title: { es: 'PreventiHome', en: 'PreventiHome' },
    summary: {
      es: 'App Android de fisioterapia en casa que conecta pacientes, fisioterapeutas y administradores.',
      en: 'Android home physiotherapy app that connects patients, physiotherapists and admins.',
    },
    categories: ['mobile'],
    technologies: ['Kotlin', 'MVVM', 'Hilt', 'Firebase Auth', 'Cloud Firestore', 'Biometric', 'Navigation Component'],
    coverImage: 'projects/preventihome/cover.webp',
    featured: false,
    type: { es: 'Proyecto académico individual', en: 'Individual academic project' },
    context: { es: 'Desarrollo de Aplicaciones Móviles, UDLAP', en: 'Mobile App Development course, UDLAP' },
    start: '2026-03',
    end: '2026-05',
    role: { es: 'Desarrollo completo de la app.', en: 'Full development of the app.' },
    problem: {
      es: 'Digitalizar el seguimiento de los tratamientos de fisioterapia entre pacientes y fisioterapeutas.',
      en: 'Digitize the follow-up of physiotherapy treatments between patients and physiotherapists.',
    },
    solution: {
      es: 'Una app Android con tres roles: el paciente agenda citas y sigue sus ejercicios, el fisioterapeuta atiende citas y crea consultas, y el administrador gestiona los usuarios.',
      en: 'An Android app with three roles: the patient books appointments and follows their exercises, the physiotherapist handles appointments and creates consultations, and the admin manages users.',
    },
    features: {
      es: [
        'Inicio de sesión con correo, con Google y con huella digital.',
        'Ejercicios con series, repeticiones e imagen, y evaluación del paciente (bien, regular o mal).',
        'Historial de progreso y de consultas.',
        'Arquitectura MVVM con Repositories, inyección de dependencias con Hilt y StateFlow.',
      ],
      en: [
        'Sign in with email, Google and fingerprint.',
        'Exercises with sets, reps and an image, and patient feedback (good, okay or bad).',
        'Progress and consultation history.',
        'MVVM architecture with Repositories, dependency injection with Hilt and StateFlow.',
      ],
    },
    gallery: [
      {
        src: 'projects/preventihome/01.webp',
        caption: {
          es: 'Inicio de sesión (correo, huella y Google), inicio del paciente y ejercicios filtrados por patología.',
          en: 'Sign in (email, fingerprint and Google), patient home and exercises filtered by condition.',
        },
      },
      {
        src: 'projects/preventihome/02.webp',
        caption: {
          es: 'Citas pendientes y panel del fisioterapeuta, y panel del administrador con la gestión de usuarios.',
          en: 'Pending appointments and physiotherapist panel, and admin panel with user management.',
        },
      },
    ],
    links: [{ kind: 'code', url: 'https://github.com/santiagobarroso-code/PreventiHome' }],
  },

  // ───────────────────────────── PetRescue ─────────────────────────────
  {
    id: 'petrescue',
    slug: 'petrescue',
    title: { es: 'PetRescue', en: 'PetRescue' },
    summary: {
      es: 'App Android y sitio web para reportar y encontrar mascotas perdidas en Puebla, con mapa y notificaciones push.',
      en: 'Android app and website to report and find lost pets in Puebla, with a map and push notifications.',
    },
    categories: ['mobile', 'fullstack'],
    technologies: ['Kotlin', 'Google Maps SDK', 'Firebase', 'Cloud Functions (Node.js)', 'HTML/CSS/JavaScript', 'Netlify'],
    coverImage: 'projects/petrescue/cover.webp',
    featured: false,
    type: { es: 'Proyecto académico en equipo de 2', en: 'Academic project, team of 2' },
    context: { es: 'Temas Selectos 2, UDLAP', en: 'Selected Topics 2 course, UDLAP' },
    start: '2026-03',
    end: '2026-05',
    role: {
      es: 'Full stack: los dos integrantes trabajamos en la app, la web y las funciones en la nube.',
      en: 'Full stack: both members worked on the app, the website and the cloud functions.',
    },
    problem: {
      es: 'Ayudar a la comunidad de Puebla a reportar y encontrar mascotas perdidas o abandonadas.',
      en: 'Help the Puebla community report and find lost or abandoned pets.',
    },
    solution: {
      es: 'Una app Android y un sitio web conectados a Firebase, con funciones en la nube que avisan a los usuarios cuando hay un reporte nuevo.',
      en: 'An Android app and a website connected to Firebase, with cloud functions that notify users when there is a new report.',
    },
    features: {
      es: [
        'Mapa de reportes filtrado por tipo: perdido, avistado o encontrado.',
        'Reporte de avistamientos con foto de la cámara, ubicación GPS y dirección automática.',
        'Registro de mascotas propias y opción para marcarlas como perdidas.',
        '3 Cloud Functions que envían notificaciones push automáticas en lotes de 500.',
      ],
      en: [
        'Report map filtered by type: lost, sighted or found.',
        'Sighting reports with a camera photo, GPS location and automatic address.',
        'Register your own pets and mark them as lost.',
        '3 Cloud Functions that send automatic push notifications in batches of 500.',
      ],
    },
    gallery: [
      {
        src: 'projects/petrescue/01.webp',
        caption: {
          es: 'Página de inicio del sitio web. Las cifras y funciones que muestra son texto de ejemplo.',
          en: 'Website home page. The numbers and features it shows are sample text.',
        },
      },
      {
        src: 'projects/petrescue/02.webp',
        caption: {
          es: 'Inicio de sesión y panel "Mis mascotas" del sitio web.',
          en: 'Sign in and "My pets" panel on the website.',
        },
      },
      {
        src: 'projects/petrescue/03.webp',
        caption: {
          es: 'Inicio de sesión de la app Android y registro de una mascota en la versión móvil del sitio.',
          en: 'Android app sign in and pet registration on the mobile version of the website.',
        },
      },
    ],
    links: [
      {
        kind: 'code',
        url: 'https://github.com/santiagobarroso-code/PetRescue-App',
        label: { es: 'Código de la app', en: 'App code' },
      },
      {
        kind: 'code',
        url: 'https://github.com/santiagobarroso-code/PetRescue-Page',
        label: { es: 'Código de la web', en: 'Website code' },
      },
    ],
  },

  // ───────────────────────────── SACU ─────────────────────────────
  {
    id: 'sacu',
    slug: 'sacu',
    title: { es: 'SACU', en: 'SACU' },
    summary: {
      es: 'Sistema de pedidos para la cafetería universitaria: app Android, panel de cocina en tiempo real y estimador de tiempo de espera.',
      en: 'Ordering system for the university cafeteria: Android app, real-time kitchen panel and wait-time estimator.',
    },
    categories: ['mobile', 'frontend'],
    technologies: ['Kotlin', 'Firebase Auth', 'Cloud Firestore', 'Python', 'CustomTkinter'],
    coverImage: 'projects/sacu/cover.webp',
    featured: false,
    type: { es: 'Proyecto académico en equipo', en: 'Academic team project' },
    context: { es: 'Diseño y Gestión de Sistemas, UDLAP', en: 'Systems Design and Management course, UDLAP' },
    start: '2026-01',
    end: '2026-04',
    role: {
      es: 'Frontend de la app Android, integración con Firebase y pruebas: que cada pantalla e imagen se viera bien.',
      en: 'Android app frontend, Firebase integration and testing: making sure every screen and image looked right.',
    },
    problem: {
      es: 'Reducir las filas y los tiempos de espera en la cafetería de la UDLAP.',
      en: 'Reduce lines and waiting times at the UDLAP cafeteria.',
    },
    solution: {
      es: 'Los alumnos piden y pagan desde el celular, y la cocina recibe los pedidos en tiempo real en un panel de escritorio.',
      en: 'Students order and pay from their phone, and the kitchen receives orders in real time on a desktop panel.',
    },
    features: {
      es: [
        'Inicio de sesión con matrícula, solo para matrículas autorizadas.',
        'Menú en tiempo real, carrito y número de turno (fila virtual).',
        'Seguimiento del pedido: Pendiente → En preparación → Listo → Entregado, con notificaciones en la app.',
        'Pagos simulados con tarjetas de prueba (aprobada, sin fondos y rechazada).',
        'Tiempo de espera estimado con un modelo de colas: (pedidos pendientes + 1) / 0.5 por minuto.',
      ],
      en: [
        'Sign in with student ID, only for authorized IDs.',
        'Real-time menu, cart and turn number (virtual line).',
        'Order tracking: Pending → Preparing → Ready → Delivered, with in-app notifications.',
        'Simulated payments with test cards (approved, no funds and declined).',
        'Estimated wait time with a queuing model: (pending orders + 1) / 0.5 per minute.',
      ],
    },
    gallery: [
      {
        src: 'projects/sacu/01.webp',
        caption: {
          es: 'Inicio de sesión, menú con pedidos en fila y tiempo de espera, carrito y resumen del pedido.',
          en: 'Sign in, menu with orders in line and wait time, cart and order summary.',
        },
      },
      {
        src: 'projects/sacu/02.webp',
        caption: {
          es: 'Pago procesado con número de pedido, notificaciones, detalle del pedido y métodos de pago.',
          en: 'Processed payment with order number, notifications, order detail and payment methods.',
        },
      },
    ],
    links: [{ kind: 'code', url: 'https://github.com/santiagobarroso-code/SACU' }],
  },

  // ───────────────────────────── Lumina ─────────────────────────────
  {
    id: 'lumina',
    slug: 'lumina',
    title: { es: 'Lumina', en: 'Lumina' },
    summary: {
      es: 'App Android para pasar lista con código QR y consultar horarios y calificaciones.',
      en: 'Android app to take attendance with QR codes and check schedules and grades.',
    },
    categories: ['mobile', 'frontend'],
    technologies: ['Kotlin', 'Firebase Auth', 'Cloud Firestore', 'ZXing (QR)', 'ViewPager2', 'Material Components'],
    coverImage: 'projects/lumina/cover.webp',
    featured: false,
    type: { es: 'Proyecto académico en equipo de 4', en: 'Academic project, team of 4' },
    context: { es: 'Desarrollo de Aplicaciones Móviles, UDLAP', en: 'Mobile App Development course, UDLAP' },
    start: '2026-01',
    end: '2026-03',
    role: {
      es: 'Frontend: interfaz, paleta de colores y logo, e integración con Firebase Authentication y Cloud Firestore.',
      en: 'Frontend: interface, color palette and logo, and integration with Firebase Authentication and Cloud Firestore.',
    },
    problem: {
      es: 'Digitalizar el pase de lista y centralizar los horarios y las calificaciones.',
      en: 'Digitize attendance and centralize schedules and grades.',
    },
    solution: {
      es: 'Una app con tres roles: el alumno genera su QR del día, el profesor lo escanea para registrar asistencia y el administrador gestiona materias, inscripciones y roles.',
      en: 'An app with three roles: the student creates their QR for the day, the teacher scans it to record attendance and the admin manages subjects, enrollments and roles.',
    },
    features: {
      es: [
        'Asistencia por QR que no permite registrar dos veces al mismo alumno el mismo día.',
        'Horario semanal por pestañas y calificaciones por materia.',
        'Panel de administración: asignar roles, crear materias e inscribir alumnos.',
      ],
      en: [
        'QR attendance that does not allow recording the same student twice on the same day.',
        'Weekly schedule by tabs and grades by subject.',
        'Admin panel: assign roles, create subjects and enroll students.',
      ],
    },
    gallery: [
      {
        src: 'projects/lumina/01.webp',
        caption: {
          es: 'Inicio de sesión, inicio del alumno y su código QR del día.',
          en: 'Sign in, student home and their QR code for the day.',
        },
      },
      {
        src: 'projects/lumina/02.webp',
        caption: {
          es: 'Horario semanal, calificaciones del alumno y el profesor tomando lista con QR.',
          en: 'Weekly schedule, student grades and the teacher taking attendance with QR.',
        },
      },
      {
        src: 'projects/lumina/03.webp',
        caption: {
          es: 'Calificar alumnos (profesor), y asignar rol e inscribir en una materia (administrador).',
          en: 'Grading students (teacher), and assigning roles and enrolling in a subject (admin).',
        },
      },
    ],
    links: [{ kind: 'code', url: 'https://github.com/santiagobarroso-code/appLumina' }],
  },

  // ───────────────────────────── Inventario del laboratorio ─────────────────────────────
  {
    id: 'inventario',
    slug: 'inventario',
    title: { es: 'Sistema de Gestión de Inventario', en: 'Lab Inventory Management System' },
    summary: {
      es: 'Sistema web de préstamo de equipos para el laboratorio, con tres roles y actualizaciones en tiempo real.',
      en: 'Web system for lab equipment loans, with three roles and real-time updates.',
    },
    categories: ['frontend', 'fullstack'],
    technologies: ['Angular', 'TypeScript', 'Django REST Framework', 'MySQL', 'Server-Sent Events', 'Pandas'],
    coverImage: 'projects/inventario/cover.webp',
    featured: false,
    type: { es: 'Servicio social · Proyecto en equipo', en: 'Social service · Team project' },
    context: { es: 'Digital Makerspace, UDLAP', en: 'Digital Makerspace, UDLAP' },
    start: '2025-09',
    end: '2026-03',
    role: {
      es: 'Frontend: desarrollo de las pantallas, conexión con el backend y validación de las peticiones.',
      en: 'Frontend: building the screens, connecting them to the backend and checking the requests.',
    },
    problem: {
      es: 'Organizar el préstamo de los equipos del laboratorio: solicitudes, devoluciones e inventario.',
      en: 'Organize the loan of lab equipment: requests, returns and inventory.',
    },
    solution: {
      es: 'Una aplicación web con tres roles (administrador, encargado y usuario), cada uno con sus propias pantallas.',
      en: 'A web app with three roles (admin, supervisor and user), each with its own screens.',
    },
    features: {
      es: [
        'Actualizaciones en tiempo real con Server-Sent Events, sin recargar la página.',
        'Importación masiva de equipos y usuarios desde Excel con pandas.',
        'Analíticos, calendario de eventos y mapa de actividad estilo GitHub.',
        'Préstamo rápido y devolución de equipos desde el panel del usuario.',
      ],
      en: [
        'Real-time updates with Server-Sent Events, without reloading the page.',
        'Bulk import of equipment and users from Excel with pandas.',
        'Analytics, event calendar and a GitHub-style activity map.',
        'Quick loan and equipment return from the user panel.',
      ],
    },
    gallery: [
      { src: 'projects/inventario/01.webp', caption: { es: 'Inicio de sesión.', en: 'Sign in.' } },
      { src: 'projects/inventario/02.webp', caption: { es: 'Solicitudes de préstamo (administrador).', en: 'Loan requests (admin).' } },
      { src: 'projects/inventario/03.webp', caption: { es: 'Inventario de equipos (administrador).', en: 'Equipment inventory (admin).' } },
      { src: 'projects/inventario/04.webp', caption: { es: 'Movimientos en tiempo real (administrador).', en: 'Real-time activity (admin).' } },
      { src: 'projects/inventario/05.webp', caption: { es: 'Analíticos (administrador).', en: 'Analytics (admin).' } },
      { src: 'projects/inventario/06.webp', caption: { es: 'Calendario de eventos (administrador).', en: 'Event calendar (admin).' } },
      { src: 'projects/inventario/07.webp', caption: { es: 'Inicio del usuario.', en: 'User home.' } },
      { src: 'projects/inventario/08.webp', caption: { es: 'Solicitudes del usuario.', en: 'User requests.' } },
      { src: 'projects/inventario/09.webp', caption: { es: 'Mis dispositivos (usuario).', en: 'My devices (user).' } },
    ],
    links: [{ kind: 'code', url: 'https://github.com/santiagobarroso-code/InventarioLab' }],
  },
];
