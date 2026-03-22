import React from 'react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import heroImg from '../assets/pho.jpeg';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>

      <div className="hero-grid">
        <div className="hero-content">
          <span className="hero-badge">React Specialist ✨</span>
          <h1 className="hero-title">
            Hi, I am <span>Ahmed Lotfy</span>
            <br />Frontend Developer
          </h1>
          <p className="hero-subtitle">
            I don't just write code—I care about user experience and strive to build fast, intuitive modern web applications.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn">
              View My Work <ArrowRight size={18} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '5px' }} />
            </a>
            <a href="#contact" className="btn btn-outline">Let's Talk</a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-wrapper glass">
            <img src={heroImg} alt="Ahmed Lotfy" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
