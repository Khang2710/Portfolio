import React from 'react';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from '../common/Icons';
import { Project } from '../../types';
import './Projects.css';

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: 'meme-cat',
      title: 'Meme Cat (Mcat)',
      desc: 'An AI-powered meme generator using advanced language models to create hilarious, context-aware cat memes.',
      highlights: [
        'AI-driven meme generation with Google Gemini API',
        'Context-aware humor engine & 1-click sharing'
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'Google Gemini API'],
      github: 'https://github.com/aditi-dheer/FurRealFunny',
      demo: 'https://www.furrealfunny.co/',
      image: 'https://images.unsplash.com/photo-1709547228697-fa1f424a3f39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdW5ueSUyMGNhdCUyMGNvbXB1dGVyJTIwY29kaW5nfGVufDF8fHx8MTc3NTQ4NTc0NXww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'all',
    },
    {
      id: 'tracking-spending',
      title: 'Tracking Spending (Wealthy)',
      desc: 'A modern financial management web app featuring AI-powered Receipt OCR for smart bill splitting, debt distribution, and personal expense analytics.',
      highlights: [
        'Smart AI Receipt OCR via OpenAI Vision API',
        'Advanced bill splitting, multi-currency support & analytics dashboard'
      ],
      tech: ['React', 'TypeScript', 'Tailwind', 'Spring Boot', 'PostgreSQL', 'OpenAI API'],
      github: 'https://github.com/Khang2710/Tracking-Spending',
      demo: 'https://github.com/Khang2710/Tracking-Spending',
      image: 'https://github.com/user-attachments/assets/bec49653-ef1e-4a29-8051-fe66450ca645',
      category: 'fullstack',
    },
    {
      id: 'transit-boston',
      title: 'Transit Boston',
      desc: 'A smart urban mobility tool focusing on public transit optimization. Providing real-time tracking and route suggestions to improve daily commuting efficiency in busy city environments.',
      highlights: [
        'Real-time vehicle tracking & route optimization',
        'Interactive transit maps & multi-modal routing'
      ],
      tech: ['React', 'Node.js', 'Maps API', 'Tailwind', 'Spring Boot'],
      github: 'https://github.com/Khang2710/Transit-Boston',
      demo: 'https://github.com/Khang2710/Transit-Boston',
      image: '/images/TransitBoston.png',
      category: 'fullstack',
    },
    {
      id: 'photo-booth',
      title: 'Photo Booth',
      desc: 'An interactive, privacy-focused web application that replicates the classic photobooth experience directly in the browser. Built purely with JavaScript and HTML5 Canvas.',
      highlights: [
        'Real-time camera streaming & automatic photo capture',
        '100% Client-side processing (Privacy first)'
      ],
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/Khang2710/Photo-Booth',
      demo: 'https://github.com/Khang2710/Photo-Booth',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000',
      category: 'react',
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Portfolio & Showcase</span>
          <h2 className="section-title">Featured Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card glass">
              <div className="project-image-wrapper">
                <img src={project.image} alt={project.title} loading="lazy" />
                {project.id === 'meme-cat' && (
                  <span className="badge project-badge" style={{ background: '#f59e0b', color: '#000', fontWeight: 'bold' }}>
                    🏆 SharkHack 2025 Winner
                  </span>
                )}
                {project.id !== 'meme-cat' && (
                  <span className="badge project-badge">IN PROGRESS</span>
                )}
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
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link-btn">
                      <GithubIcon size={16} /> Code
                    </a>
                  )}
                  {project.demo && project.demo !== '#' && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link-btn">
                      <ExternalLink size={16} /> View Details
                    </a>
                  )}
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
