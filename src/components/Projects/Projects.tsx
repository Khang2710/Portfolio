import React from 'react';
import { ExternalLink, CodeXml } from 'lucide-react';
import { Project } from '../../types';
import './Projects.css';

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: 'E-commerce Platform',
      desc: 'A full-featured online store with payment integration and inventory management.',
      tech: ['React', 'Node.js', 'Stripe'],
      github: 'https://github.com',
      demo: 'https://example.com',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000'
    },
    {
      title: 'Task Management App',
      desc: 'Real-time collaborative task manager with Kanban boards and team tracking.',
      tech: ['TypeScript', 'Firebase', 'Tailwind'],
      github: 'https://github.com',
      demo: 'https://example.com',
      image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=1000'
    },
    {
      title: 'AI Portfolio Assistant',
      desc: 'An AI-powered tool that helps developers build their portfolios using natural language.',
      tech: ['React', 'OpenAI', 'Next.js'],
      github: 'https://github.com',
      demo: 'https://example.com',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000'
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository">
                    <CodeXml size={20} />
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                    <ExternalLink size={20} />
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
