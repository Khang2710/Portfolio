import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/Icons';
import './Contact.css';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="section-title">Let's build something together</h2>
          <p className="section-desc">
            Open to full-stack engineering roles, technical projects, or software collaboration opportunities.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Start a conversation</h3>
            <p>
              Whether you have a job opportunity, a project proposal, or just want to chat about web technology, feel free to send a message or connect directly.
            </p>
            
            <div className="contact-methods">
              <a href="mailto:manhkhang271005@gmail.com" className="contact-method-card">
                <div className="method-icon"><Mail size={20} className="highlight" /></div>
                <div>
                  <h4>Email Directly</h4>
                  <p>manhkhang271005@gmail.com</p>
                </div>
              </a>

              <a href="https://github.com/Khang2710" target="_blank" rel="noopener noreferrer" className="contact-method-card">
                <div className="method-icon"><GithubIcon size={20} className="highlight" /></div>
                <div>
                  <h4>GitHub Profile</h4>
                  <p>github.com/Khang2710</p>
                </div>
              </a>

              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-method-card">
                <div className="method-icon"><LinkedinIcon size={20} className="highlight" /></div>
                <div>
                  <h4>LinkedIn Network</h4>
                  <p>linkedin.com/in/khang</p>
                </div>
              </a>
            </div>
          </div>

          <form className="contact-form glass" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" required placeholder="Jane Doe" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" required placeholder="jane@company.com" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" required rows={5} placeholder="Hi Khang, I'd like to discuss a role/project with you..."></textarea>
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
      </div>
    </section>
  );
};

export default Contact;
