import React, { useState } from 'react';
import './ApplicantsManagement.css';
import { 
    ArrowLeft, 
    Search, 
    Filter, 
    Eye,
    CheckCircle2,
    XCircle,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Clock,
    User,
    Calendar,
    Building2,
    Mail,
    Phone,
    Plus,
    Check
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ApplicantsManagement = () => {
    const navigate = useNavigate();
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isInvitationOpen, setIsInvitationOpen] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [isSuccessOverlayOpen, setIsSuccessOverlayOpen] = useState(false);
    const [selectedApplicant, setSelectedApplicant] = useState(null);

    const applicants = [
        { id: 1, reqStatus: 'Recent', name: 'Sarah Johnson', facility: 'St. Mary\'s Hospital', dept: 'RN', date: '2026-02-15', scheduled: '07:00 AM - 03:00 PM', status: 'Pending' },
        { id: 2, reqStatus: '1h ago', name: 'Lisa Anderson', facility: 'St. Mary\'s Hospital', dept: 'RN', date: '2024-10-14', scheduled: '08:00 AM - 04:00 PM', status: 'Pending' },
        { id: 3, reqStatus: '2d ago', name: 'Michael Chen', facility: 'General Medical', dept: 'PN', date: '2024-10-11', scheduled: '08:00 AM - 04:00 PM', status: 'Pending' },
        { id: 4, reqStatus: '1y ago', name: 'Emma Davis', facility: 'City Hospital', dept: 'ACLS', date: '2024-10-12', scheduled: '02:00 PM - 10:00 PM', status: 'Pending' },
        { id: 5, reqStatus: '1y ago', name: 'James Wilson', facility: 'County Hospital', dept: 'BLS', date: '2024-10-13', scheduled: '10:00 PM - 06:00 AM', status: 'Pending', highlight: true },
        { id: 6, reqStatus: '2d ago', name: 'David Martinez', facility: 'Care Home Plus', dept: 'PN', date: '2024-10-09', scheduled: '08:00 AM - 04:00 PM', status: 'Approved' },
        { id: 7, reqStatus: '2d ago', name: 'Robert Taylor', facility: 'General Medical', dept: 'RN', date: '2024-10-08', scheduled: '12:00 PM - 08:00 PM', status: 'Rejected' },
    ];

    const showSuccess = (msg) => {
        setSuccessMessage(msg);
        setIsSuccessOverlayOpen(true);
        setTimeout(() => setIsSuccessOverlayOpen(false), 2000);
    };

    const handleViewDetail = (app) => {
        setSelectedApplicant(app);
        setIsDetailModalOpen(true);
    };

    const handleSendInvitation = (e) => {
        e.preventDefault();
        setIsInvitationOpen(false);
        setIsDetailModalOpen(false);
        showSuccess('Shift Invitation Sent.');
    };

    return (
        <div className="am-page-wrapper">
            <header className="am-dashboard-header">
                <div className="am-header-info">
                    <h1>Shift Management</h1>
                    <p>Manage your facility Shift operations</p>
                </div>
                <div className="am-header-actions">
                    <button className="am-go-back-btn" onClick={() => navigate('/facility/shifts-status')}><ArrowLeft size={16} /> Go Back</button>
                </div>
            </header>

            <div className="am-content-wrapper">
                <div className="am-header-box">
                    <div className="am-box-left">
                        <h2>Applicants</h2>
                        <p>Manage and handle requests made by professionals</p>
                    </div>

                    <div className="am-filter-row">
                        <div className="am-search-box-wide">
                            <Search size={18} color="#64748b" />
                            <input type="text" placeholder="Search by facility name, role, or specialization..." />
                        </div>
                        <button className="am-btn-filter-dark">
                            <Filter size={16} /> Filter
                        </button>
                    </div>
                </div>

                <div className="am-table-container">
                    <h3>Applicants Requests</h3>
                    <div className="am-table-responsive">
                        <table className="am-table">
                            <thead>
                                <tr>
                                    <th>Req Status</th>
                                    <th>Staff Name</th>
                                    <th>Facility</th>
                                    <th>Department</th>
                                    <th>Shift Date</th>
                                    <th>Scheduled</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {applicants.map(app => (
                                    <tr key={app.id} className={app.highlight ? 'am-row-highlight' : ''}>
                                        <td><span className="am-req-status-badge">{app.reqStatus}</span></td>
                                        <td className="am-strong-text">{app.name}</td>
                                        <td>{app.facility}</td>
                                        <td><span className="am-dept-tag-light">{app.dept}</span></td>
                                        <td>{app.date}</td>
                                        <td>
                                            <div className="am-scheduled-cell">
                                                <span>{app.scheduled}</span>
                                                <small>8h Shift</small>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`am-status-badge ${app.status.toLowerCase()}`}>
                                                {app.status === 'Pending' && <Clock size={12} />}
                                                {app.status === 'Approved' && <CheckCircle2 size={12} />}
                                                {app.status === 'Rejected' && <XCircle size={12} />}
                                                {app.status}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="am-action-btns-cell">
                                                <button className="am-btn-action-view" onClick={() => handleViewDetail(app)}><Eye size={16} /></button>
                                                {app.status === 'Pending' && (
                                                    <>
                                                        <button className="am-btn-action-approve"><CheckCircle2 size={16} strokeWidth={3} /></button>
                                                        <button className="am-btn-action-reject"><XCircle size={16} strokeWidth={3} /></button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="am-table-footer-pagination">
                        <div className="am-rows-per-page">
                            <span>Rows per page</span>
                            <div className="am-select-box-mini">10</div>
                            <span className="am-total-count">of 140 rows</span>
                        </div>
                        <div className="am-pagination">
                            <button className="am-page-btn"><ChevronsLeft size={16} /></button>
                            <button className="am-page-btn"><ChevronLeft size={16} /></button>
                            <button className="am-page-btn am-active">1</button>
                            <button className="am-page-btn">2</button>
                            <button className="am-page-btn">3</button>
                            <span className="am-page-dots">...</span>
                            <button className="am-page-btn">10</button>
                            <button className="am-page-btn"><ChevronRight size={16} /></button>
                            <button className="am-page-btn"><ChevronsRight size={16} /></button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Applicant Detail Modal */}
            {isDetailModalOpen && (
                <div className="am-modal-overlay">
                    <div className="am-detail-modal">
                        <button className="am-modal-close-obj" onClick={() => setIsDetailModalOpen(false)}>Close</button>
                        
                        <div className="am-profile-header">
                            <div className="am-avatar-circle-blue">S</div>
                            <div className="am-profile-main-info">
                                <h2>Sarah Johnson</h2>
                                <p className="am-profile-role">RN</p>
                                <div className="am-rating-row">
                                    <span className="am-star-icon">★</span>
                                    <span>4.9 / 5.0 • 8 years experience</span>
                                </div>
                            </div>
                            <div className="am-status-fixed">
                                <span className="am-status-badge pending">Pending</span>
                            </div>
                        </div>

                        <div className="am-info-boxes">
                            <div className="am-info-box-light blue">
                                <div className="am-info-box-inner">
                                    <label>Shift Date & Time</label>
                                    <div className="am-box-content">
                                        <Calendar size={18} color="#003366" />
                                        <span>Feb 10, 2026</span>
                                    </div>
                                    <p>Day Shift: 7:00 AM - 3:00 PM</p>
                                </div>
                            </div>
                            <div className="am-info-box-light purple">
                                <div className="am-info-box-inner">
                                    <label>Department</label>
                                    <div className="am-box-content">
                                        <Building2 size={18} color="#6b21a8" />
                                        <span>Emergency</span>
                                    </div>
                                    <p>Requested: Feb 9, 2026</p>
                                </div>
                            </div>
                        </div>

                        <div className="am-certifications-section">
                            <label>Certifications</label>
                            <div className="am-cert-tags-row">
                                <span className="am-cert-tag-blue">RN</span>
                                <span className="am-cert-tag-blue">ACLS</span>
                                <span className="am-cert-tag-blue">BLS</span>
                                <span className="am-cert-tag-blue">PALS</span>
                                <span className="am-cert-tag-blue">Pediatric Certified</span>
                            </div>
                        </div>

                        <div className="am-professional-message-box">
                            <div className="am-message-bubble">
                                <label className="am-prof-msg-label">Professional's Message:</label>
                                <p>I have extensive pediatric experience and am familiar with your facility's protocols. I've worked at Memorial Hospital before and received excellent feedback.</p>
                            </div>
                        </div>

                        <button className="am-btn-custom-invite-orange" onClick={() => setIsInvitationOpen(true)}>
                            <Mail size={18} /> Custom Shift Invitation
                        </button>

                        <div className="am-evaluation-actions">
                            <button className="am-btn-accept-green"><CheckCircle2 size={18} /> Accept Request</button>
                            <button className="am-btn-reject-outline"><XCircle size={18} /> Reject</button>
                            <button className="am-btn-contact-simple"><Mail size={18} /> Contact</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Custom Invitation Modal */}
            {isInvitationOpen && (
                <div className="am-modal-overlay">
                    <div className="am-invitation-modal">
                        <header className="am-inv-header">
                            <div>
                                <h2>Custom Shift Invitation</h2>
                                <p>Send custom shift invitation to the professional.</p>
                            </div>
                            <button className="am-inv-close" onClick={() => setIsInvitationOpen(false)}><XCircle size={24} color="#64748b" strokeWidth={1} /></button>
                        </header>

                        <div className="am-inv-form">
                            <div className="am-form-group">
                                <label>Shift Date *</label>
                                <div className="am-input-with-icon">
                                    <Calendar size={18} color="#64748b" />
                                    <input type="text" defaultValue="Tuesday, February 10, 2026" readOnly />
                                </div>
                            </div>
                            <div className="am-form-group">
                                <label>Department *</label>
                                <select className="am-select">
                                    <option>Emergency Department</option>
                                </select>
                            </div>
                            <div className="am-form-group">
                                <label>Status</label>
                                <select className="am-select">
                                    <option>Open</option>
                                </select>
                            </div>

                            <label className="am-section-title">Shift Requirements *</label>
                            
                            <div className="am-req-block">
                                <div className="am-req-top">
                                    <h3>Shift 1</h3>
                                </div>
                                <div className="am-req-grid">
                                    <div className="am-form-group">
                                        <label>Role</label>
                                        <select className="am-select"><option>Registered Nurse (RN)</option></select>
                                    </div>
                                    <div className="am-form-group">
                                        <label>Shift Type</label>
                                        <select className="am-select"><option>Day Shift (7AM - 3PM)</option></select>
                                    </div>
                                    <div className="am-form-group">
                                        <label>Facility</label>
                                        <input type="text" className="am-input" defaultValue="St. Mary's Hospital" />
                                    </div>
                                    <div className="am-form-group">
                                        <label>Priority Level</label>
                                        <select className="am-select"><option>Normal</option></select>
                                    </div>
                                    <div className="am-form-group">
                                        <label>Number of Staff Needed</label>
                                        <input type="number" className="am-input" defaultValue="1" />
                                    </div>
                                    <div className="am-form-group am-full-width">
                                        <label><span className="am-orange-text">$</span> Hourly Rate (Payout) *</label>
                                        <div className="am-currency-input-wrapper">
                                            <span className="am-currency-symbol">$</span>
                                            <input type="text" className="am-currency-input" defaultValue="40" />
                                            <span className="am-currency-unit">/hour</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="am-form-group am-special-note">
                                <label>Special Note</label>
                                <textarea className="am-textarea" placeholder="Any additional information or special circumstances..."></textarea>
                            </div>

                            <div className="am-inv-footer">
                                <button className="am-btn-inv-cancel" onClick={() => setIsInvitationOpen(false)}>Cancel</button>
                                <button className="am-btn-inv-send" onClick={handleSendInvitation}>Send Invitation</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Success Confetti Modal Overlay */}
            {isSuccessOverlayOpen && (
                <div className="am-modal-overlay">
                    <div className="am-success-modal">
                        <div className="am-check-wrapper">
                            <div className="am-confetti">
                                <div className="am-particle am-p1"></div>
                                <div className="am-particle am-p2"></div>
                                <div className="am-particle am-p3"></div>
                                <div className="am-particle am-p4"></div>
                                <div className="am-particle am-p5"></div>
                                <div className="am-particle am-p6"></div>
                                <div className="am-particle am-p7"></div>
                                <div className="am-particle am-p8"></div>
                            </div>
                            <div className="am-check-circle">
                                <Check size={36} strokeWidth={4} color="white" />
                            </div>
                        </div>
                        <h2 className="am-success-message">{successMessage.split('\\n').map((line, i) => <React.Fragment key={i}>{line}<br/></React.Fragment>)}</h2>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ApplicantsManagement;
