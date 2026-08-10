import React, { useState } from 'react';
import { Mail, Send, MapPin, Check, Copy } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/Icons';
import './Contact.css';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const email = 'manhkhang271005@gmail.com';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleFocusForm = (e: React.MouseEvent) => {
    e.preventDefault();
    const nameInput = document.getElementById('name');
    if (nameInput) {
      nameInput.focus({ preventScroll: false });
      nameInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-content">
          <div className="contact-form-col">
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0.5rem' }}>Get in Touch</h2>
            <p className="section-desc" style={{ marginBottom: '2rem' }}>
              Have a project in mind or just want to chat? Feel free to send me a message!
            </p>

            <form className="contact-form glass" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" required placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" required placeholder="john@example.com" />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" required placeholder="How can I help you?" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" required rows={5} placeholder="Your message here..."></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-block">
                {submitted ? 'Message Sent!' : 'Send Message'} <Send size={16} />
              </button>

              {submitted && (
                <p style={{ color: '#10b981', fontSize: '0.9rem', textAlign: 'center', marginTop: '0.5rem' }}>
                  ✓ Thank you for reaching out! I will get back to you promptly.
                </p>
              )}
            </form>
          </div>

          <div className="contact-card-col glass" style={{ padding: '2.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '2rem', justifyContent: 'center' }}>
            <div>
              <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Connect with me</h3>
              <p style={{ color: 'var(--text-dim)', fontSize: '0.95rem' }}>
                You can also find me on these platforms. I'm always open to networking and new opportunities!
              </p>
            </div>

            <div>
              <span className="section-subtitle" style={{ fontSize: '0.75rem', marginBottom: '1rem' }}>SOCIAL PROFILES</span>
              <div className="social-links" style={{ justifyContent: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                <a href="https://www.linkedin.com/in/khang-ho-529b17345" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <LinkedinIcon size={20} />
                </a>
                <a href="https://github.com/Khang2710" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <GithubIcon size={20} />
                </a>
                <button 
                  onClick={handleFocusForm} 
                  className="social-icon-btn" 
                  aria-label="Focus Contact Form"
                  title="Click to write a message"
                >
                  <Mail size={20} />
                </button>
              </div>
            </div>

            <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
              <span className="section-subtitle" style={{ fontSize: '0.75rem' }}>EMAIL ME</span>
              <div>
                <button 
                  onClick={handleCopyEmail} 
                  className="email-copy-btn" 
                  title="Click to copy email address"
                >
                  {copiedEmail ? (
                    <span style={{ color: '#10b981', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Check size={16} /> Email Copied!
                    </span>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      {email} <Copy size={14} style={{ opacity: 0.7 }} />
                    </span>
                  )}
                </button>
              </div>
            </div>

            <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
              <span className="section-subtitle" style={{ fontSize: '0.75rem' }}>LOCATION</span>
              <p style={{ color: 'var(--text-dim)', marginTop: '0.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
                <MapPin size={16} className="highlight" /> Boston, MA
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
