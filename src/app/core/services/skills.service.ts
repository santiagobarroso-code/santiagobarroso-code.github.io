import { Injectable } from '@angular/core';
import { FULL_SKILL_GROUPS, SKILL_GROUPS } from '../data/skills.data';
import { SkillGroup } from '../models/skill';

@Injectable({ providedIn: 'root' })
export class SkillsService {
  getGroups(): readonly SkillGroup[] {
    return SKILL_GROUPS;
  }

  getAllGroups(): readonly SkillGroup[] {
    return FULL_SKILL_GROUPS;
  }
}