import React, { useEffect } from 'react';
import { ArrowLeft, Cpu, Layers, ExternalLink, Star } from 'lucide-react';
import { GithubIcon } from '../common/Icons';
import { Project } from '../../types';
import './ProjectDetail.css';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project]);

  return (
    <main className="project-detail-page">
      <div className="container">
        
        {/* Navigation / Breadcrumb Header */}
        <div className="detail-nav-bar">
          <button onClick={onBack} className="back-btn">
            <ArrowLeft size={18} /> Back to Projects
          </button>

          <div className="detail-breadcrumb">
            Projects &gt; <span className="breadcrumb-active">{project.title}</span>
          </div>
        </div>

        {/* 2-Column Layout matching Image 1 */}
        <div className="project-detail-grid">
          
          {/* Left Column */}
          <div className="detail-left-col">
            <h1 className="detail-title">{project.title}</h1>
            <p className="detail-subtitle">{project.fullDescription || project.desc}</p>

            {/* Stat Cards Row */}
            <div className="detail-stats-row">
              <div className="stat-box">
                <div className="stat-icon-wrapper">
                  <Cpu size={24} />
                </div>
                <div className="stat-info">
                  <div className="stat-number">{project.tech.length}</div>
                  <div className="stat-label">TECHNOLOGIES</div>
                </div>
              </div>

              <div className="stat-box">
                <div className="stat-icon-wrapper" style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8' }}>
                  <Layers size={24} />
                </div>
                <div className="stat-info">
                  <div className="stat-number">{project.highlights.length}</div>
                  <div className="stat-label">KEY FEATURES</div>
                </div>
              </div>
            </div>

            {/* Action Buttons Row */}
            <div className="detail-actions-row">
              {project.demo && (
                <a 
                  href={project.demo} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-purple-glow"
                >
                  <ExternalLink size={18} /> Live Demo
                </a>
              )}

              {project.github && (
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-secondary"
                >
                  <GithubIcon size={18} /> GitHub Code
                </a>
              )}
            </div>

            {/* Technologies Used Section */}
            <div className="detail-tech-section">
              <span className="tech-section-title">TECHNOLOGIES USED</span>
              <div className="detail-tech-pills">
                {project.tech.map((t) => (
                  <span key={t} className="purple-pill">{t}</span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column */}
          <div className="detail-right-col">
            
            {/* Glowing Image Card */}
            <div className="detail-image-card">
              <img src={project.image} alt={project.title} />
            </div>

            {/* Key Features Box */}
            <div className="key-features-card">
              <div className="features-header">
                <Star size={18} color="#f59e0b" fill="#f59e0b" />
                <span>Key Features</span>
              </div>

              <ul className="features-list">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx}>
                    <span className="feature-bullet">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
};

export default ProjectDetail;
