/** A raster image published under `public/media` as `${name}-${width}.webp` for each width. */
export interface MediaImage {
  name: string;
  format?: 'webp' | 'png';
  /** Widths of the generated files, smallest first. */
  widths: readonly number[];
  /** Intrinsic size of the largest file, used to reserve layout space. */
  width: number;
  height: number;
  alt: string;
}

export interface Profile {
  name: string;
  role: string;
  intro: string;
  email: string;
  github: string;
  linkedin: string;
  facebook: string;
  location: string;
  timeZone: string;
  timeZoneLabel: string;
  availability: string;
  portrait: MediaImage;
}

export interface KeyFact {
  value: string;
  label: string;
}

export interface ProjectLinks {
  live?: string;
  demo?: string;
  source?: string;
}

export interface Project {
  id: string;
  name: string;
  kind: 'Product application' | 'Brand experience';
  status: string;
  year: string;
  summary: string;
  description: string;
  image: MediaImage;
  technologies: string[];
  links: ProjectLinks;
}

/** Featured projects carry verifiable engineering notes drawn from each project's own repository. */
export interface FeaturedProject extends Project {
  engineeringNotes: string[];
}

export interface Role {
  period: string;
  title: string;
  company: string;
  location: string;
  summary: string;
  /** Areas of responsibility, taken from the CV. */
  scope: string[];
}

export interface EmployerProduct {
  name: string;
  website: string;
  status: string;
  summary: string;
  description: string;
  image: MediaImage;
  technologies: string[];
  contributions: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  challenge: string;
  contribution: string;
  /** Short labels describing the workflow the contribution covers, in order. */
  flow: string[];
  technologies: string[];
  aiAssisted?: boolean;
}

export interface ChangelogEntry {
  version: string;
  title: string;
  scope: string;
  summary: string;
  changes: string[];
}

/** Where a tool has been used: professionally at Lonti, or in personal and concept projects. */
export type ToolProvenance = 'professional' | 'personal';

export interface CapabilityTool {
  name: string;
  provenance: ToolProvenance;
}

export interface CapabilityLayer {
  id: 'interface' | 'integration' | 'services' | 'data' | 'quality' | 'workflow';
  name: string;
  /** What this layer of work involves, in plain terms. */
  focus: string;
  tools: CapabilityTool[];
}

export interface Credential {
  label: string;
  value: string;
  detail?: string;
  url?: string;
  linkLabel?: string;
}
