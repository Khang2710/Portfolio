import React from 'react';
import { ArrowUp } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <p>&copy; {currentYear} Khang Portfolio. Designed & Built with React, TypeScript & Vite.</p>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="back-to-top" onClick={scrollToTop} aria-label="Back to Top">
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
