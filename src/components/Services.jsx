import React, { useState } from 'react';
import './Services.css';

const Services = () => {
  const [showAll, setShowAll] = useState(false);
  const [activeService, setActiveService] = useState('Registered Nurses (RNs)');

  const services = [
    { title: 'Registered Nurses (RNs)', letter: 'R', color: '#3B82F6' },
    { title: 'Licensed Practical Nurses (LPNs)', letter: 'L', color: '#10B981' },
    { title: 'Certified Nursing Assistants (CNAs)', letter: 'C', color: '#6366F1' },
    { title: 'Physicians & Medical Doctors', letter: 'P', color: '#A855F7' },
    { title: 'Allied Techs & Direct Care', letter: 'A', color: '#EC4899' },
    { title: 'Allied Health Professionals', letter: 'A', color: '#F97316' },
  ];

  const testimonials = [
    {
      text: "EDM Solutions helped us fill a critical nurse vacancy within 24 hours. Professional, reliable, and caring.",
      author: "Sarah Jenkins",
      title: "Nursing Director",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      text: "Our long-term care facility has relied on EDM for years. Their CNAs and Med Techs are top quality.",
      author: "Mark Thompson",
      title: "HR Manager",
      letter: "M",
      color: "#F6AD55"
    }
  ];

  return (
    <div className="services-page">
      <div className="services-header-top container">
        <div className="badge light-blue-badge">Services</div>
        <h2 className="main-title">Our Services</h2>
        <p className="main-subtitle">
          Comprehensive staffing solutions tailored to the unique needs of healthcare facilities.
        </p>
      </div>

      {!showAll ? (
        <div className="services-split-grid container">
          {/* Left Section: Facilities */}
          <div className="facilities-section split-left">
            <div className="badge light-orange-badge">Our Services</div>
            <h2 className="column-title">Facilities</h2>
            
            <div className="facility-grid split-grid">
              {services.map((service, index) => (
                <div key={index} className="facility-card">
                  <div className="facility-icon" style={{ backgroundColor: service.color }}>
                    {service.letter}
                  </div>
                  <div className="facility-info">
                    <h4 className="facility-name">{service.title}</h4>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="view-all-btn" onClick={() => setShowAll(true)}>
              View All Services
            </button>
          </div>

          {/* Right Section: Testimonials */}
          <div className="testimonials-section">
            <div className="badge light-blue-badge">Client Testimonials</div>
            <h2 className="column-title">What They Say</h2>
            
            <div className="testimonial-stack">
              {testimonials.map((t, index) => (
                <div key={index} className="testimonial-mini-card">
                  <div className="quote-icon">"</div>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="testimonial-author-box">
                    {t.image ? (
                      <img src={t.image} alt={t.author} className="author-img" />
                    ) : (
                      <div className="author-letter" style={{ backgroundColor: t.color }}>{t.letter}</div>
                    )}
                    <div className="author-info">
                      <h5 className="author-name">{t.author}</h5>
                      <p className="author-title">{t.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="facilities-section full-width container">
          <div className="badge light-orange-badge">Our Services</div>
          <h2 className="column-title">Facilities</h2>
          
          <div className="facility-grid full-grid">
            {services.map((service, index) => (
              <div 
                key={index} 
                className={`facility-card clickable ${activeService === service.title ? 'active' : ''}`}
                onClick={() => setActiveService(service.title)}
              >
                <div className="facility-icon" style={{ backgroundColor: service.color }}>
                  {service.letter}
                </div>
                <div className="facility-info">
                  <h4 className="facility-name">{service.title}</h4>
                </div>
              </div>
            ))}
          </div>

          {activeService === 'Registered Nurses (RNs)' && (
            <div className="service-details-section">
              <h3 className="details-title">Registered Nurses (RNs)</h3>
              <p className="details-description">
                Registered Nurses (RNs) at EDM Solutions are the cornerstone of our healthcare services, bringing compassion, expertise, and dedication to every patient interaction. With a strong foundation in clinical knowledge and hands-on experience, our RNs provide exceptional care across diverse settings, ensuring safety, comfort, and personalized support. They play a vital role in coordinating treatment plans, educating patients and families, and advocating for holistic wellness. At EDM Solutions, we are proud to highlight the professionalism and commitment of our Registered Nurses, who embody the highest standards of quality care and service.
              </p>
              
              <div className="details-image-wrapper">
                <img 
                  src="/Group 2.png" 
                  alt="Healthcare Professionals team" 
                  className="details-main-image"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Services;

