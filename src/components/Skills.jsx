import React from 'react';
import { Layout, Palette, Code, Server, Smartphone, Github, Globe } from 'lucide-react';

const Skills = () => {
  const categories = [
    {
      title: "Core Languages",
      skills: [
        { name: "HTML5", icon: <Globe /> },
        { name: "CSS3", icon: <Palette /> },
        { name: "JavaScript", icon: <Code /> }
      ]
    },
    {
      title: "Frameworks & Tools",
      skills: [
        { name: "React.js", icon: <Layout /> },
        { name: "Vite", icon: <Smartphone /> },
        { name: "Git", icon: <Github /> }
      ]
    },
    {
      title: "Other Skills",
      skills: [
        { name: "Responsive Design", icon: <Smartphone /> },
        { name: "API Integration", icon: <Server /> },
        { name: "Clean Code", icon: <Code /> }
      ]
    }
  ];

  return (
    <section id="skills">
      <h2 className="section-title">My Skills</h2>
      <div className="skills-container">
        {categories.map((cat, idx) => (
          <div key={idx} className="skills-category">
            <h3>{cat.title}</h3>
            <div className="skills-grid">
              {cat.skills.map((skill, index) => (
                <div key={index} className="skill-card glass">
                  <div className="skill-icon">{skill.icon}</div>
                  <div className="skill-name">{skill.name}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
