import React, { useState } from 'react';
import './AssignedProfessionals.css';
import { 
    Search, 
    Filter, 
    LogOut, 
    Mail, 
    UserPlus, 
    User,
    Star,
    MapPin,
    X,
    Award,
    Calendar,
    CheckCircle2,
    Check,
    XCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AssignedProfessionals = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('All');
    const [isInvitationOpen, setIsInvitationOpen] = useState(false);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [selectedProfessional, setSelectedProfessional] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');
    const [isSuccessOverlayOpen, setIsSuccessOverlayOpen] = useState(false);
    
    const professionals = [
        {
            id: 1,
            initials: 'S',
            color: '#3b82f6',
            name: 'Sarah Johnson',
            role: 'Registered Nurse',
            location: 'Los Angeles, CA',
            specialization: 'Emergency Care',
            rating: '4.9',
            certs: ['RN', 'ACLS', 'BLS', 'PALS'],
            nextShift: 'Feb 10, 2026 - Day Shift (7:00 AM - 3:00 PM)',
            completed: 127,
            status: 'active',
            reliability: '98%',
            satisfaction: '96%',
            skillLevel: 'Expert',
            skillPct: '100%'
        },
        {
            id: 2,
            initials: 'M',
            color: '#003366',
            name: 'Amanda David',
            role: 'Licensed Practical Nurse',
            location: 'Los Angeles, CA',
            specialization: 'Medical-Surgical',
            rating: '4.8',
            certs: ['LPN', 'BLS', 'IV Therapy'],
            nextShift: 'Feb 9, 2026 - Night Shift (11:00 PM - 7:00 AM)',
            completed: 94,
            status: 'active',
            reliability: '95%',
            satisfaction: '98%',
            skillLevel: 'Expert',
            skillPct: '100%'
        },
        {
            id: 3,
            initials: 'E',
            color: '#003366',
            name: 'Emily Davis',
            role: 'Certified Nursing Assistant',
            location: 'Los Angeles, CA',
            specialization: 'Geriatric Care',
            rating: '4.7',
            certs: ['CNA', 'BLS', 'Dementia Care'],
            nextShift: 'Feb 10, 2026 - Day Shift (7:00 AM - 3:00 PM)',
            completed: 156,
            status: 'Working',
            reliability: '92%',
            satisfaction: '90%',
            skillLevel: 'Advanced',
            skillPct: '80%'
        }
    ];

    const showSuccess = (msg) => {
        setSuccessMessage(msg);
        setIsSuccessOverlayOpen(true);
        setTimeout(() => setIsSuccessOverlayOpen(false), 2000);
    };

    const handleSendInvitation = (e) => {
        e.preventDefault();
        setIsInvitationOpen(false);
        showSuccess('Shift Invitation Sent.');
    };

    const openDetails = (pro) => {
        setSelectedProfessional(pro);
        setIsDetailsModalOpen(true);
    };

    return (
        <div className="ap-container">
            <header className="ap-header">
                <div className="ap-header-left">
                    <h1>Assigned Professionals</h1>
                    <p>Manage your facility operations</p>
                </div>
                <button className="ap-exit-btn" onClick={() => navigate('/facility/dashboard')}>
                    <LogOut size={16} /> Exit Portal
                </button>
            </header>

            <div className="ap-main-card">
                <div className="ap-card-top-row">
                    <div className="ap-title-block">
                        <h2>Assigned Professionals</h2>
                        <p>Manage and communicate with your healthcare staff</p>
                    </div>
                    <button className="ap-applicants-btn" onClick={() => navigate('/facility/applicants')}>
                        <span className="ap-applicants-icon-wrapper">
                            <UserPlus size={16} strokeWidth={2.5} />
                        </span>
                        Applicants
                        <span className="ap-badge-red">3</span>
                    </button>
                </div>

                <div className="ap-search-filter-row">
                    <div className="ap-search-box">
                        <Search size={18} color="#64748b" />
                        <input type="text" placeholder="Search by name, role, or specialization..." />
                    </div>
                    <button className="ap-filter-btn">
                        <Filter size={18} /> Filter
                    </button>
                </div>

                <div className="ap-tabs-segment">
                    <button 
                        className={`ap-tab ${activeTab === 'All' ? 'active' : ''}`}
                        onClick={() => setActiveTab('All')}
                    >All</button>
                    <button 
                        className={`ap-tab ${activeTab === 'Active' ? 'active' : ''}`}
                        onClick={() => setActiveTab('Active')}
                    >Active</button>
                    <button 
                        className={`ap-tab ${activeTab === 'Working' ? 'active' : ''}`}
                        onClick={() => setActiveTab('Working')}
                    >Working</button>
                </div>

                <div className="ap-pro-list">
                    {professionals.map(pro => (
                        <div key={pro.id} className="ap-pro-card">
                            <div className="ap-pro-top">
                                <div className="ap-pro-identity">
                                    <div className="ap-avatar" style={{ backgroundColor: '#003366' }}>
                                        {pro.initials}
                                    </div>
                                    <div className="ap-pro-namebox">
                                        <h3>{pro.name}</h3>
                                        <p className="ap-pro-role">{pro.role}</p>
                                        <p className="ap-pro-loc"><MapPin size={14} /> {pro.location}</p>
                                    </div>
                                </div>
                                <div className={`ap-status-badge ${pro.status.toLowerCase()}`}>
                                    {pro.status}
                                </div>
                            </div>

                            <div className="ap-pro-mid">
                                <div className="ap-mid-col">
                                    <div className="ap-mid-item">
                                        <label>Specialization</label>
                                        <strong>{pro.specialization}</strong>
                                    </div>
                                    <div className="ap-mid-item ap-spacing-top">
                                        <label>Rating</label>
                                        <div className="ap-rating">
                                            <Star size={16} fill="#f59e0b" color="#f59e0b" />
                                            <strong>{pro.rating} / 5.0</strong>
                                        </div>
                                    </div>
                                </div>
                                <div className="ap-mid-col">
                                    <div className="ap-mid-item">
                                        <label>Next Shift</label>
                                        <strong>{pro.nextShift}</strong>
                                    </div>
                                    <div className="ap-mid-item ap-spacing-top">
                                        <label>Shifts Completed</label>
                                        <strong>{pro.completed < 10 ? `0${pro.completed}` : pro.completed}</strong>
                                    </div>
                                </div>
                            </div>

                            <div className="ap-pro-bottom">
                                <div className="ap-certs-section">
                                    <label>Certifications</label>
                                    <div className="ap-certs-list">
                                        {pro.certs.map(cert => (
                                            <span key={cert} className="ap-cert-pill">{cert}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="ap-action-buttons">
                                    <button className="ap-btn-blue" onClick={() => openDetails(pro)}><User size={16} /> View Details</button>
                                    <button className="ap-btn-white"><Mail size={16} /> Contact</button>
                                    <button className="ap-btn-orange" onClick={() => setIsInvitationOpen(true)}>
                                        <Mail size={16} /> Invite Professional
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Professional Details Modal */}
            {isDetailsModalOpen && selectedProfessional && (
                <div className="ap-modal-overlay">
                    <div className="ap-details-modal">
                        <header className="ap-inv-header">
                            <div>
                                <h2>Professional Details</h2>
                                <p>Complete profile information for {selectedProfessional.name}</p>
                            </div>
                            <button className="ap-inv-close" onClick={() => setIsDetailsModalOpen(false)}>
                                <X size={20} color="#64748b" />
                            </button>
                        </header>

                        <div className="ap-details-hero">
                            <div className="ap-details-avatar" style={{ backgroundColor: selectedProfessional.color }}>
                                {selectedProfessional.initials}
                            </div>
                            <div className="ap-details-hero-info">
                                <h3>{selectedProfessional.name}</h3>
                                <p>{selectedProfessional.role}</p>
                                <div className="ap-details-rating-badge">
                                    <Award size={14} />
                                    <span>{selectedProfessional.rating} / 5.0 Rating</span>
                                </div>
                            </div>
                        </div>

                        <div className="ap-details-section">
                            <h4 className="ap-section-title-sm">Professional Information</h4>
                            <div className="ap-info-grid">
                                <div className="ap-info-box">
                                    <label>Specialization</label>
                                    <strong>{selectedProfessional.specialization}</strong>
                                </div>
                                <div className="ap-info-box">
                                    <label>Location</label>
                                    <strong>{selectedProfessional.location}</strong>
                                </div>
                                <div className="ap-info-box">
                                    <label>Shifts Completed</label>
                                    <strong>{selectedProfessional.completed}</strong>
                                </div>
                                <div className="ap-info-box">
                                    <label>Status</label>
                                    <span className={`ap-status-badge ${selectedProfessional.status.toLowerCase()}`}>
                                        {selectedProfessional.status}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="ap-details-section">
                            <h4 className="ap-section-title-sm">Certifications & Licenses</h4>
                            <div className="ap-certs-list">
                                {selectedProfessional.certs.map(cert => (
                                    <span key={cert} className="ap-cert-pill">{cert}</span>
                                ))}
                            </div>
                        </div>

                        <div className="ap-details-section">
                            <h4 className="ap-section-title-sm">Performance Metrics</h4>
                            <div className="ap-metric-row">
                                <div className="ap-metric-labels">
                                    <span>Reliability</span>
                                    <span className="ap-metric-val dark-blue">{selectedProfessional.reliability}</span>
                                </div>
                                <div className="ap-progress-track">
                                    <div className="ap-progress-fill dark-blue" style={{width: selectedProfessional.reliability}}></div>
                                </div>
                            </div>
                            <div className="ap-metric-row">
                                <div className="ap-metric-labels">
                                    <span>Patient Satisfaction</span>
                                    <span className="ap-metric-val green">{selectedProfessional.satisfaction}</span>
                                </div>
                                <div className="ap-progress-track">
                                    <div className="ap-progress-fill green" style={{width: selectedProfessional.satisfaction}}></div>
                                </div>
                            </div>
                            <div className="ap-metric-row">
                                <div className="ap-metric-labels">
                                    <span>Skill Level</span>
                                    <span className="ap-metric-val orange">{selectedProfessional.skillLevel}</span>
                                </div>
                                <div className="ap-progress-track">
                                    <div className="ap-progress-fill orange" style={{width: selectedProfessional.skillPct}}></div>
                                </div>
                            </div>
                        </div>

                        <div className="ap-details-next-shift">
                            <label>Next Scheduled Shift</label>
                            <p>{selectedProfessional.nextShift}</p>
                        </div>

                        <div className="ap-details-footer">
                            <button className="ap-btn-inv-cancel" onClick={() => setIsDetailsModalOpen(false)}>Close</button>
                            <button className="ap-btn-inv-send">Contact Professional</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Custom Invitation Modal */}
            {isInvitationOpen && (
                <div className="ap-modal-overlay">
                    <div className="ap-invitation-modal">
                        <header className="ap-inv-header">
                            <div>
                                <h2>Custom Shift Invitation</h2>
                                <p>Send custom shift invitation to the professional.</p>
                            </div>
                            <button className="ap-inv-close" onClick={() => setIsInvitationOpen(false)}>
                                <X size={20} color="#64748b" />
                            </button>
                        </header>

                        <div className="ap-inv-form">
                            <div className="ap-form-group">
                                <label>Shift Date *</label>
                                <div className="ap-input-with-icon">
                                    <Calendar size={18} color="#64748b" />
                                    <input type="text" defaultValue="Tuesday, February 10, 2026" readOnly />
                                </div>
                            </div>
                            <div className="ap-form-group">
                                <label>Department *</label>
                                <select className="ap-select">
                                    <option>Emergency Department</option>
                                </select>
                            </div>
                            <div className="ap-form-group">
                                <label>Status</label>
                                <select className="ap-select">
                                    <option>Open</option>
                                </select>
                            </div>

                            <label className="ap-section-title">Shift Requirements *</label>
                            
                            <div className="ap-req-block">
                                <div className="ap-req-top">
                                    <h3>Shift 1</h3>
                                </div>
                                <div className="ap-req-grid">
                                    <div className="ap-form-group">
                                        <label>Role</label>
                                        <select className="ap-select"><option>Registered Nurse (RN)</option></select>
                                    </div>
                                    <div className="ap-form-group">
                                        <label>Shift Type</label>
                                        <select className="ap-select"><option>Day Shift (7AM - 3PM)</option></select>
                                    </div>
                                    <div className="ap-form-group">
                                        <label>Facility</label>
                                        <input type="text" className="ap-input" defaultValue="St. Mary's Hospital" />
                                    </div>
                                    <div className="ap-form-group">
                                        <label>Priority Level</label>
                                        <select className="ap-select"><option>Normal</option></select>
                                    </div>
                                    <div className="ap-form-group">
                                        <label>Number of Staff Needed</label>
                                        <input type="number" className="ap-input" defaultValue="1" />
                                    </div>
                                    <div className="ap-form-group ap-full-width">
                                        <label><span className="ap-orange-text">$</span> Hourly Rate (Payout) *</label>
                                        <div className="ap-currency-input-wrapper">
                                            <span className="ap-currency-symbol">$</span>
                                            <input type="text" className="ap-currency-input" defaultValue="40" />
                                            <span className="ap-currency-unit">/hour</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="ap-form-group ap-special-note">
                                <label>Special Note</label>
                                <textarea className="ap-textarea" placeholder="Any additional information or special circumstances..."></textarea>
                            </div>

                            <div className="ap-inv-footer">
                                <button className="ap-btn-inv-cancel" onClick={() => setIsInvitationOpen(false)}>Cancel</button>
                                <button className="ap-btn-inv-send" onClick={handleSendInvitation}>Send Invitation</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Success Confetti Modal Overlay */}
            {isSuccessOverlayOpen && (
                <div className="ap-modal-overlay">
                    <div className="ap-success-modal">
                        <div className="ap-check-wrapper">
                            <div className="ap-confetti">
                                <div className="ap-particle ap-p1"></div>
                                <div className="ap-particle ap-p2"></div>
                                <div className="ap-particle ap-p3"></div>
                                <div className="ap-particle ap-p4"></div>
                                <div className="ap-particle ap-p5"></div>
                                <div className="ap-particle ap-p6"></div>
                                <div className="ap-particle ap-p7"></div>
                                <div className="ap-particle ap-p8"></div>
                            </div>
                            <div className="ap-check-circle">
                                <Check size={36} strokeWidth={4} color="white" />
                            </div>
                        </div>
                        <h2 className="ap-success-message">{successMessage}</h2>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AssignedProfessionals;
