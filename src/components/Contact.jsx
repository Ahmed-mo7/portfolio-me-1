import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact">
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-container glass">
        <div className="contact-info">
          <h3>Let's talk about everything!</h3>
          <p>Don't like forms? Send me an email. 👋</p>
          
          <div className="contact-methods">
            <div className="contact-method">
              <div className="contact-icon"><Mail /></div>
              <div className="contact-details">
                <h4>Email</h4>
                <span>ahmedlo1012003@gmail.com</span>
              </div>
            </div>
            <div className="contact-method">
              <div className="contact-icon"><Phone /></div>
              <div className="contact-details">
                <h4>Phone</h4>
                <span>+20 102 285 9630</span>
              </div>
            </div>
            <div className="contact-method">
              <div className="contact-icon"><MapPin /></div>
              <div className="contact-details">
                <h4>Location</h4>
                <span>Egypt</span>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" className="form-control" placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" className="form-control" placeholder="john@example.com" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" className="form-control" placeholder="How can I help you?"></textarea>
          </div>
          <button type="submit" className="btn" style={{marginTop: '10px'}}>
            Send Message <Send size={18} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '5px' }} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
