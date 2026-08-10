import React from 'react';
import { Code2, Palette, Globe } from 'lucide-react';
import { Skill } from '../../types';
import './About.css';

const About: React.FC = () => {
  const skills: Skill[] = [
    { icon: <Code2 size={24} />, title: 'Frontend', desc: 'React, TypeScript, Next.js, CSS' },
    { icon: <Globe size={24} />, title: 'Backend', desc: 'Node.js, Express, PostgreSQL' },
    { icon: <Palette size={24} />, title: 'Design', desc: 'Figma, UI/UX, Responsive Design' },
  ];

  return (
    <section id="about" className="about">
      <div className="container about-content">
        <div className="about-text">
          <h2 className="section-title">About Me</h2>
          <p>
            I'm a passionate full-stack developer with a focus on building high-performance, accessible web applications. I love solving complex problems and turning ideas into functional, beautiful realities.
          </p>
          <p>
            With experience in both frontend and backend technologies, I can handle the entire development lifecycle from initial concept to deployment.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card glass">
              <div className="skill-icon highlight">{skill.icon}</div>
              <h3>{skill.title}</h3>
              <p>{skill.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
