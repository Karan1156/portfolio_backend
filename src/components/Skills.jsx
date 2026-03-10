import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['Python', 'JavaScript', 'SQL', 'C++']
    },
    {
      title: 'Backend',
      skills: ['Django', 'Django REST Framework', 'Node.js', 'Express', 'REST APIs', 'JWT']
    },
    {
      title: 'Databases',
      skills: ['MySQL', 'MongoDB', 'Supabase']
    },
    {
      title: 'Tools & Others',
      skills: ['Git', 'GitHub', 'Postman', 'Render', 'Cloudinary', 'HTML/CSS', 'React']
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3>{category.title}</h3>
              <div className="skill-items">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-item">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;