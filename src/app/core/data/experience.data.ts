import { Experience } from '../models/experience';

export const EXPERIENCE: Experience[] = [
  {
    id: 'club-alpha',
    company: 'Fundación Club Alpha de Puebla',
    companyShort: 'Club Alpha',
    role: { es: 'Desarrollador Front End', en: 'Front End Developer' },
    roleShort: { es: 'Front End Developer', en: 'Front End Developer' },
    start: '2026-08',
    end: null,
    location: { es: 'Puebla, México', en: 'Puebla, Mexico' },
    responsibilities: {
      es: [
        'Desarrollo funcionalidades front-end con Angular e Ionic para web y apps híbridas: investigo y evalúo componentes, diseño interfaces responsivas (teléfono, tableta y escritorio) y las conecto con el backend, probando cada vista y cada petición a los endpoints.',
        'Desarrollé el frontend de un sistema de gestión de contratos y nóminas para profesores, integrado con Firmenti para la firma electrónica: estadísticas, revisión de los documentos que sube cada profesor, generación de su enlace de firma y consulta del documento firmado.',
        'Diseñé la mayoría de las pantallas del panel de notificaciones (sincronización de pagos, creación de campañas multicanal, entre otras) y del sistema de invitaciones a eventos con confirmación por QR, y las migré a un estilo de glassmorfismo y liquid glass.',
        'Trabajo en entornos de pruebas y producción: escribo pruebas unitarias de componentes y E2E, despliego cambios a producción vía SSH (Bitvise) y corrijo errores de compatibilidad.',
        'Brindo soporte técnico resolviendo tickets de distintos sistemas del club (registros de pulseras, tótems de pago, entre otros), usando Odoo, TablePlus y RealVNC Viewer.',
      ],
      en: [
        'Develop front-end features with Angular and Ionic for web and hybrid apps: research and evaluate components, design responsive interfaces (phone, tablet and desktop) and connect them to the backend, testing each view and each request to the endpoints.',
        'Built the frontend of a contract and payroll management system for teachers, integrated with Firmenti for e-signatures: statistics, review of the documents each teacher uploads, creation of their signing link and viewing the signed document.',
        'Designed most of the screens of the notifications panel (payment sync, multichannel campaign creation, among others) and of the event invitation system with QR check-in, and moved them to a glassmorphism and liquid glass style.',
        'Work in staging and production environments: write component unit tests and E2E tests, deploy changes to production via SSH (Bitvise) and fix compatibility issues.',
        "Provide technical support by resolving tickets for the club's systems (wristband logs, payment kiosks, among others), using Odoo, TablePlus and RealVNC Viewer.",
      ],
    },
    technologies: ['Angular', 'Ionic', 'TypeScript', 'Firmenti', 'Odoo', 'TablePlus', 'Bitvise SSH', 'RealVNC Viewer'],
    gallery: [
      {
        src: 'experience/club-alpha/01.webp',
        caption: {
          es: 'Panel de campañas y notificaciones: pagos, campañas multicanal, plantillas de WhatsApp, promociones y geocercas.',
          en: 'Campaign and notification panel: payments, multichannel campaigns, WhatsApp templates, promotions and geofences.',
        },
      },
      {
        src: 'experience/club-alpha/02.webp',
        caption: {
          es: 'El mismo panel en modo oscuro, con el menú lateral contraído.',
          en: 'The same panel in dark mode, with the side menu collapsed.',
        },
      },
      {
        src: 'experience/club-alpha/03.webp',
        caption: {
          es: 'Historial de campañas multicanal con filtro por estado.',
          en: 'Multichannel campaign history with a status filter.',
        },
      },
      {
        src: 'experience/club-alpha/04.webp',
        caption: {
          es: 'Confirmación de asistencia a un evento escaneando un código QR desde el celular.',
          en: 'Event attendance check-in by scanning a QR code from a phone.',
        },
      },
      {
        src: 'experience/club-alpha/10.webp',
        caption: {
          es: 'Reportes de invitaciones a un evento, con descarga por clasificación.',
          en: 'Event invitation reports, with downloads by category.',
        },
      },
      {
        src: 'experience/club-alpha/11.webp',
        caption: {
          es: 'Lista de invitados con búsqueda y check-in manual.',
          en: 'Guest list with search and manual check-in.',
        },
      },
      {
        src: 'experience/club-alpha/05.webp',
        caption: {
          es: 'Panel de expedientes de profesores: firmas por estado y documentos por tipo.',
          en: 'Teacher records panel: signatures by status and documents by type.',
        },
      },
      {
        src: 'experience/club-alpha/06.webp',
        caption: {
          es: 'Registro de docentes en dos pasos: datos personales y documentos.',
          en: 'Two-step teacher registration: personal data and documents.',
        },
      },
      {
        src: 'experience/club-alpha/07.webp',
        caption: {
          es: 'Documentos del docente: CV, contrato y nómina con su estado.',
          en: 'Teacher documents: CV, contract and payroll with their status.',
        },
      },
      {
        src: 'experience/club-alpha/08.webp',
        caption: {
          es: 'Plantillas de documentos obligatorios para cada profesor nuevo.',
          en: 'Templates of required documents for each new teacher.',
        },
      },
      {
        src: 'experience/club-alpha/09.webp',
        caption: {
          es: 'Contrato y nómina con flujo de datos, vista previa y firma, y nuevas versiones.',
          en: 'Contract and payroll with a data, preview and sign flow, and new versions.',
        },
      },
    ],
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
    start: '2025-09',
    end: '2026-06',
    location: { es: 'Puebla, México', en: 'Puebla, Mexico' },
    context: { es: 'Servicio social', en: 'Social service' },
    responsibilities: {
      es: [
        'Lideré el equipo de frontend dentro de un equipo de desarrollo, trabajando como desarrollador full stack.',
        'SIALICO: codesarrollé una plataforma de etiquetado regulatorio con Django REST Framework y Angular, con diseño UX/UI en Figma, flujo de revisión de etiquetas, pagos, log de auditoría y roles.',
        'Inventario del laboratorio: codesarrollé una API REST con Django REST Framework y un frontend en Angular diseñado en Figma (UX/UI), con importación desde Excel y actualizaciones en tiempo real con SSE.',
      ],
      en: [
        'Led the front-end team within a development team, working as a full stack developer.',
        'SIALICO: co-developed a regulatory labeling platform with Django REST Framework and Angular, with UX/UI design in Figma, a label review workflow, payments, an audit log and roles.',
        'Lab inventory system: co-built a REST API with Django REST Framework and an Angular frontend designed in Figma (UX/UI), with Excel imports and real-time updates via SSE.',
      ],
    },
    technologies: ['Angular', 'Django REST Framework', 'Python', 'Pandas', 'Figma', 'Postman'],
  },
  {
    id: 'corteza',
    company: 'Corteza.AI',
    companyShort: 'Corteza.AI',
    role: { es: 'Machine Learning Engineer', en: 'Machine Learning Engineer' },
    roleShort: { es: 'ML Engineer', en: 'ML Engineer' },
    start: '2025-06',
    end: '2025-08',
    location: { es: 'Puebla, México', en: 'Puebla, Mexico' },
    context: { es: 'Programa ML for Social Good', en: 'ML for Social Good Program' },
    responsibilities: {
      es: [
        'Integré plantillas de voz con IA (CSM-TTS, KokoroTTS) en la plataforma Sinapsis, habilitando texto a voz en su framework modular de agentes basado en YAML.',
        'Unifiqué los módulos de SpeechBrain (ASR, Enhancement, Separation, Speaker Verification) bajo una clase base compartida, eliminando código duplicado.',
        'Desarrollé y desplegué workers de Kubernetes (OCR, LLMs, detección de objetos, edición de imágenes, convertidores de frameworks), corrigiendo manifiestos y ajustando la asignación de GPU en distintos tiers de despliegue.',
        'Configuré agentes MCP (Slack, Notion, PayPal, Mercado Pago) para integrar Sinapsis con servicios externos.',
        'Validé un amplio catálogo de plantillas en Sinapsis, OpenAI, HuggingFace, Anomalib y LangChain, corrigiendo contratos de entrada/salida y conflictos de versiones de CUDA; documenté tutoriales para nuevos colaboradores.',
      ],
      en: [
        'Integrated AI speech templates (CSM-TTS, KokoroTTS) into the Sinapsis platform, enabling text-to-speech in its modular YAML-based agent framework.',
        'Unified SpeechBrain modules (ASR, Enhancement, Separation, Speaker Verification) under a shared base class, removing duplicated code.',
        'Developed and deployed Kubernetes workers (OCR, LLMs, object detection, image editing, framework converters), fixing manifests and tuning GPU allocation across deployment tiers.',
        'Configured MCP agents (Slack, Notion, PayPal, Mercado Pago) to connect Sinapsis with external services.',
        'Validated a large catalog of templates in Sinapsis, OpenAI, HuggingFace, Anomalib and LangChain, fixing input/output contracts and CUDA version conflicts; wrote tutorials for new contributors.',
      ],
    },
    technologies: ['Python', 'SpeechBrain', 'Kubernetes', 'HuggingFace', 'LangChain', 'CUDA'],
  },
];
