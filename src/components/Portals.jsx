import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, User, ArrowRight, FileText, Clock } from 'lucide-react';
import './Portals.css';

const Portals = () => {
  const navigate = useNavigate();

  const identicalFeatures = [
    { text: "Post and manage shifts", icon: <FileText size={14} /> },
    { text: "Approve timesheets & manage billing", icon: <Clock size={14} /> },
    { text: "View invoices & communicate with staff", icon: <FileText size={14} /> }
  ];

  return (
    <div className="portals-page-wrapper">
      <div className="portals-content-container container">
        
        {/* Massive Top Hero */}
        <div className="portals-hero-header">
          <h1 className="hero-massive-title">PORTAL ACCESS</h1>
          <h2 className="hero-sub-title">Access EDM Portals</h2>
          <p className="hero-desc">Choose your portal to manage shifts, timesheets, credentials, and more</p>
        </div>

        {/* Admin Section */}
        <div className="portal-section">
          <div className="badge light-blue-badge">PORTAL</div>
          <h3 className="section-title">Admin Eternal</h3>
          <p className="section-desc">How technology is changing the way nurses find work and facilities manage shifts.</p>
          
          <div className="admin-card-wrapper">
            <div className="portal-card-premium">
              <div className="portal-card-header">
                <div className="portal-icon-box dark-blue">
                  <span className="admin-e-icon">E</span>
                </div>
                <div className="portal-header-text">
                  <h4 className="portal-name">Admin Portal</h4>
                  <p className="portal-description">Manage the EDM internal</p>
                </div>
              </div>
              
              <ul className="portal-feature-list">
                {identicalFeatures.map((feature, i) => (
                  <li key={i}>
                    <span className="feature-icon-circle dark-blue-circle">
                      {feature.icon}
                    </span>
                    {feature.text}
                  </li>
                ))}
              </ul>

              <button 
                className="portal-access-btn dark-blue-btn" 
                onClick={() => navigate('/admin/auth')}
              >
                Access Facility Portal &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Public Portals Section */}
        <div className="portal-section">
          <div className="badge light-blue-badge">PORTAL</div>
          <h3 className="section-title">Facility and Professional Portal Access</h3>
          <p className="section-desc">How technology is changing the way nurses find work and facilities manage shifts.</p>
          
          <div className="public-cards-wrapper grid-2">
            {/* Facility Card */}
            <div className="portal-card-premium">
              <div className="portal-card-header">
                <div className="portal-icon-box blue">
                  <Building2 size={24} color="white" />
                </div>
                <div className="portal-header-text">
                  <h4 className="portal-name">Facility Portal</h4>
                  <p className="portal-description">
                    Manage your healthcare facility's staffing needs, view assigned professionals, approve timesheets, and handle billing.
                  </p>
                </div>
              </div>
              
              <ul className="portal-feature-list">
                {identicalFeatures.map((feature, i) => (
                  <li key={i}>
                    <span className="feature-icon-circle dark-blue-circle">
                      {feature.icon}
                    </span>
                    {feature.text}
                  </li>
                ))}
              </ul>

              <button 
                className="portal-access-btn dark-blue-btn" 
                onClick={() => navigate('/facility/auth')}
              >
                Access Facility Portal &rarr;
              </button>
            </div>

            {/* Professional Card */}
            <div className="portal-card-premium">
              <div className="portal-card-header">
                <div className="portal-icon-box orange">
                  <User size={24} color="white" />
                </div>
                <div className="portal-header-text">
                  <h4 className="portal-name">Professional Portal</h4>
                  <p className="portal-description">
                    Manage your profile, credentials, assignments, and timesheets. Stay updated with upcoming shifts and notifications.
                  </p>
                </div>
              </div>
              
              <ul className="portal-feature-list">
                {identicalFeatures.map((feature, i) => (
                  <li key={i}>
                    <span className="feature-icon-circle dark-blue-circle">
                      {feature.icon}
                    </span>
                    {feature.text}
                  </li>
                ))}
              </ul>

              <button 
                className="portal-access-btn dark-blue-btn" 
                onClick={() => navigate('/professional/auth')}
              >
                Access Facility Portal &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Support Section */}
        <div className="support-section-wrapper">
          <div className="support-card-outlined">
            <h4 className="support-title">Need Help?</h4>
            <p className="support-desc">If you're having trouble accessing your portal or need assistance, please contact our support team.</p>
            <button className="contact-support-btn">Contact Support</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Portals;
