import React from 'react';
import { Code2, Database, Wrench, Layers } from 'lucide-react';
import { SkillCategory } from '../../types';
import './About.css';

const About: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Frontend Development',
      desc: 'Building responsive & interactive UIs',
      skills: [
        { name: 'React 18' },
        { name: 'TypeScript' },
        { name: 'Next.js' },
        { name: 'HTML5 & CSS3' },
        { name: 'Tailwind CSS' },
        { name: 'Vite' },
      ],
    },
    {
      title: 'Backend & APIs',
      desc: 'Scalable servers & API integration',
      skills: [
        { name: 'Node.js' },
        { name: 'Express' },
        { name: 'PostgreSQL' },
        { name: 'RESTful APIs' },
        { name: 'Firebase' },
      ],
    },
    {
      title: 'Tools & Workflow',
      desc: 'DevOps & Development Tooling',
      skills: [
        { name: 'Git & GitHub' },
        { name: 'pnpm / npm' },
        { name: 'ESLint & Prettier' },
        { name: 'Vercel' },
        { name: 'Figma' },
      ],
    },
  ];

  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0: return <Code2 size={20} className="highlight" />;
      case 1: return <Database size={20} className="highlight" />;
      default: return <Wrench size={20} className="highlight" />;
    }
  };

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">About & Expertise</span>
          <h2 className="section-title">Engineering background & core stack</h2>
          <p className="section-desc">
            Focused on building clean, high-performance web applications with modern architectures.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-bio">
            <h3>Hi, I'm Khang</h3>
            <p>
              I am a dedicated Software Developer passionate about building high-performance, accessible, and user-centric web applications. I turn complex technical challenges into simple, elegant software solutions.
            </p>
            <p>
              My expertise spans the entire development lifecycle, from designing clean component architectures and writing type-safe code to optimizing web vitals and deploying scalable applications.
            </p>

            <div className="highlight-box">
              <p>💡 "Clean code, performance optimization, and strong engineering fundamentals are at the core of everything I build."</p>
            </div>
          </div>

          <div id="skills" className="skills-categories">
            {skillCategories.map((cat, idx) => (
              <div key={idx} className="skill-category-card glass">
                <div className="category-header">
                  <h3>
                    {getCategoryIcon(idx)}
                    {cat.title}
                  </h3>
                  <span className="category-desc">{cat.desc}</span>
                </div>
                <div className="skill-tags">
                  {cat.skills.map((skill) => (
                    <span key={skill.name} className="skill-tag-pill">
                      <Layers size={14} className="highlight" /> {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
