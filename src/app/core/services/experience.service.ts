import { Injectable } from '@angular/core';
import { EXPERIENCE } from '../data/experience.data';
import { Experience } from '../models/experience';

@Injectable({ providedIn: 'root' })
export class ExperienceService {
  getAll(): readonly Experience[] {
    return EXPERIENCE;
  }
}