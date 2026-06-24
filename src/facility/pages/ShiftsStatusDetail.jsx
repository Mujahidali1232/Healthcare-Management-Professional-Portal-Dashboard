import React, { useState } from 'react';
import './ShiftsStatusDetail.css';
import { 
    ArrowLeft, 
    Search, 
    Filter, 
    Eye,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Plus,
    Calendar,
    Check,
    Bell,
    X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ShiftsStatusDetail = () => {
    const navigate = useNavigate();
    const [isPostedModalOpen, setIsPostedModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
    const [selectedShift, setSelectedShift] = useState(null);

    const handleViewShift = (shift) => {
        setSelectedShift(shift);
        setIsPostedModalOpen(true);
    };

    const handleEditSave = () => {
        setIsEditModalOpen(false);
        setIsPostedModalOpen(false);
        setIsSuccessModalOpen(true);
        setTimeout(() => setIsSuccessModalOpen(false), 2000);
    };

    const shifts = [
        { id: 1, reqStatus: 'Recent', facility: 'St. Mary\'s Hospital', type: 'Day Shift', dept: 'RN', date: '2026-10-15', scheduled: '07:00 AM - 03:00 PM', status: 'Open' },
        { id: 2, reqStatus: '1h ago', facility: 'St. Mary\'s Hospital', type: 'Day Shift', dept: 'PALS', date: '2024-10-14', scheduled: '08:00 AM - 04:00 PM', status: 'Cancelled' },
        { id: 3, reqStatus: '2d ago', facility: 'General Medical', type: 'Night Shift', dept: 'PN', date: '2024-10-11', scheduled: '08:00 AM - 04:00 PM', status: 'Filled' },
        { id: 4, reqStatus: '1y ago', facility: 'City Hospital', type: 'Day Shift', dept: 'ACLS', date: '2024-10-12', scheduled: '02:00 PM - 10:00 PM', status: 'Completed' },
        { id: 5, reqStatus: '1y ago', facility: 'County Hospital', type: 'Night Shift', dept: 'BLS', date: '2024-10-13', scheduled: '10:00 PM - 06:00 AM', status: 'Cancelled' },
        { id: 6, reqStatus: '2d ago', facility: 'Care Home Plus', type: 'Night Shift', dept: 'PN', date: '2024-10-09', scheduled: '08:00 AM - 04:00 PM', status: 'Draft' },
        { id: 7, reqStatus: '2d ago', facility: 'General Medical', type: 'Night Shift', dept: 'RN', date: '2024-10-08', scheduled: '12:00 PM - 08:00 PM', status: 'Completed' },
    ];

    return (
        <div className="shifts-status-page">
            <header className="ss-dashboard-header">
                <div className="ss-header-info">
                    <h1>Shift Management</h1>
                    <p>Shift lifecycle overview.</p>
                </div>
                <div className="ss-header-actions">
                    <button className="ss-go-back-btn" onClick={() => navigate(-1)}><ArrowLeft size={16} /> Go Back</button>
                </div>
            </header>

            <div className="ss-content-wrapper">
                <div className="ss-header-box">
                    <div className="ss-header-box-top">
                        <div className="ss-box-left">
                            <h2>Shifts Status</h2>
                            <p>Your facility controls the full shift lifecycle:</p>
                        </div>
                        <button className="ss-btn-add-new-shift" onClick={() => navigate('/facility/shifts')}>
                            <Plus size={16} /> Add New Shift
                        </button>
                    </div>

                    <div className="ss-filter-row">
                        <div className="ss-search-box-wide">
                            <Search size={18} color="#64748b" />
                            <input type="text" placeholder="Search by facility name, role, or specialization..." />
                        </div>
                        <button className="ss-btn-filter-dark">
                            <Filter size={16} /> Filter
                        </button>
                    </div>
                </div>

                <div className="ss-table-container">
                    <h3>Posted Shifts</h3>
                    <div className="ss-table-responsive">
                        <table className="ss-shifts-table">
                            <thead>
                                <tr>
                                    <th>Req Status</th>
                                    <th>Facility</th>
                                    <th>Shift Type</th>
                                    <th>Department</th>
                                    <th>Shift Date</th>
                                    <th>Scheduled</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {shifts.map(shift => (
                                    <tr key={shift.id}>
                                        <td><span className="ss-req-status-badge">{shift.reqStatus}</span></td>
                                        <td>{shift.facility}</td>
                                        <td>{shift.type}</td>
                                        <td><span className="ss-dept-tag-light">{shift.dept}</span></td>
                                        <td>{shift.date}</td>
                                        <td>
                                            <div className="ss-scheduled-cell">
                                                <span>{shift.scheduled}</span>
                                                <small>8h Shift</small>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`ss-status-pill ${shift.status.toLowerCase()}`}>
                                                {shift.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button className="ss-btn-view-action" onClick={() => handleViewShift(shift)}><Eye size={16} color="#475569" /> View</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="ss-table-footer-pagination">
                        <div className="ss-rows-per-page">
                            <span>Rows per page</span>
                            <div className="ss-select-box-mini">10</div>
                            <span className="ss-total-count">of 140 rows</span>
                        </div>
                        <div className="ss-pagination">
                            <button className="ss-page-btn"><ChevronsLeft size={16} /></button>
                            <button className="ss-page-btn"><ChevronLeft size={16} /></button>
                            <button className="ss-page-btn ss-active">1</button>
                            <button className="ss-page-btn">2</button>
                            <button className="ss-page-btn">3</button>
                            <span className="ss-page-dots">...</span>
                            <button className="ss-page-btn">10</button>
                            <button className="ss-page-btn"><ChevronRight size={16} /></button>
                            <button className="ss-page-btn"><ChevronsRight size={16} /></button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Posted Shift Modal */}
            {isPostedModalOpen && (
                <div className="ss-modal-overlay">
                    <div className="ss-modal-container ss-posted-modal">
                        <div className="ss-modal-header">
                            <h2>Posted Shift</h2>
                            <button className="ss-modal-close-btn" onClick={() => setIsPostedModalOpen(false)}>Close</button>
                        </div>
                        
                        <div className="ss-modal-body">
                            <div className="ss-info-section ss-status-row">
                                <div className="ss-info-group">
                                    <label>Shift Status</label>
                                    <span>Shift Type: Day Shift</span>
                                </div>
                                <div className="ss-status-badge-open">Open</div>
                            </div>

                            <div className="ss-info-grid">
                                <div className="ss-info-group">
                                    <label>Facility</label>
                                    <span>St. Mary's Hospital</span>
                                </div>
                                <div className="ss-info-group">
                                    <label>Department</label>
                                    <span>Emergency</span>
                                </div>
                            </div>

                            <div className="ss-highlight-box">
                                <p className="ss-box-label">Shift Date & Time</p>
                                <div className="ss-box-content">
                                    <Calendar size={18} className="ss-box-icon" />
                                    <div className="ss-box-text">
                                        <span className="ss-box-date">Feb 10, 2026</span>
                                        <span className="ss-box-time">Day Shift: 7:00 AM - 3:00 PM</span>
                                    </div>
                                </div>
                            </div>

                            <div className="ss-info-group ss-special-note">
                                <label>Special Note</label>
                                <p>Please bring your certificates to the facility, when you reach.</p>
                            </div>
                        </div>

                        <div className="ss-modal-footer">
                            <button className="ss-btn-applicants-orange" onClick={() => navigate('/facility/applicants')}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                                View Applicants
                            </button>
                            <div className="ss-footer-actions-split">
                                <button className="ss-btn-cancel-red" onClick={() => setIsPostedModalOpen(false)}>Cancel Shift</button>
                                <button className="ss-btn-edit-blue" onClick={() => setIsEditModalOpen(true)}>Edit Shift</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Shift Modal */}
            {isEditModalOpen && (
                <div className="ss-modal-overlay">
                    <div className="ss-modal-container ss-edit-modal">
                        <div className="ss-edit-header">
                            <h2>Edit Shift</h2>
                            <p>Change Shift details</p>
                        </div>
                        
                        <div className="ss-modal-body ss-edit-body">
                            <div className="ss-form-row">
                                <div className="ss-form-group">
                                    <label>Shift Date *</label>
                                    <div className="ss-input-with-icon">
                                        <Calendar size={18} color="#64748b" />
                                        <input type="text" defaultValue="Tuesday, February 10, 2026" />
                                    </div>
                                </div>
                            </div>

                            <div className="ss-form-grid">
                                <div className="ss-form-group">
                                    <label>Department *</label>
                                    <select className="ss-form-select">
                                        <option>Emergency Department</option>
                                    </select>
                                </div>
                                <div className="ss-form-group">
                                    <label>Status</label>
                                    <select className="ss-form-select">
                                        <option>Open</option>
                                    </select>
                                </div>
                            </div>

                            <div className="ss-form-section">
                                <label className="ss-section-label">Shift Requirements *</label>
                                <div className="ss-requirement-card">
                                    <h3>Shift 1</h3>
                                    <div className="ss-req-grid">
                                        <div className="ss-form-group">
                                            <label>Role</label>
                                            <select className="ss-form-select"><option>Registered Nurse (RN)</option></select>
                                        </div>
                                        <div className="ss-form-group">
                                            <label>Shift Type</label>
                                            <select className="ss-form-select"><option>Day Shift (7AM - 3PM)</option></select>
                                        </div>
                                        <div className="ss-form-group">
                                            <label>Facility</label>
                                            <select className="ss-form-select"><option>St. Mary's Hospital</option></select>
                                        </div>
                                        <div className="ss-form-group">
                                            <label>Priority Level</label>
                                            <select className="ss-form-select"><option>Normal</option></select>
                                        </div>
                                        <div className="ss-form-group">
                                            <label>Number of Staff Needed</label>
                                            <input type="number" defaultValue="1" className="ss-form-input" />
                                        </div>
                                        <div className="ss-form-group ss-full-width">
                                            <label><span className="ss-orange-text">$</span> Hourly Rate (Payout) *</label>
                                            <div className="ss-rate-input-wrapper">
                                                <span className="ss-currency">$</span>
                                                <input type="text" defaultValue="40" className="ss-rate-input" />
                                                <span className="ss-unit">/hour</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="ss-form-group">
                                <label>Special Note</label>
                                <textarea className="ss-form-textarea" placeholder="Any additional information or special circumstances..."></textarea>
                            </div>
                        </div>

                        <div className="ss-modal-footer ss-edit-footer">
                            <button className="ss-btn-cancel-plain" onClick={() => setIsEditModalOpen(false)}>Cancel</button>
                            <button className="ss-btn-save-blue" onClick={handleEditSave}>Save</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Success Modal */}
            {isSuccessModalOpen && (
                <div className="ss-modal-overlay">
                    <div className="ss-success-toast">
                        <div className="ss-success-icon-circle">
                            <Check size={32} color="white" strokeWidth={3} />
                        </div>
                        <p>Shift Successfully Edited</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ShiftsStatusDetail;
