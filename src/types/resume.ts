export interface LanguageItem {
  id: number;
  name: string;
  level: string;
}

export type ResumeTemplate = 'classic' | 'modern' | 'minimal' | 'creative';

export interface ResumeData {
  fullName: string;
  jobTitle: string;
  phone: string;
  email: string;
  telegram: string;
  photo: string;
  photoX: number;
  photoY: number;
  photoScale: number;
  summary: string;
  skills: string[];
  languages: LanguageItem[];
}