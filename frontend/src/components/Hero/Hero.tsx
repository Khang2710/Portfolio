import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-ambient-bg"></div>
      
      <div className="container hero-content">
        <h1 className="hero-title">
          Welcome <span className="highlight">My Portfolio</span>
        </h1>

        <p className="hero-subtitle">
          I'm Khang, a sophomore majoring in Computer Science At Bunker Hill Community College, and gonna transfer to WentWorth Insitution.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View My Work <ArrowRight size={18} />
          </a>

          <a href="#contact" className="btn btn-secondary">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
