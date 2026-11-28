export type IconKey =
  | 'layout'
  | 'server'
  | 'git'
  | 'sparkles'
  | 'shield'
  | 'flask'
  | 'database'
  | 'plug'
  | 'layers'
  | 'workflow';

export interface Profile {
  name: string;
  title: string;
  headline: string;
  intro: string;
  email: string;
  github: string;
  linkedin: string;
  focusAreas: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: IconKey;
  items: string[];
  /** Shown beneath a skill group when context matters. */
  note?: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  scope: string;
  summary: string;
  focus: string[];
  icon: IconKey;
}

export interface EngineeringHighlight {
  id: string;
  title: string;
  icon: IconKey;
  challenge: string;
  contribution: string;
  technologies: string[];
  concepts: string[];
}

export interface Project {
  id: string;
  name: string;
  category: 'product' | 'brand-experience';
  status: string;
  summary: string;
  description: string;
  imageUrl?: string;
  imageWidth?: number;
  imageHeight?: number;
  technologies: string[];
  focus: string[];
  demoUrl?: string;
  appUrl?: string;
  sourceUrl?: string;
}

export interface AiContribution {
  id: string;
  title: string;
  icon: IconKey;
  summary: string;
  contribution: string;
  technologies: string[];
  concepts: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  url: string;
}
