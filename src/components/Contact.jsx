import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Get in Touch</h2>
        <div className="contact-container">
          <div className="contact-info">
            <h3>Let's Connect</h3>
            <p>I'm currently looking for backend developer roles and interesting projects. Feel free to reach out!</p>
            
            <div className="contact-details">
              <div className="contact-item">
                <Mail size={20} />
                <div>
                  <h4>Email</h4>
                  <a href="mailto:karansingh81744@gmail.com">karansingh81744@gmail.com</a>
                </div>
              </div>
              
              <div className="contact-item">
                <Phone size={20} />
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+919310476127">+91 9310476127</a>
                </div>
              </div>
              
              <div className="contact-item">
                <MapPin size={20} />
                <div>
                  <h4>Location</h4>
                  <p>Noida, India</p>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn">
              <Send size={20} /> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;