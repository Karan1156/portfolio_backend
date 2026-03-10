import React, { useState } from 'react';
import { ExternalLink, Github, Calendar, Star, GitFork } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      name: 'Telegram Task Reminder Bot',
      description: 'A Telegram-based task management bot to create, update, and schedule reminders. Integrated with Google Sheets API for persistent storage.',
      tech: ['Python', 'Telegram Bot API', 'Google Sheets API'],
      github: 'https://github.com/Karan1156/telegrambot',
      category: 'bot',
      updated: 'last week',
      language: 'Python',
      private: true
    },
    {
      name: 'IRCTC API',
      description: 'API integration for IRCTC train information and booking system.',
      tech: ['Python', 'API Integration', 'Railway API'],
      github: 'https://github.com/Karan1156/irctc_api',
      category: 'api',
      updated: '2 weeks ago',
      language: 'Python',
      private: false
    },
    {
      name: 'User Management System',
      description: 'Comprehensive user management system with authentication and authorization.',
      tech: ['Python', 'Django', 'JWT', 'PostgreSQL'],
      github: 'https://github.com/Karan1156/UserManagement',
      category: 'backend',
      updated: 'Jan 22',
      language: 'Python',
      private: false
    },
    {
      name: 'AppVersal Assignment',
      description: 'Full-stack assignment project showcasing modern web development practices.',
      tech: ['JavaScript', 'React', 'Node.js', 'Express'],
      github: 'https://github.com/Karan1156/AppVersalAssignment',
      category: 'fullstack',
      updated: 'Sep 17, 2025',
      language: 'JavaScript',
      private: false
    },
    {
      name: 'React E-Commerce',
      description: 'Feature-rich e-commerce platform built with React.',
      tech: ['JavaScript', 'React', 'Redux', 'Styled Components'],
      github: 'https://github.com/Karan1156/REACT_Ecommerce',
      category: 'frontend',
      updated: 'Sep 12, 2025',
      language: 'JavaScript',
      private: false
    },
    {
      name: 'Django MongoDB Integration',
      description: 'Integration project demonstrating Django with MongoDB database.',
      tech: ['HTML', 'Django', 'MongoDB', 'Python'],
      github: 'https://github.com/Karan1156/Django_Mongo',
      category: 'backend',
      updated: 'Sep 10, 2025',
      language: 'HTML',
      private: false
    },
    {
      name: 'User Tracking System',
      description: 'RESTful backend APIs for user session logging and IP-based geolocation tracking.',
      tech: ['HTML', 'Django', 'Django REST Framework', 'Geolocation API'],
      github: 'https://github.com/Karan1156/User_Tracking',
      category: 'backend',
      updated: 'Aug 28, 2025',
      language: 'HTML',
      private: false,
      live: 'https://user-tracking-svrv.onrender.com'
    },
    {
      name: 'Streamlit VahanApp',
      description: 'Analytics dashboard built with Streamlit for vehicle data visualization.',
      tech: ['Python', 'Streamlit', 'Pandas', 'Data Visualization'],
      github: 'https://github.com/Karan1156/Stremlit_VahanApp',
      category: 'analytics',
      updated: 'Aug 20, 2025',
      language: 'Python',
      private: false
    },
    {
      name: 'Vahan Help',
      description: 'Backend-driven analytics dashboards for CRM reporting and operational metrics.',
      tech: ['Python', 'Django', 'REST APIs', 'Database Design'],
      github: 'https://github.com/Karan1156/VAHAN_HELP',
      category: 'backend',
      updated: 'Aug 18, 2025',
      language: 'Python',
      private: false
    },
    {
      name: 'Data Science Internship Assessment',
      description: 'Comprehensive data science project with analysis and modeling.',
      tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
      github: 'https://github.com/Karan1156/Data-Science-Internship-Assessment',
      category: 'datascience',
      updated: 'Jul 8, 2025',
      language: 'Python',
      private: false
    },
    {
      name: 'Django Internship Assignment',
      description: 'Backend development assignment showcasing Django skills.',
      tech: ['Python', 'Django', 'REST APIs', 'Database Design'],
      github: 'https://github.com/Karan1156/django-internship-assignment',
      category: 'backend',
      updated: 'Jul 1, 2025',
      language: 'Python',
      private: false
    },
    {
      name: 'Rummy Bonus Formulae Excel',
      description: 'Excel-based calculation tool for Rummy game bonuses.',
      tech: ['Excel', 'VBA', 'Data Analysis'],
      github: 'https://github.com/Karan1156/Rummy-Bonus-Formulae-Excel',
      category: 'analytics',
      updated: 'Jun 24, 2025',
      language: 'Excel',
      private: false
    },
    {
      name: 'Flask Image Processing',
      description: 'Image processing application built with Flask framework.',
      tech: ['Python', 'Flask', 'Image Processing', 'OpenCV'],
      github: 'https://github.com/Karan1156/Flask-Image',
      category: 'backend',
      updated: 'Jun 20, 2025',
      language: 'Python',
      private: false
    },
    {
      name: 'Podcast ML Prediction Model',
      description: 'Machine learning model for podcast success prediction.',
      tech: ['Jupyter Notebook', 'Python', 'Scikit-learn', 'Pandas'],
      github: 'https://github.com/Karan1156/Podcast_Ml_prediction_model',
      category: 'datascience',
      updated: 'Jun 11, 2025',
      language: 'Jupyter Notebook',
      private: false
    },
    {
      name: 'Apna Classroom Assignments',
      description: 'Collection of classroom assignments and projects.',
      tech: ['Python', 'Data Structures', 'Algorithms'],
      github: 'https://github.com/Karan1156/ApnaClassroomAssignments',
      category: 'learning',
      updated: 'Apr 15, 2025',
      language: 'Python',
      private: false
    },
    {
      name: 'Seaborn Data Visualization',
      description: 'Data visualization projects using Seaborn library.',
      tech: ['Jupyter Notebook', 'Python', 'Seaborn', 'Matplotlib'],
      github: 'https://github.com/Karan1156/Seaborn',
      category: 'datascience',
      updated: 'Mar 31, 2025',
      language: 'Jupyter Notebook',
      private: false
    },
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'backend', label: 'Backend' },
    { id: 'datascience', label: 'Data Science' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'api', label: 'APIs' },
    { id: 'bot', label: 'Bots' },
    { id: 'learning', label: 'Learning' }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const getLanguageColor = (language) => {
    const colors = {
      'Python': '#3572A5',
      'JavaScript': '#F7DF1E',
      'HTML': '#E34F26',
      'Jupyter Notebook': '#DA5B0B',
      'Excel': '#217346',
      'CSS': '#563D7C'
    };
    return colors[language] || '#6e7681';
  };

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>My Projects</h2>
        <p className="projects-subtitle">A collection of my work across backend development, data science, and more</p>
        
        <div className="project-filters">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`filter-btn ${filter === cat.id ? 'active' : ''}`}
              onClick={() => setFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <h3>{project.name}</h3>
                {project.private && (
                  <span className="private-badge">Private</span>
                )}
              </div>
              
              <p className="project-description">{project.description}</p>
              
              <div className="project-tech">
                {project.tech.slice(0, 4).map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
                {project.tech.length > 4 && (
                  <span className="tech-tag">+{project.tech.length - 4}</span>
                )}
              </div>

              <div className="project-meta">
                <div className="meta-item">
                  <span 
                    className="language-dot" 
                    style={{ backgroundColor: getLanguageColor(project.language) }}
                  ></span>
                  <span>{project.language}</span>
                </div>
                <div className="meta-item">
                  <Calendar size={14} />
                  <span>{project.updated}</span>
                </div>
              </div>

              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                  <Github size={18} />
                  <span>Code</span>
                </a>
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">
                    <ExternalLink size={18} />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="no-projects">
            <p>No projects found in this category.</p>
          </div>
        )}

        <div className="github-profile-link">
          <a 
            href="https://github.com/Karan1156" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            <Github size={20} />
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;