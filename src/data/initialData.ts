import { ResumeData, ResumeTemplate } from '../types/resume';

export const initialResumeData: ResumeData = {
  fullName: '',
  jobTitle: '',
  phone: '',
  email: '',
  telegram: '',
  photo: '',
  photoX: 0,
  photoY: 0,
  photoScale: 1,
  summary: '',
  skills: [],
  languages: [],
};

export interface TemplateMeta {
  id: ResumeTemplate;
  label: string;
  tag: string;
  description: string;
}

export const resumeTemplates: TemplateMeta[] = [
  {
    id: 'classic',
    label: 'Класичний',
    tag: 'Універсальний',
    description: 'Чітка структура в одну колонку з акцентними лініями.',
  },
  {
    id: 'modern',
    label: 'Сучасний',
    tag: 'IT та діджитал',
    description: 'Двоколонковий макет із контрастним темним сайдбаром.',
  },
  {
    id: 'creative',
    label: 'Креативний',
    tag: 'Яскравий акцент',
    description: 'Кольорова шапка-банер та збалансована сітка блоків.',
  },
  {
    id: 'minimal',
    label: 'Мінімалізм',
    tag: 'Академічний',
    description: 'Стримана типографіка із засічками та центрованою шапкою.',
  },
];

export const languageLevels: string[] = [
  'A1 (Початковий)',
  'A2 (Базовий)',
  'B1 (Середній)',
  'B2 (Вище середнього)',
  'C1 (Просунутий)',
  'C2 (Досконалий)',
];