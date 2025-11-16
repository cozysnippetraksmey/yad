// src/app/shared/models/program.model.ts
export interface Program {
  title: string;
  desc: string;
  badge: string;
  img: string;
  icon: 'graduation-cap' | 'heart' | 'droplet' | 'users' | 'sprout' | 'code';
}
