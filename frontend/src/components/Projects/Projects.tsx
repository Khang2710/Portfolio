import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Project } from '../../types';
import { projectsData } from '../../data/projectsData';
import './Projects.css';

interface ProjectsProps {
  onSelectProject: (projectId: string) => void;
}

const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Portfolio &amp; Showcase</span>
          <h2 className="section-title">Featured Projects</h2>
        </div>

        <div className="projects-grid">
          {projectsData.map((project: Project) => (
            <div key={project.id} className="project-card-horizontal">
              
              {/* Left Side: Image */}
              <div className="project-image-left">
                <img src={project.image} alt={project.title} loading="lazy" />
                {project.badge === '🏆 SharkHack 2025 Winner' ? (
                  <span className="badge project-badge-top" style={{ background: '#f59e0b', color: '#000' }}>
                    🏆 SharkHack 2025 Winner
                  </span>
                ) : (
                  <span className="badge project-badge-top" style={{ background: 'rgba(15, 23, 42, 0.85)', color: 'var(--text-main)', border: '1px solid var(--border-color)' }}>
                    IN PROGRESS
                  </span>
                )}
              </div>

              {/* Right Side: Information */}
              <div className="project-info-right">
                
                {/* Tech Pills */}
                <div className="project-tech-header">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag-pill">{t}</span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="project-title-large">{project.title}</h3>

                {/* Description */}
                <p className="project-desc-text">{project.desc}</p>

                {/* View Details Button */}
                <button 
                  onClick={() => onSelectProject(project.id)} 
                  className="view-details-btn"
                >
                  View Details <ExternalLink size={16} />
                </button>

              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
