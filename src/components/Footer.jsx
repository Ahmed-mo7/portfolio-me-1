import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer>
      <div className="footer-social">
        <a href="https://github.com" target="_blank" rel="noreferrer" className="social-icon">
          <Github />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon">
          <Linkedin />
        </a>
        <a href="mailto:ahmedlo1012003@gmail.com" className="social-icon">
          <Mail />
        </a>
      </div>
      <p>&copy; {new Date().getFullYear()} Ahmed Lotfy. All rights reserved.</p>
      <p style={{ marginTop: '10px', fontSize: '0.8rem', opacity: 0.7 }}>Frontend Developer specialized in React</p>
    </footer>
  );
};

export default Footer;
