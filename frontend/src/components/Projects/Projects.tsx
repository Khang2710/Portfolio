import React, { useState } from 'react';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from '../common/Icons';
import { Project } from '../../types';
import './Projects.css';

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'react' | 'fullstack' | 'node'>('all');

  const projects: Project[] = [
    {
      id: '1',
      title: 'E-Commerce Platform & Admin Dashboard',
      desc: 'Full-featured online store with payment gateway, real-time inventory tracking, and dynamic admin panel.',
      highlights: [
        'Integrated Stripe payments & webhook validation',
        'Optimized page load speed under 1.2s',
      ],
      tech: ['React 18', 'TypeScript', 'Node.js', 'Stripe'],
      github: 'https://github.com/Khang2710',
      demo: 'https://example.com',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000',
      category: 'fullstack',
    },
    {
      id: '2',
      title: 'Real-Time Collaborative Task Workspace',
      desc: 'Kanban-style project workspace with live updates, team chat, and activity tracking.',
      highlights: [
        'Implemented WebSockets for sub-second updates',
        'State management with custom React hooks',
      ],
      tech: ['React', 'TypeScript', 'Firebase', 'Tailwind'],
      github: 'https://github.com/Khang2710',
      demo: 'https://example.com',
      image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=1000',
      category: 'react',
    },
    {
      id: '3',
      title: 'AI Portfolio Builder & Resume Assistant',
      desc: 'An AI-powered tool that helps software developers generate customized portfolio specs and resume summaries.',
      highlights: [
        'Leveraged Generative AI APIs for structured outputs',
        'Built with responsive server-rendered components',
      ],
      tech: ['Next.js', 'React', 'Node.js', 'OpenAI API'],
      github: 'https://github.com/Khang2710',
      demo: 'https://example.com',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000',
      category: 'node',
    },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Portfolio & Works</span>
          <h2 className="section-title">Featured Engineering Projects</h2>
          <p className="section-desc">
            A curated selection of full-stack software projects demonstrating clean architecture, performance, and problem-solving.
          </p>
        </div>

        <div className="projects-filter-bar">
          <button 
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Projects
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'fullstack' ? 'active' : ''}`}
            onClick={() => setActiveFilter('fullstack')}
          >
            Full-Stack
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'react' ? 'active' : ''}`}
            onClick={() => setActiveFilter('react')}
          >
            React / TS
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'node' ? 'active' : ''}`}
            onClick={() => setActiveFilter('node')}
          >
            Node.js / AI
          </button>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card glass">
              <div className="project-image-wrapper">
                <img src={project.image} alt={project.title} loading="lazy" />
                <span className="badge project-badge">{project.category.toUpperCase()}</span>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>

                <ul className="project-highlights">
                  {project.highlights.map((h, i) => (
                    <li key={i}>
                      <CheckCircle2 size={14} className="highlight" /> {h}
                    </li>
                  ))}
                </ul>

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link-btn">
                    <GithubIcon size={16} /> Code Repository
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link-btn">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
