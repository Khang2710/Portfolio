import React from 'react';
import { GraduationCap, Heart, Download } from 'lucide-react';
import './About.css';

const About: React.FC = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-grid">
          
          <div className="about-photo-wrapper">
            <img src="/images/IMG_0371.png" alt="Khang Manh Ho" loading="lazy" />
          </div>

          <div className="about-info-col">
            <h2 className="section-title">About Me</h2>
            <p className="about-bio-text">
              I'm extremely passionate about everything computer science, from full-stack web development to computer vision and new fields like AI/Machine Learning. I'm excited to learn more and build my career in the world of tech!
            </p>

            <div className="about-cards-row">
              <div className="about-info-card glass">
                <div className="card-icon-box">
                  <GraduationCap size={22} />
                </div>
                <div className="card-meta">
                  <h4>Education</h4>
                  <p>Computer Science Major @ Bunker Hill Community College</p>
                </div>
              </div>

              <div className="about-info-card glass">
                <div className="card-icon-box">
                  <Heart size={22} />
                </div>
                <div className="card-meta">
                  <h4>Interests</h4>
                  <p>AI, Photography, Gaming</p>
                </div>
              </div>
            </div>

            <a href="/documents/Resume.pdf" download="Khang_Ho_Resume.pdf" className="btn btn-secondary about-cv-btn">
              <Download size={18} /> Download Resume
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
