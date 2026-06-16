export interface Project {
  id: string;
  title: string;
  /** Short hero line taken from the project's landing page. */
  tagline: string;
  description: string;
  /** Domain label, e.g. "Agriculture · Machine Learning". */
  category: string;
  /** Two-letter monogram shown in the gradient badge. */
  initials: string;
  /** Brand color used for tags and accents. */
  accent: string;
  /** Two-stop gradient used for the badge and top strip. */
  accentGradient: readonly [string, string];
  /** Optional preview image (use require('...')). Falls back to a gradient banner. */
  image?: number;
  stack: string[];
}

export interface SkillCategory {
  id: string;
  label: string;
  /** Accent color used for the category marker. */
  accent: string;
  skills: string[];
}

export type SocialIcon = 'mail' | 'github' | 'linkedin';

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  icon: SocialIcon;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
}
