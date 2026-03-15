import type { ReactNode } from 'react';

export interface ProgramStep {
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  image?: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: ReactNode;
}
