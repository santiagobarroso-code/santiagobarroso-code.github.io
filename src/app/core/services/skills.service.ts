import { Injectable } from '@angular/core';
import { SKILL_GROUPS } from '../data/skills.data';
import { SkillGroup } from '../models/skill';

@Injectable({ providedIn: 'root' })
export class SkillsService {
  getGroups(): readonly SkillGroup[] {
    return SKILL_GROUPS;
  }
}