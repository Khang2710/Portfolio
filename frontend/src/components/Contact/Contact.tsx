import React from 'react';
import { Mail, MessageSquare, Send } from 'lucide-react';
import './Contact.css';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent! (This is a prototype)');
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's talk about your project</h3>
            <p>I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>
            
            <div className="contact-methods">
              <div className="contact-method">
                <div className="method-icon highlight"><Mail size={24} /></div>
                <div>
                  <h4>Email</h4>
                  <p>hello@example.com</p>
                </div>
              </div>
              <div className="contact-method">
                <div className="method-icon highlight"><MessageSquare size={24} /></div>
                <div>
                  <h4>Discord</h4>
                  <p>developer#1234</p>
                </div>
              </div>
            </div>
          </div>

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
              <label htmlFor="message">Message</label>
              <textarea id="message" required rows={5} placeholder="Your message here..."></textarea>
            </div>
            <button type="submit" className="btn btn-primary btn-block">
              Send Message <Send size={18} style={{ marginLeft: '8px' }} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
