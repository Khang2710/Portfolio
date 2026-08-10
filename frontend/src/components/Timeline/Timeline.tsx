import React from 'react';
import { Calendar, Briefcase, GraduationCap } from 'lucide-react';
import { TimelineItem } from '../../types';
import './Timeline.css';

const Timeline: React.FC = () => {
  const timelineItems: TimelineItem[] = [
    {
      id: '1',
      period: '2024 - Present',
      role: 'Full-Stack Developer (Projects & Open Source)',
      organization: 'Self-directed & Team Projects',
      desc: 'Architected and built full-stack web applications using React, TypeScript, Node.js, and PostgreSQL. Focused on modern responsive layouts, clean code practices, and bundle optimization.',
      skills: ['React', 'TypeScript', 'Node.js', 'Vite', 'PostgreSQL'],
      type: 'work',
    },
    {
      id: '2',
      period: '2022 - 2024',
      role: 'Software Engineering / Computer Science Student',
      organization: 'University Studies & Practical Labs',
      desc: 'Mastered core computer science fundamentals, data structures & algorithms, web technologies, and relational database management systems.',
      skills: ['Data Structures', 'Algorithms', 'Web Architecture', 'Git'],
      type: 'education',
    },
  ];

  return (
    <section id="experience" className="timeline-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Career Journey</span>
          <h2 className="section-title">Experience & Education</h2>
          <p className="section-desc">
            My academic foundation and practical software engineering project milestones.
          </p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          {timelineItems.map((item) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-card glass">
                <div className="timeline-header">
                  <span className="timeline-period">
                    <Calendar size={14} /> {item.period}
                  </span>
                  <span className="badge">
                    {item.type === 'work' ? <Briefcase size={12} /> : <GraduationCap size={12} />}
                    {item.type === 'work' ? 'Work / Projects' : 'Education'}
                  </span>
                </div>
                <h3 className="timeline-role">{item.role}</h3>
                <div className="timeline-org">{item.organization}</div>
                <p className="timeline-desc">{item.desc}</p>

                {item.skills && (
                  <div className="timeline-skills">
                    {item.skills.map((skill) => (
                      <span key={skill} className="timeline-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
