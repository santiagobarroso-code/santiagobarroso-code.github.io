import { Localized } from './localized';

export interface Experience {
  id: string;
  company: string;
  companyShort: string;
  role: Localized;
  roleShort: Localized;
  startYear: number;
  endYear: number | null;
}