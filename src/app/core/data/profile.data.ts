import { Lang } from '../i18n/lang';

/** Datos de contacto y enlaces personales. */
export const PROFILE = {
  name: 'Santiago Barroso Rosales',
  email: 'santiagobryay@gmail.com',
  githubUrl: 'https://github.com/santiagobarroso-code',
  linkedinUrl: 'https://www.linkedin.com/in/santiago-barroso-rosales-b10b13355/',
  cvUrl: {
    es: 'cv/Santiago_Barroso_Rosales_CV_ES.pdf',
    en: 'cv/Santiago_Barroso_Rosales_CV_EN.pdf',
  } satisfies Record<Lang, string>,
};