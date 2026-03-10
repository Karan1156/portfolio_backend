import React from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import './Education.css';

const Education = () => {
  return (
    <section id="education" className="education">
      <div className="container">
        <h2>Education</h2>
        <div className="education-card">
          <div className="education-icon">
            <GraduationCap size={40} />
          </div>
          <div className="education-details">
            <h3>Lloyd Institute of Engineering and Technology</h3>
            <p className="degree">B.Tech in Computer Science & Engineering (Data Science)</p>
            <div className="education-meta">
              <span><Calendar size={16} /> Oct 2022 - Jul 2026</span>
              <span><MapPin size={16} /> Noida, India</span>
            </div>
            <div className="coursework">
              <h4>Relevant Coursework:</h4>
              <p>Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;