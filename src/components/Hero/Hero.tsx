import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <h1 className="hero-title">
          Hi, I'm <span className="highlight">Developer</span>
        </h1>
        <p className="hero-subtitle">
          Full-stack developer focused on building beautiful, user-centric web applications.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a href="#contact" className="btn btn-secondary">Get In Touch</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
