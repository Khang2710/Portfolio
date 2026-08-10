import React, { useState } from 'react';
import { ArrowRight, Copy, Check } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = 'manhkhang271005@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="home" className="hero">
      <div className="hero-ambient-bg"></div>
      
      <div className="container hero-content">
        <div className="badge role-badge">
          <span>Available for new opportunities</span>
        </div>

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

          <button onClick={handleCopyEmail} className="btn btn-secondary">
            {copied ? <Check size={18} color="#10b981" /> : <Copy size={18} />}
            {copied ? 'Email Copied!' : 'Copy Email'}
          </button>
        </div>
      </div>

      {copied && (
        <div className="toast">
          <Check size={18} />
          <span>Email <strong>{email}</strong> copied to clipboard!</span>
        </div>
      )}
    </section>
  );
};

export default Hero;
