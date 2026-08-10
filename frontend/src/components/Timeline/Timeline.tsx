import React from 'react';
import { Calendar } from 'lucide-react';
import './Timeline.css';

interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  bullets: string[];
}

const Timeline: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      id: '1',
      role: 'TASC Tutor',
      organization: 'Bunker Hill Community College',
      period: '2024 - Present',
      bullets: [
        'Provided one-on-one academic support to students in Computer Science and Mathematics.',
        'Developed personalized learning strategies to improve student performance.',
        'Assisted with programming assignments in Python, Java, and web technologies.',
        'Created supplemental learning materials for complex topics.',
      ],
    },
    {
      id: '2',
      role: 'Volunteer',
      organization: 'AANAPISI, Bunker Hill Community College',
      period: 'September 2024 – May 2025',
      bullets: [
        'Orchestrated event logistics and operations, managing vendor coordination, facility setup, and food distribution to ensure seamless execution for campus programs.',
        'Facilitated student engagement and retention at Bunker Hill Community College by serving as a primary resource for campus navigation, activity guidance, and peer mentorship.',
        'Enhanced program quality and efficiency by managing backend office workflows and synthesizing participant feedback to drive future operational improvements.',
      ],
    },
  ];

  return (
    <section id="experience" className="timeline-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Experience</h2>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          {experiences.map((item) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-card glass">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{item.role}</h3>
                    <div className="timeline-org highlight">{item.organization}</div>
                  </div>
                  <span className="timeline-period">
                    <Calendar size={14} /> {item.period}
                  </span>
                </div>

                <ul className="project-highlights" style={{ marginTop: '0.75rem' }}>
                  {item.bullets.map((bullet, idx) => (
                    <li key={idx} style={{ color: 'var(--text-dim)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '0.4rem' }}>
                      <span className="highlight" style={{ marginRight: '0.5rem' }}>•</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
