import React, { useState } from 'react';
import { Menu, X, Mail, FileDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/Icons';
import { NavLink } from '../../types';
import './Header.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks: NavLink[] = [
    { name: 'ABOUT', href: '#about' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'EXPERIENCE', href: '#experience' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <header className="header glass">
      <div className="container header-content">
        <div className="logo">
          <a href="#home">
            <span>KHANG<span className="highlight">.DEV</span></span>
            <span className="logo-badge">
              <span className="status-dot"></span> Available for new opportunities
            </span>
          </a>
        </div>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.name} className="nav-item">
                <a href={link.href} onClick={() => setIsMenuOpen(false)}>
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <div className="social-links">
            <a href="https://github.com/Khang2710" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon size={18} />
            </a>
            <a href="https://www.linkedin.com/in/dustin-ho-529b17345" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={18} />
            </a>
            <a href="mailto:manhkhang271005@gmail.com" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>

          <a href="/documents/Resume.pdf" download="Khang_Ho_Resume.pdf" className="btn btn-primary btn-sm">
            <FileDown size={16} /> Resume
          </a>

          <button 
            className="menu-toggle" 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
