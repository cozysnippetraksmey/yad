// src/app/shared/data/programs.data.ts
import { Program } from '../models/program.model';

export const PROGRAMS: Program[] = [
  {
    title: 'Education for All',
    desc: 'Building schools, training teachers, and providing digital learning tools to underprivileged children in remote communities.',
    badge: 'EDUCATION',
    img: 'https://images.unsplash.com/photo-1498243691581-b145c3f49308?w=800&q=80&fit=crop&crop=entropy&cs=tinysrgb',
    icon: 'graduation-cap'
  },
  {
    title: 'Community Healthcare',
    desc: 'Delivering mobile clinics, vaccinations, and health education to underserved populations.',
    badge: 'HEALTH',
    img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80&fit=crop&crop=entropy&cs=tinysrgb',
    icon: 'heart'
  },
  {
    title: 'Clean Water Initiative',
    desc: 'Installing water filtration systems and boreholes to provide safe drinking water to 10,000+ families annually.',
    badge: 'WATER',
    img: 'https://plus.unsplash.com/premium_photo-1673631128603-3fd421af36c7?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    icon: 'droplet'
  },
  {
    title: 'Women Empowerment',
    desc: 'Vocational training, microfinance, and leadership programs for women to achieve financial independence.',
    badge: 'EMPOWERMENT',
    img: 'https://images.unsplash.com/photo-1687875495964-d68cd4f423b7?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    icon: 'users'
  },
  {
    title: 'Sustainable Farming',
    desc: 'Teaching climate-resilient agriculture and providing seeds to smallholder farmers for food security.',
    badge: 'AGRICULTURE',
    img: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80&fit=crop&crop=entropy&cs=tinysrgb',
    icon: 'sprout'
  },
  {
    title: 'Youth Skills Program',
    desc: 'Coding bootcamps, entrepreneurship training, and job placement for youth aged 16–24.',
    badge: 'YOUTH',
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80&fit=crop&crop=entropy&cs=tinysrgb',
    icon: 'code'
  }
];
