import React, { useState } from 'react';
import { ArrowRight, Copy, Check, FileText } from 'lucide-react';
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
          <span>⚡ Full-Stack Software Engineer</span>
        </div>

        <h1 className="hero-title">
          Building <span className="highlight">scalable, high-performance</span> web experiences.
        </h1>

        <p className="hero-subtitle">
          Passionate developer specializing in React, TypeScript, Node.js, and modern web architecture. Dedicated to clean code, optimal performance, and intuitive user experiences.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View Projects <ArrowRight size={18} />
          </a>

          <button onClick={handleCopyEmail} className="btn btn-secondary">
            {copied ? <Check size={18} color="#10b981" /> : <Copy size={18} />}
            {copied ? 'Email Copied!' : 'Copy Email'}
          </button>

          <a href="#contact" className="btn btn-secondary">
            <FileText size={18} /> Resume PDF
          </a>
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
