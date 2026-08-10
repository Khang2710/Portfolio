import React from 'react';

export interface NavLink {
  name: string;
  href: string;
}

export interface SkillItem {
  name: string;
  level?: string;
  icon?: React.ReactNode;
}

export interface SkillCategory {
  title: string;
  desc: string;
  skills: SkillItem[];
}

export interface Project {
  id: string;
  title: string;
  desc: string;
  highlights: string[];
  tech: string[];
  github: string;
  demo: string;
  image: string;
  category: 'all' | 'react' | 'fullstack' | 'node';
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  desc: string;
  skills?: string[];
  type: 'work' | 'education';
}
