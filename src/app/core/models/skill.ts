import { Localized } from './localized';

export interface SkillGroup {
  id: string;
  label: Localized;
  skills: string[];
}