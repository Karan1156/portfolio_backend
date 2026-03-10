import React from 'react';
import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      company: 'Car Wizard Pvt Limited (VahanHelp)',
      role: 'Business Intelligence',
      type: 'Full-time',
      duration: 'Jul 2025 - Sep 2025',
      location: 'Noida, India',
      points: [
        'Developed backend-driven analytics dashboards using Django and Streamlit for CRM reporting',
        'Built REST API integrations supporting a browser-based Excel viewer with dynamic filtering',
        'Designed database queries and API workflows to streamline reporting pipelines and operational metrics',
        'Optimized data retrieval processes improving dashboard responsiveness'
      ]
    },
    {
      company: 'Vandita Consultancy',
      role: 'Data Analyst Intern',
      type: 'Internship',
      duration: 'Jul 2025',
      location: 'Remote',
      points: [
        'Analyzed business datasets using SQL and Python to generate actionable insights and reporting metrics',
        'Cleaned and processed raw data to improve data quality and accuracy for analysis workflows',
        'Assisted in preparing analytical reports and dashboards supporting business decision-making'
      ]
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2>Professional Experience</h2>
        <p className="experience-subtitle">My journey in tech so far</p>
        
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-card">
              <div className="experience-card-inner">
                <div className="experience-header">
                  <div className="experience-title-section">
                    <div className="experience-icon-wrapper">
                      {exp.type === 'Full-time' ? (
                        <Briefcase size={24} className="experience-icon fulltime" />
                      ) : (
                        <Award size={24} className="experience-icon internship" />
                      )}
                    </div>
                    <div className="experience-title-info">
                      <h3>{exp.role}</h3>
                      <h4>{exp.company}</h4>
                    </div>
                  </div>
                  
                  <div className="experience-badge">
                    <span className={`exp-type ${exp.type === 'Full-time' ? 'fulltime' : 'internship'}`}>
                      {exp.type}
                    </span>
                  </div>
                </div>

                <div className="experience-meta">
                  <div className="meta-item">
                    <Calendar size={16} />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="meta-item">
                    <MapPin size={16} />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <ul className="experience-points">
                  {exp.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>

                {exp.type === 'Full-time' && (
                  <div className="experience-footer">
                    <span className="achievement-tag">Key Achievement</span>
                    <p className="achievement-text">
                      Improved dashboard responsiveness through optimized data retrieval processes
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="experience-note">
          <p>Currently seeking new opportunities in Backend Development and Data Science roles</p>
        </div>
      </div>
    </section>
  );
};

export default Experience;