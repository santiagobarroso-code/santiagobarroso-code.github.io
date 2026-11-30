import { Localized } from './localized';

export interface Experience {
  id: string;
  company: string;
  companyShort: string;
  role: Localized;
  roleShort: Localized;
  start: string;
  end: string | null;
  location: Localized;
  context?: Localized;
  responsibilities: Localized<string[]>;
  technologies: string[];
}