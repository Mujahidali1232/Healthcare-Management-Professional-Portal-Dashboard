import React from 'react';
import { LogOut, Eye } from 'lucide-react';
import './ShiftManagement.css';
import { useNavigate } from 'react-router-dom';

const ShiftManagementEmpty = () => {
    const navigate = useNavigate();

    return (
        <div className="sm-page-wrapper">
            <header className="sm-dashboard-header">
                <div className="sm-header-info">
                    <h1>Shift Management</h1>
                    <p>Shift lifecycle overview.</p>
                </div>
                <div className="sm-header-actions">
                    <button className="sm-exit-portal-btn" onClick={() => window.history.back()}>
                        <LogOut size={16} /> Exit Portal
                    </button>
                </div>
            </header>

            <div className="sm-content-wrapper">
                <div className="sm-form-section">
                    <div className="sm-form-header">
                        <h2>Shift Posting</h2>
                        <p>Fill out the form below to request healthcare professionals for your facility</p>
                    </div>

                    <form className="sm-shift-form">
                        <div className="sm-form-group">
                            <label>Shift Date *</label>
                            <input type="text" className="sm-input" defaultValue="Tuesday, February 10, 2026" readOnly />
                        </div>
                        
                        <div className="sm-form-group">
                            <label>Department *</label>
                            <select className="sm-select" defaultValue="Emergency Department">
                                <option>Emergency Department</option>
                            </select>
                        </div>
                        
                        <div className="sm-req-header">
                            <label>Shift Requirements *</label>
                            <button type="button" className="sm-btn-add-shift">+ Add Shift</button>
                        </div>
                        
                        <div className="sm-shift-req-box">
                            <h3>Shift 1</h3>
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
                                    <input type="text" className="sm-input" defaultValue="St. Mary's Hospital"/>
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

                        <div className="sm-form-group sm-special-note">
                            <label>Special Note</label>
                            <textarea className="sm-textarea" placeholder="Any additional information or special circumstances..."></textarea>
                        </div>

                        <div className="sm-form-actions">
                            <button type="button" className="sm-btn-primary">Post Shift</button>
                            <button type="button" className="sm-btn-secondary">Save as Draft</button>
                        </div>
                    </form>
                </div>

                {/* Right Panel: EMPTY Shift Status */}
                <div className="sm-status-section">
                    <div className="sm-status-header">
                        <h2>Shift Status</h2>
                        <button className="sm-btn-view-all" onClick={() => navigate('/facility/shifts-status')}>
                            <Eye size={14} /> View All Status
                        </button>
                    </div>

                    <div style={{ marginTop: '16px', fontWeight: 'bold', fontSize: '0.9rem', color: '#0f172a' }}>
                        No Recent Shifts
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShiftManagementEmpty;
