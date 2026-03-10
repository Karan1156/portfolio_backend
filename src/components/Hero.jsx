import React from 'react';
import { ArrowDown, Github, Linkedin, Mail, Download, FileText, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import './Hero.css';

// Import your image - add to src/assets/profile.jpg
import profilePic from '../assets/mypic.jpeg';

const Hero = () => {
  return (
    <section id="home" className="hero">
      {/* Simple gradient background instead of 3D */}
      <div className="hero-bg">
        <div className="hero-bg-gradient"></div>
        <div className="hero-bg-pattern"></div>
      </div>

      <div className="container">
        <div className="hero-grid">
          {/* Left Content */}
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="hero-badge">
              <span className="badge-dot"></span>
              Available for opportunities
            </div>

            <h1 className="hero-title">
              Hi, I'm <span className="hero-name">Karan Singh</span>
            </h1>
            
            <h2 className="hero-subtitle">
              Backend Developer & Data Science Enthusiast
            </h2>
            
            <p className="hero-description">
              Computer Science undergraduate specializing in building scalable backend systems 
              with Django, REST APIs, and modern databases. 17+ projects and 2 professional experiences.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                <Mail size={18} />
                Hire Me
              </a>
              <a href="#projects" className="btn btn-outline">
                <FileText size={18} />
                View Work
              </a>
              <a href="/resume.pdf" download className="btn btn-icon" title="Download Resume">
                <Download size={18} />
              </a>
            </div>

            <div className="hero-contact">
              <a href="mailto:karansingh81744@gmail.com" className="contact-item">
                <Mail size={16} />
                <span>karansingh81744@gmail.com</span>
              </a>
              <a href="tel:+919310476127" className="contact-item">
                <Phone size={16} />
                <span>+91 93104 76127</span>
              </a>
            </div>

            <div className="hero-social">
              <a href="https://github.com/Karan1156" target="_blank" rel="noopener noreferrer" className="social-link">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/karan-singh2005" target="_blank" rel="noopener noreferrer" className="social-link">
                <Linkedin size={20} />
              </a>
              <a href="https://t.me/Karan2005bot" target="_blank" rel="noopener noreferrer" className="social-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248c-.183 1.312-.975 5.554-1.377 7.365-.17.77-.51 1.027-.837 1.053-.712.056-1.252-.47-1.94-.922-1.077-.704-1.685-1.142-2.73-1.828-1.207-.794-.425-1.23.263-1.944.18-.186 3.303-3.027 3.363-3.284.007-.032.014-.15-.056-.212-.07-.062-.173-.041-.248-.024-.106.024-1.793 1.14-5.062 3.345-.48.33-.914.49-1.303.482-.43-.01-1.256-.243-1.87-.443-.754-.245-1.353-.375-1.301-.792.027-.217.326-.44.896-.667 3.502-1.524 5.838-2.53 7.007-3.018 3.336-1.394 4.027-1.635 4.478-1.643.1-.002.323.023.468.14.122.1.156.234.172.33.016.096.036.315.02.486z"/>
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Right Content - Profile Image */}
          <motion.div 
            className="hero-profile-wrapper"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="hero-profile">
              <div className="profile-image-container">
                <img src={profilePic} alt="Karan Singh" className="profile-image" />
                <div className="profile-status">
                  <span className="status-dot"></span>
                  <span className="status-text">Open to work</span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="profile-stats">
                <div className="stat-item">
                  <span className="stat-value">17+</span>
                  <span className="stat-label">Projects</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">2</span>
                  <span className="stat-label">Companies</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">2026</span>
                  <span className="stat-label">Grad</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <a href="#about" className="scroll-link">
            <span className="scroll-text">Scroll Down</span>
            <ArrowDown size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;