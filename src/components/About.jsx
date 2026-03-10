import React from 'react';
import { Code, Briefcase, Calendar, Award, Github, Star, GitBranch } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a Computer Science undergraduate at <span className="highlight-text">Lloyd Institute of Engineering and Technology</span>, 
              passionate about building robust backend systems and data-driven applications. With hands-on 
              experience in <span className="highlight-text">Django, Node.js, and various databases</span>, I focus on creating scalable and 
              efficient solutions that solve real-world problems.
            </p>
            <p>
              My journey in tech has equipped me with strong skills in <span className="highlight-text">API development, database design, 
              and system architecture</span>. I've built everything from Telegram bots to ML prediction models,
              constantly pushing myself to learn and implement new technologies. I enjoy solving complex 
              problems and contributing to open-source projects.
            </p>
            
            <div className="about-stats-grid">
              <div className="stat-card">
                <div className="stat-icon">
                  <Code size={24} />
                </div>
                <div className="stat-details">
                  <span className="stat-number">17+</span>
                  <span className="stat-label">Projects</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">
                  <Briefcase size={24} />
                </div>
                <div className="stat-details">
                  <span className="stat-number">2</span>
                  <span className="stat-label">Companies</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">
                  <Award size={24} />
                </div>
                <div className="stat-details">
                  <span className="stat-number">1</span>
                  <span className="stat-label">Full-time Role</span>
                  <span className="stat-sub-label">+ 1 Internship</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">
                  <Calendar size={24} />
                </div>
                <div className="stat-details">
                  <span className="stat-number">2026</span>
                  <span className="stat-label">Graduation</span>
                </div>
              </div>
            </div>

            <div className="github-highlight">
              <h3>
                <Github size={20} />
                GitHub Activity
              </h3>
              <div className="github-stats-mini">
                <div className="github-stat">
                  <Star size={16} />
                  <span>2 stars earned</span>
                </div>
                <div className="github-stat">
                  <GitBranch size={16} />
                  <span>17 public repositories</span>
                </div>
              </div>
              <p className="github-note">
                Active contributor with projects spanning backend development, data science, 
                and machine learning. Check out my work below!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;