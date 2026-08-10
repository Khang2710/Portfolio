import React from 'react';

export interface NavLink {
  name: string;
  href: string;
}

export interface Skill {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

export interface Project {
  title: string;
  desc: string;
  tech: string[];
  github: string;
  demo: string;
  image: string;
}
