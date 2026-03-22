import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "E-commerce Website",
      desc: "A modern, user-friendly e-commerce website with product listing, cart functionality, and responsive design. Features component-based architecture and clean code structure.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1632&auto=format&fit=crop",
      tech: ["React", "API Integration", "Clean Code"],
      github: "#",
      demo: "#"
    },
    {
      title: "Todo App",
      desc: "A daily task management application with add, delete, and edit functionality. Features data persistence and effective React state management.",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1472&auto=format&fit=crop",
      tech: ["React", "State Management", "Local Storage"],
      github: "#",
      demo: "#"
    },
    {
      title: "Personal Portfolio",
      desc: "A fast, responsive, and beautiful personal website to showcase work and skills. Built with modern UI patterns and deep dark mode.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1470&auto=format&fit=crop",
      tech: ["React", "Vite", "Vanilla CSS"],
      github: "#",
      demo: "#"
    }
  ];

  return (
    <section id="projects">
      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-grid">
        {projects.map((proj, idx) => (
          <div key={idx} className="project-card">
            <div className="project-image">
              <img src={proj.image} alt={proj.title} />
            </div>
            <div className="project-content">
              <h3 className="project-title">{proj.title}</h3>
              <p className="project-desc">{proj.desc}</p>
              <div className="project-tech">
                {proj.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={proj.github} className="btn-outline" style={{ padding: '8px 16px', borderRadius: '4px', fontSize: '14px' }}>
                  <Github size={16} /> Code
                </a>
                <a href={proj.demo} className="btn" style={{ padding: '8px 16px', borderRadius: '4px', fontSize: '14px' }}>
                  <ExternalLink size={16} /> Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
