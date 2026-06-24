import React, { useState } from 'react';
import './ShiftManagement.css';
import { 
    Calendar, 
    Plus, 
    Eye,
    LogOut,
    CheckCircle2,
    Bell,
    Check
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ShiftManagement = () => {
    const navigate = useNavigate();
    const [isPostedModalOpen, setIsPostedModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isCancelConfirmOpen, setIsCancelConfirmOpen] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [isSuccessOverlayOpen, setIsSuccessOverlayOpen] = useState(false);
    const [modalActionSource, setModalActionSource] = useState(null); // 'cancel' or 'post' or 'edit'

    const shiftStatuses = [
        { id: 2, role: 'RN - Day Shift', date: 'Feb 10, 2026', time: '7AM - 3PM', staff: '1 staff needed', status: 'Cancelled' },
        { id: 3, role: 'RN - Day Shift', date: 'Feb 10, 2026', time: '7AM - 3PM', staff: '1 staff needed', status: 'Filled' },
        { id: 4, role: 'RN - Day Shift', date: 'Feb 10, 2026', time: '7AM - 3PM', staff: '1 staff needed', status: 'Completed' },
    ];

    const showSuccess = (msg) => {
        setSuccessMessage(msg);
        setIsSuccessOverlayOpen(true);
        setTimeout(() => setIsSuccessOverlayOpen(false), 2000);
    };

    const handlePostShift = (e) => {
        e.preventDefault();
        showSuccess('Shift Posted\nSuccessfully');
    };

    const handleCancelClick = () => {
        setIsCancelConfirmOpen(true);
    };

    const handleCancelConfirm = () => {
        setIsCancelConfirmOpen(false);
        setIsPostedModalOpen(false);
        showSuccess('Shift Cancelled\nSuccessfully');
    };

    const handleEditSave = () => {
        setIsEditModalOpen(false);
        setIsPostedModalOpen(false);
        showSuccess('Shift Successfully\nEdited');
    };

    return (
        <div className="sm-container">
            <header className="sm-header">
                <div className="sm-header-info">
                    <h1>Shift Management</h1>
                    <p>Shift lifecycle overview.</p>
                </div>
                <div className="sm-header-actions">
                    <button className="sm-exit-btn">
                        <LogOut size={16} /> Exit Portal
                    </button>
                </div>
            </header>

            <div className="sm-main-grid">
                {/* Left Column: Shift Posting */}
                <div className="sm-posting-column">
                    <div className="sm-card">
                        <div className="sm-card-header">
                            <h2>Shift Posting</h2>
                            <p className="sm-card-desc">Fill out the form below to request healthcare professionals for your facility</p>
                        </div>
                        
                        <form className="sm-post-form" onSubmit={handlePostShift}>
                            <div className="sm-form-group">
                                <label>Shift Date *</label>
                                <div className="sm-input-with-icon">
                                    <Calendar size={18} color="#64748b" />
                                    <input type="text" defaultValue="Tuesday, February 10, 2026" readOnly />
                                </div>
                            </div>

                            <div className="sm-form-group">
                                <label>Department *</label>
                                <select className="sm-select">
                                    <option>Emergency Department</option>
                                    <option>ICU</option>
                                    <option>General Ward</option>
                                </select>
                            </div>

                            <div className="sm-requirements-header">
                                <label>Shift Requirements *</label>
                                <button type="button" className="sm-add-shift-btn">
                                    <Plus size={16} /> Add Shift
                                </button>
                            </div>

                            <div className="sm-req-block">
                                <div className="sm-req-top">
                                    <h3>Shift 1</h3>
                                </div>
                                <div className="sm-req-grid">
                                    <div className="sm-form-group">
                                        <label>Role</label>
                                        <select className="sm-select">
                                            <option>Registered Nurse (RN)</option>
                                            <option>LPN</option>
                                            <option>CNA</option>
                                        </select>
                                    </div>
                                    <div className="sm-form-group">
                                        <label>Shift Type</label>
                                        <select className="sm-select">
                                            <option>Day Shift (7AM - 3PM)</option>
                                            <option>Evening Shift (3PM - 11PM)</option>
                                            <option>Night Shift (11PM - 7AM)</option>
                                        </select>
                                    </div>
                                    <div className="sm-form-group">
                                        <label>Number of Staff Needed</label>
                                        <input type="number" className="sm-input" defaultValue="1" />
                                    </div>
                                    <div className="sm-form-group">
                                        <label>Priority Level</label>
                                        <select className="sm-select">
                                            <option>Normal</option>
                                            <option>High</option>
                                            <option>Urgent</option>
                                        </select>
                                    </div>
                                    <div className="sm-form-group sm-full-width">
                                        <label><span className="sm-orange-text">$</span> Hourly Rate (Payout) *</label>
                                        <div className="sm-currency-input-wrapper">
                                            <span className="sm-currency-symbol">$</span>
                                            <input type="text" className="sm-currency-input" defaultValue="40" />
                                            <span className="sm-currency-unit">/hour</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="sm-form-group sm-special-note">
                                <label>Special Note</label>
                                <textarea className="sm-textarea" placeholder="Any additional information or special circumstances..."></textarea>
                            </div>

                            <div className="sm-form-actions">
                                <button type="submit" className="sm-btn-post">Post Shift</button>
                                <button type="button" className="sm-btn-draft">Save as Draft</button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Right Column: Shift Status */}
                <div className="sm-status-column">
                    <div className="sm-card">
                        <div className="sm-status-header">
                            <h2>Shift Status</h2>
                            <button className="sm-view-all-btn" onClick={() => navigate('/facility/shifts-status')}>
                                <Eye size={14} /> View All Status
                            </button>
                        </div>
                        <p className="sm-recent-label">Recent</p>

                        <div className="sm-status-list">
                            <div className="sm-status-item">
                                <div className="sm-item-top">
                                    <span className="sm-item-role">RN - Day Shift</span>
                                    <div className="sm-badge open">Open</div>
                                </div>
                                <div className="sm-item-details">
                                    <p>Feb 10, 2026</p>
                                    <p>7AM - 3PM</p>
                                </div>
                                <div className="sm-item-bottom">
                                    <span className="sm-item-staff">• 1 staff needed</span>
                                    <button className="sm-item-view-btn" onClick={() => setIsPostedModalOpen(true)}>
                                        <Eye size={14} /> View
                                    </button>
                                </div>
                            </div>
                            {shiftStatuses.map(item => (
                                <div key={item.id} className="sm-status-item">
                                    <div className="sm-item-top">
                                        <span className="sm-item-role">{item.role}</span>
                                        <div className={`sm-badge ${item.status.toLowerCase()}`}>
                                            {item.status}
                                        </div>
                                    </div>
                                    <div className="sm-item-details">
                                        <p>{item.date}</p>
                                        <p>{item.time}</p>
                                    </div>
                                    <div className="sm-item-bottom">
                                        <span className="sm-item-staff">• {item.staff}</span>
                                        <button className="sm-item-view-btn" onClick={() => setIsPostedModalOpen(true)}>
                                            <Eye size={14} /> View
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals */}
            {isPostedModalOpen && (
                <div className="sm-overlay">
                    <div className="sm-modal sm-posted-modal">
                        <div className="sm-modal-post-header">
                            <h2>Posted Shift</h2>
                            <button className="sm-modal-close-border" onClick={() => setIsPostedModalOpen(false)}>Close</button>
                        </div>
                        
                        <div className="sm-posted-status-row">
                            <div>
                                <h3>Shift Status</h3>
                                <p>Shift Type: Day Shift</p>
                            </div>
                            <div className="sm-badge open">Open</div>
                        </div>

                        <div className="sm-posted-facility-row">
                            <div>
                                <h3>Facility</h3>
                                <p>St. Mary's Hospital</p>
                            </div>
                            <div>
                                <h3>Department</h3>
                                <p>Emergency</p>
                            </div>
                        </div>

                        <div className="sm-posted-datetime-box">
                            <span className="sm-box-label">Shift Date & Time</span>
                            <div className="sm-box-content">
                                <Calendar size={18} color="#003366" />
                                <span className="sm-box-date">Feb 10, 2026</span>
                            </div>
                            <p className="sm-box-time">Day Shift: 7:00 AM - 3:00 PM</p>
                        </div>

                        <div className="sm-posted-note">
                            <span className="sm-note-label">Special Note</span>
                            <p>Please bring your certificates to the facility, when you reach.</p>
                        </div>

                        <div className="sm-posted-actions-container">
                            <button className="sm-btn-applicants" onClick={(e) => { e.preventDefault(); navigate('/facility/applicants'); }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                                <span>View Applicants</span>
                            </button>
                            <div className="sm-posted-actions-split">
                                <button className="sm-btn-cancel-shift" onClick={handleCancelClick}>Cancel Shift</button>
                                <button className="sm-btn-edit-shift" onClick={() => setIsEditModalOpen(true)}>Edit Shift</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {isEditModalOpen && (
                <div className="sm-overlay">
                    <div className="sm-modal sm-edit-modal">
                        <div className="sm-edit-modal-header">
                            <h2>Edit Shift</h2>
                            <p>Change Shift details</p>
                        </div>
                        
                        <div className="sm-edit-modal-content">
                            <div className="sm-form-group">
                                <label>Shift Date *</label>
                                <div className="sm-input-with-icon">
                                    <Calendar size={18} color="#64748b" />
                                    <input type="text" defaultValue="Tuesday, February 10, 2026" />
                                </div>
                            </div>
                            <div className="sm-form-group">
                                <label>Department *</label>
                                <select className="sm-select">
                                    <option>Emergency Department</option>
                                    <option>ICU</option>
                                </select>
                            </div>
                            <div className="sm-form-group">
                                <label>Status</label>
                                <select className="sm-select">
                                    <option>Open</option>
                                    <option>Closed</option>
                                </select>
                            </div>

                            <div className="sm-requirements-header-edit">
                                <label>Shift Requirements *</label>
                            </div>

                            <div className="sm-req-block">
                                <div className="sm-req-top">
                                    <h3>Shift 1</h3>
                                </div>
                                <div className="sm-req-grid">
                                    <div className="sm-form-group">
                                        <label>Role</label>
                                        <select className="sm-select"><option>Registered Nurse (RN)</option></select>
                                    </div>
                                    <div className="sm-form-group">
                                        <label>Shift Type</label>
                                        <select className="sm-select"><option>Day Shift (7AM - 3PM)</option></select>
                                    </div>
                                    <div className="sm-form-group">
                                        <label>Facility</label>
                                        <input type="text" className="sm-input" defaultValue="St. Mary's Hospital" />
                                    </div>
                                    <div className="sm-form-group">
                                        <label>Priority Level</label>
                                        <select className="sm-select"><option>Normal</option></select>
                                    </div>
                                    <div className="sm-form-group">
                                        <label>Number of Staff Needed</label>
                                        <input type="number" className="sm-input" defaultValue="1" />
                                    </div>
                                    <div className="sm-form-group sm-full-width">
                                        <label><span className="sm-orange-text">$</span> Hourly Rate (Payout) *</label>
                                        <div className="sm-currency-input-wrapper">
                                            <span className="sm-currency-symbol">$</span>
                                            <input type="text" className="sm-currency-input" defaultValue="40" />
                                            <span className="sm-currency-unit">/hour</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="sm-form-group">
                                <label>Special Note</label>
                                <textarea className="sm-textarea" placeholder="Any additional information or special circumstances..."></textarea>
                            </div>
                        </div>

                        <div className="sm-edit-actions">
                            <button className="sm-btn-edit-cancel" onClick={() => setIsEditModalOpen(false)}>Cancel</button>
                            <button className="sm-btn-edit-save" onClick={handleEditSave}>Save</button>
                        </div>
                    </div>
                </div>
            )}

            {isCancelConfirmOpen && (
                <div className="sm-overlay">
                    <div className="sm-cancel-confirm-modal">
                        <div className="sm-bell-icon">
                            <Bell size={32} color="white" fill="white" />
                        </div>
                        <h2 className="sm-cancel-title">Notification</h2>
                        <p className="sm-cancel-desc">Are You Sure You Want<br/>To Cancel This Shift?</p>
                        
                        <div className="sm-cancel-actions">
                            <button className="sm-btn-confirm" onClick={handleCancelConfirm}>Confirm</button>
                            <button className="sm-btn-close" onClick={() => setIsCancelConfirmOpen(false)}>Close</button>
                        </div>
                    </div>
                </div>
            )}

            {isSuccessOverlayOpen && (
                <div className="sm-overlay">
                    <div className="sm-success-modal">
                        <div className="sm-check-wrapper">
                            <div className="sm-confetti">
                                <div className="sm-particle sm-p1"></div>
                                <div className="sm-particle sm-p2"></div>
                                <div className="sm-particle sm-p3"></div>
                                <div className="sm-particle sm-p4"></div>
                                <div className="sm-particle sm-p5"></div>
                                <div className="sm-particle sm-p6"></div>
                                <div className="sm-particle sm-p7"></div>
                                <div className="sm-particle sm-p8"></div>
                            </div>
                            <div className="sm-check-circle">
                                <Check size={36} strokeWidth={4} color="white" />
                            </div>
                        </div>
                        <h2 className="sm-success-message">{successMessage.split('\\n').map((line, i) => <React.Fragment key={i}>{line}<br/></React.Fragment>)}</h2>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ShiftManagement;
