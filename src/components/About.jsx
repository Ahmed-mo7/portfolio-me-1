import React from 'react';

const About = () => {
  return (
    <section id="about">
      <h2 className="section-title">About Me</h2>
      <div className="about-grid">
        <div className="about-image">
          <img 
            src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1470&auto=format&fit=crop" 
            alt="Coding Workspace" 
          />
        </div>
        <div className="about-text">
          <p>
            I am a Frontend Developer specialized in React, passionate about building modern, fast, and user-friendly interfaces.
            I focus on turning designs into interactive applications using the latest tools, paying close attention to details and writing clean, maintainable code.
          </p>
          <p>
            My goal is to work in a professional environment where I can further develop my React skills and contribute to building real-world applications that benefit users. Continuously learning new technologies is part of my daily routine to stay up-to-date with the industry.
          </p>
          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-num">Self</div>
              <div>Taught Developer</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">100%</div>
              <div>Clean Code</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
