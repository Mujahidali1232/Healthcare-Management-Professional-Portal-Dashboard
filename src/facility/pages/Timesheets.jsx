import React, { useState } from 'react';
import './Timesheets.css';
import { 
    CheckCircle, 
    XCircle, 
    Eye, 
    ArrowLeft,
    Download,
    AlertCircle,
    Clock,
    DollarSign,
    Check,
    X,
    Upload,
    Calendar,
    FileText,
    LogOut,
    ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Timesheets = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('All');
    const [activeModal, setActiveModal] = useState(null); // 'review', 'reject', 'dispute', 'invoice', 'success', null
    const [selectedTS, setSelectedTS] = useState(null);

    const stats = [
        { label: 'Pending Review', value: '12', color: '#f59e0b', icon: <AlertCircle size={20} color="#ea580c" />, bg: '#ffedd5' },
        { label: 'Approved', value: '48', color: '#10b981', icon: <CheckCircle size={20} color="#15803d" />, bg: '#dcfce7' },
        { label: 'Total Hours', value: '1,248', color: '#3b82f6', icon: <Clock size={20} color="#2563eb" />, bg: '#eff6ff' },
        { label: 'This Period', value: '$48.3K', color: '#a855f7', icon: <DollarSign size={20} color="#9333ea" />, bg: '#f3e8ff' },
    ];

    const timesheetsAll = [
        { id: 'TE001', staff: 'Sarah Johnson', dept: 'RN', date: '2026-2-15', scheduled: '07:00 AM - 03:00 PM', duration: '8h Shift', status: 'Submitted for review' },
        { id: 'TE002', staff: 'Lisa Anderson', dept: 'RN', date: '2024-10-14', scheduled: '08:00 AM - 04:00 PM', duration: '8h', status: 'Awaiting clock out' },
        { id: 'TE003', staff: 'Michael Chen', dept: 'PN', date: '2024-10-11', scheduled: '08:00 AM - 04:00 PM', duration: '8h', status: 'Pending Approval' },
        { id: 'TE004', staff: 'Emma Davis', dept: 'ACLS', date: '2024-10-12', scheduled: '02:00 PM - 10:00 PM', duration: '8h', status: 'Approved' },
        { id: 'TE005', staff: 'James Wilson', dept: 'BLS', date: '2024-10-13', scheduled: '10:00 PM - 06:00 AM', duration: '8h', status: 'Pending Approval', highlight: true },
        { id: 'TE006', staff: 'David Martinez', dept: 'PN', date: '2024-10-09', scheduled: '08:00 AM - 04:00 PM', duration: '8h', status: 'Rejected' },
        { id: 'TE007', staff: 'Robert Taylor', dept: 'RN', date: '2024-10-08', scheduled: '12:00 PM - 08:00 PM', duration: '8h', status: 'Dispute' },
        { id: 'TE005', staff: 'James Wilson', dept: 'BLS', date: '2024-10-13', scheduled: '10:00 PM - 06:00 AM', duration: '8h', status: 'Locked' },
    ];

    const timesheetsApproved = [
        { id: 'TE001', staff: 'Sarah Johnson', dept: 'RN', date: '2026-2-15', scheduled: '07:00 AM - 03:00 PM', duration: '8h Shift', status: 'Submitted for review' },
        { id: 'TE002', staff: 'Lisa Anderson', dept: 'RN', date: '2024-10-14', scheduled: '08:00 AM - 04:00 PM', duration: '8h', status: 'Admin Approved' },
        { id: 'TE003', staff: 'Michael Chen', dept: 'PN', date: '2024-10-11', scheduled: '08:00 AM - 04:00 PM', duration: '8h', status: 'Admin Approved' },
        { id: 'TE004', staff: 'Emma Davis', dept: 'ACLS', date: '2024-10-12', scheduled: '02:00 PM - 10:00 PM', duration: '8h', status: 'Admin Rejected' },
        { id: 'TE005', staff: 'James Wilson', dept: 'BLS', date: '2024-10-13', scheduled: '10:00 PM - 06:00 AM', duration: '8h', status: 'Admin Approved', highlight: true },
        { id: 'TE006', staff: 'David Martinez', dept: 'PN', date: '2024-10-09', scheduled: '08:00 AM - 04:00 PM', duration: '8h', status: 'Admin Rejected' },
        { id: 'TE007', staff: 'Robert Taylor', dept: 'RN', date: '2024-10-08', scheduled: '12:00 PM - 08:00 PM', duration: '8h', status: 'Admin Rejected' },
        { id: 'TE005', staff: 'James Wilson', dept: 'BLS', date: '2024-10-13', scheduled: '10:00 PM - 06:00 AM', duration: '8h', status: 'Admin Approved' },
    ];

    const currentData = activeTab === 'Approved' ? timesheetsApproved : timesheetsAll;

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Submitted': 
            case 'Submitted for review': return 'tm-status-green-outline';
            case 'Admin Approved': 
            case 'Approved': return 'tm-status-blue-outline';
            case 'Admin Rejected': 
            case 'Rejected': return 'tm-status-red-outline';
            case 'Awaiting clock out': return 'tm-status-purple';
            case 'Pending Approval': return 'tm-status-orange';
            case 'Dispute': return 'tm-status-red-dark';
            case 'Locked': return 'tm-status-yellow';
            default: return 'tm-status-default';
        }
    };

    const StatusIcon = ({ status }) => {
        if (status.includes('Submitted') || status.includes('Approved')) return <CheckCircle size={12} />;
        if (status.includes('Rejected') || status === 'Dispute') return <XCircle size={12} />;
        return <Clock size={12} />;
    };

    const openModal = (type, ts) => {
        setSelectedTS(ts);
        setActiveModal(type);
    };

    const closeModal = () => {
        setActiveModal(null);
        setSelectedTS(null);
    };

    const handleRejectExecute = () => {
        setActiveModal('success');
        setTimeout(() => closeModal(), 2000);
    };

    const handlePayNow = () => {
        navigate('/facility/billing');
    };

    return (
        <div className="tm-container">
            <header className="tm-header">
                <div className="tm-header-left">
                    <h1>Timesheets</h1>
                    <p>Timesheet Review & Approval</p>
                </div>
                <button className="tm-go-back" onClick={() => navigate('/facility/dashboard')}>
                    <ArrowLeft size={16} /> Go Back
                </button>
            </header>

            <div className="tm-top-card">
                <div className="tm-top-info">
                    <h2>Timesheets</h2>
                    <p>Review and approve staff timesheets</p>
                </div>
                <button className="tm-export-btn">
                    <Download size={16} /> Export All
                </button>
            </div>

            <div className="tm-stats-grid">
                {stats.map((stat, i) => (
                    <div key={i} className="tm-stat-card">
                        <div className="tm-stat-icon" style={{ backgroundColor: stat.bg }}>
                            {stat.icon}
                        </div>
                        <div className="tm-stat-content">
                            <h3>{stat.value}</h3>
                            <p>{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="tm-tabs-segment">
                {['All', 'Pending', 'Not Submitted', 'Rejected Timesheets', 'Approved'].map(tab => (
                    <button 
                        key={tab}
                        className={`tm-tab ${activeTab === tab ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="tm-table-card">
                <div className="tm-table-header-title">
                    {activeTab === 'Approved' ? 'Approved Timesheets Submitted for Admin Review' : 'Professional Submitted Timesheets'}
                </div>
                <div className="tm-table-wrapper">
                    <table className="tm-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Staff Name</th>
                                <th>Department</th>
                                <th>Shift Date</th>
                                <th>Scheduled</th>
                                <th>Status</th>
                                <th align="right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentData.map((ts, i) => (
                                <tr key={i} className={ts.highlight ? 'tm-row-highlight' : ''}>
                                    <td className="tm-font-medium">{ts.id}</td>
                                    <td className="tm-font-medium">{ts.staff}</td>
                                    <td>{ts.dept}</td>
                                    <td>{ts.date}</td>
                                    <td>
                                        <div className="tm-sched-time">{ts.scheduled}</div>
                                        <div className="tm-sched-duration">{ts.duration}</div>
                                    </td>
                                    <td>
                                        <div className={`tm-status-badge ${getStatusStyle(ts.status)}`}>
                                            <StatusIcon status={ts.status} /> {ts.status}
                                        </div>
                                    </td>
                                    <td align="right">
                                        <div className="tm-actions-flex">
                                            {ts.status === 'Admin Approved' ? (
                                                <button className="tm-action-btn tm-view" onClick={() => openModal('invoice', ts)}><Eye size={16} /></button>
                                            ) : (
                                                <button className="tm-action-btn tm-view" onClick={() => openModal('review', ts)}><Eye size={16} /></button>
                                            )}

                                            {ts.status !== 'Approved' && !ts.status.includes('Admin') && ts.status !== 'Rejected' && (
                                                <button className="tm-action-btn tm-approve"><Check size={16} strokeWidth={3} /></button>
                                            )}
                                            {ts.status !== 'Approved' && !ts.status.includes('Admin') && ts.status !== 'Rejected' && ts.status !== 'Dispute' && ts.status !== 'Locked' && (
                                                <button className="tm-action-btn tm-reject" onClick={() => openModal('reject', ts)}><X size={16} strokeWidth={3} /></button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* MODALS */}
            
            {/* 1. Review Modal */}
            {activeModal === 'review' && selectedTS && (
                <div className="tm-modal-overlay">
                    <div className="tm-details-modal">
                        <header className="tm-details-header">
                            <div>
                                <h2>{selectedTS.staff}</h2>
                                <p>Registered Nurse</p>
                                <div className="tm-period-text">
                                    <Calendar size={14} /> Period: Feb 1-7, 2026
                                </div>
                            </div>
                            <div className="tm-details-header-right">
                                <div className="tm-status-badge tm-status-green-outline">
                                    <CheckCircle size={12} /> Submitted
                                </div>
                                <button className="tm-btn-export-dark"><Download size={14} /> Export All</button>
                            </div>
                        </header>

                        <div className="tm-details-grid-2">
                            <div className="tm-details-card-light">
                                <label>SHIFT TYPE</label>
                                <strong>Day Shift</strong>
                            </div>
                            <div className="tm-details-card-light">
                                <label>FACILITY</label>
                                <strong>Memorial Hospital</strong>
                            </div>
                            <div className="tm-details-card-blueish">
                                <label>Department & Scheduled Time</label>
                                <strong>Emergency</strong>
                                <span>Scheduled: 7:00 AM - 3:00 PM (8h)</span>
                            </div>
                            <div className="tm-details-card-greenish">
                                <label>Hourly Rate</label>
                                <strong><span className="tm-green-text">$</span> $40 <span>/hour</span></strong>
                                <span>Est. Total: $1,800</span>
                            </div>
                        </div>

                        <div className="tm-details-timeline">
                            <div className="tm-timeline-title"><strong>Feb 10</strong> 07:00 - 15:00</div>
                            <div className="tm-timeline-item">
                                <div className="tm-ti-icon blue"><ArrowRight size={16}/></div>
                                <div>
                                    <strong>Check-In Time</strong>
                                    <span>Clocked in at 6:58 AM</span>
                                </div>
                                <div className="tm-ti-right">
                                    <span className="tm-label">Clocked In</span>
                                    <span className="tm-val-green">6:58 AM</span>
                                </div>
                            </div>
                            <div className="tm-timeline-item">
                                <div className="tm-ti-icon green"><ArrowLeft size={16}/></div>
                                <div>
                                    <strong>Check-Out Time</strong>
                                    <span>Clocked Out at 3:02 PM</span>
                                </div>
                                <div className="tm-ti-right">
                                    <span className="tm-label">Clocked Out</span>
                                    <span className="tm-val-green">3:02 PM</span>
                                </div>
                            </div>
                            <div className="tm-timeline-item tm-break-row">
                                <div className="tm-ti-icon plain"><Clock size={16}/></div>
                                <div><strong className="tm-orange-text">Total Break Time</strong></div>
                                <div className="tm-ti-right"><strong className="tm-orange-text">30m</strong></div>
                            </div>
                        </div>

                        <div className="tm-details-total-banner">
                            <div>
                                <label>TOTAL HOURS</label>
                                <h3>7.5h</h3>
                            </div>
                            <div align="right">
                                <label>Estimated Total</label>
                                <h3 className="tm-orange-text">$302</h3>
                            </div>
                        </div>

                        <div className="tm-details-footer-actions">
                            <div className="tm-df-left">
                                <button className="tm-btn-green"><Check size={16} strokeWidth={3} /> Approve</button>
                                <button className="tm-btn-red-outline" onClick={() => setActiveModal('reject')}><XCircle size={16} /> Reject</button>
                                <button className="tm-btn-gray-outline"><Download size={16} /> Download PDF</button>
                                <button className="tm-btn-red-text" onClick={() => setActiveModal('dispute')}>Dispute Timesheet</button>
                            </div>
                            <button className="tm-btn-close" onClick={closeModal}>Close</button>
                        </div>
                    </div>
                </div>
            )}

            {/* 2. Dispute Options Modal */}
            {activeModal === 'dispute' && (
                <div className="tm-modal-overlay">
                    <div className="tm-dispute-modal">
                        <header className="tm-dispute-header">
                            <div>
                                <h2>Dispute Timesheet Options</h2>
                                <p>Report a discrepancy in your records</p>
                            </div>
                            <button className="tm-btn-icon" onClick={closeModal}><X size={20} color="#64748b" /></button>
                        </header>

                        <div className="tm-dispute-form">
                            <label className="tm-sec-label">TIME DISCREPANCY <span className="tm-asterisk">*</span></label>
                            <div className="tm-discrepancy-card">
                                <div className="tm-dc-field">
                                    <label>RECORDED START</label>
                                    <input type="text" defaultValue="7:00 AM" readOnly />
                                    <span>System record</span>
                                </div>
                                <div className="tm-dc-field">
                                    <label>RECORDED END</label>
                                    <input type="text" defaultValue="3:00 PM" readOnly />
                                    <span>System record</span>
                                </div>
                                <div className="tm-dc-field tm-no-border">
                                    <label>Total Recorded</label>
                                    <input type="text" defaultValue="8.0 hrs" readOnly />
                                </div>
                            </div>

                            <div className="tm-actual-time-grid">
                                <div>
                                    <label>ACTUAL CLOCK-IN TIME <span className="tm-asterisk">*</span></label>
                                    <input className="tm-input" type="text" defaultValue="7:00 AM" />
                                </div>
                                <div>
                                    <label>ACTUAL CLOCK-OUT TIME <span className="tm-asterisk">*</span></label>
                                    <input className="tm-input" type="text" defaultValue="7:00 AM" />
                                </div>
                            </div>

                            <label className="tm-sec-label">REASON FOR DISPUTE <span className="tm-asterisk">*</span></label>
                            <div className="tm-dispute-tags">
                                <span className="tm-tag active">Clock-in not recorded</span>
                                <span className="tm-tag">Early departure forced</span>
                                <span className="tm-tag">Overtime not captured</span>
                                <span className="tm-tag">Breaktime deducted incorrectly</span>
                                <span className="tm-tag">System error</span>
                                <span className="tm-tag">Other</span>
                            </div>

                            <label className="tm-sec-label">ADDITIONAL NOTES</label>
                            <textarea className="tm-textarea" placeholder="Any additional information or special circumstances..."></textarea>

                            <label className="tm-sec-label">SUPPORTING EVIDENCE (OPTIONAL)</label>
                            <div className="tm-upload-box">
                                <div className="tm-upload-icon-circle"><Upload size={20} color="#f59e0b" /></div>
                                <h4>Uploaded Supporting Evidence</h4>
                                <p>Screenshots, photos, emails — PDF, PNG, JPG up to 10MB</p>
                                <button className="tm-btn-upload"><Upload size={14} /> Choose File</button>
                            </div>

                            <div className="tm-dispute-footer">
                                <p>Disputes are reviewed within 48<br/>hours by the facility admin.</p>
                                <div className="tm-dispute-footer-btns">
                                    <button className="tm-btn-cancel" onClick={closeModal}>Cancel</button>
                                    <button className="tm-btn-submit">Submit Dispute</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* 3. Reject Modal */}
            {activeModal === 'reject' && selectedTS && (
                <div className="tm-modal-overlay">
                    <div className="tm-reject-modal">
                        <header className="tm-reject-header">
                            <h2>Reject Timesheet</h2>
                            <p>Timesheet Rejection with Special Note</p>
                        </header>
                        
                        <div className="tm-reject-pro-block">
                            <h3>{selectedTS.staff}</h3>
                            <span><Calendar size={12}/> Period: Feb 1-7, 2026</span>
                        </div>

                        <div className="tm-reject-data-card">
                            <label>Timesheet Data</label>
                            <div className="tm-data-grid-items">
                                <div className="tm-d-col">
                                    <strong>Feb 10</strong> 07:00 - 15:00<br/>
                                    <strong>Feb 13</strong> 07:00 - 15:00
                                </div>
                                <div className="tm-d-col">
                                    <strong>Feb 11</strong> 07:00 - 15:00<br/>
                                    <strong>Feb 14</strong> 07:00 - 15:00
                                </div>
                                <div className="tm-d-col">
                                    <strong>Feb 12</strong> 07:00 - 15:00<br/>
                                    <strong>Feb 15</strong> 07:00 - 15:00
                                </div>
                                <div className="tm-d-col tm-total-h">
                                    48h
                                </div>
                            </div>
                            
                            <label className="tm-sn-label">Special Note</label>
                            <textarea className="tm-textarea" placeholder="Any additional information or special circumstances..."></textarea>
                        </div>

                        <div className="tm-reject-footer">
                            <button className="tm-btn-reject-red" onClick={handleRejectExecute}>Reject Timesheet</button>
                            <button className="tm-btn-cancel-wide" onClick={closeModal}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}

            {/* 4. Invoice Approved Modal */}
            {activeModal === 'invoice' && selectedTS && (
                <div className="tm-modal-overlay">
                    <div className="tm-invoice-modal">
                        <header className="tm-invoice-header">
                            <div>
                                <h2>INV-2026-001</h2>
                                <p>January 2026</p>
                            </div>
                            <div className="tm-header-actions">
                                <div className="tm-status-badge tm-status-orange-outline"><AlertCircle size={14}/> Unpaid</div>
                                <button className="tm-btn-export-dark"><Download size={14}/> Export All</button>
                            </div>
                        </header>

                        <div className="tm-inv-pro-bar">
                            <div>
                                <h3>{selectedTS.staff}</h3>
                                <p>RN</p>
                            </div>
                            <div>
                                <h3>Facility</h3>
                                <p>St. Mary's Hospital</p>
                            </div>
                            <div>
                                <h3>Department</h3>
                                <p>Emergency</p>
                            </div>
                        </div>

                        <div className="tm-inv-shift-box">
                            <label>Shift Date & Time</label>
                            <div><strong><Calendar size={14}/> Period: Feb 1-7, 2026</strong></div>
                            <p>Day Shift: 7:00 AM - 3:00 PM</p>
                        </div>

                        <div className="tm-inv-section">
                            <h4>Shift Details</h4>
                            <div className="tm-inv-shift-grid">
                                <div className="tm-d-col">
                                    <strong>Feb 10</strong> 07:00 - 15:00<br/>
                                    <strong>Feb 13</strong> 07:00 - 15:00
                                </div>
                                <div className="tm-d-col">
                                    <strong>Feb 11</strong> 07:00 - 15:00<br/>
                                    <strong>Feb 14</strong> 07:00 - 15:00
                                </div>
                                <div className="tm-d-col">
                                    <strong>Feb 12</strong> 07:00 - 15:00<br/>
                                    <strong>Feb 15</strong> 07:00 - 15:00
                                </div>
                                <div className="tm-d-col tm-total-h" align="right">
                                    48h
                                </div>
                            </div>
                        </div>

                        <div className="tm-inv-section">
                            <h4>Line Items Breakdown</h4>
                            
                            <div className="tm-inv-line-row">
                                <div>
                                    <strong>RN Services - {selectedTS.staff}</strong>
                                    <p>160 hours × $45/hr</p>
                                </div>
                                <h3 className="tm-blue-text">$1,950</h3>
                            </div>
                            
                            <div className="tm-inv-line-row">
                                <div>
                                    <strong>Breaks</strong>
                                    <p>(1h per week) 6 hours × $25/hr</p>
                                </div>
                                <h3 className="tm-red-text">- $150</h3>
                            </div>

                            <div className="tm-inv-line-row">
                                <div>
                                    <strong>Overtime</strong>
                                    <p>(1h per week) 6 hours × $40/hr</p>
                                </div>
                                <h3 className="tm-blue-text">None</h3>
                            </div>
                        </div>

                        <div className="tm-inv-total-bar">
                            <div>
                                <label>Total Hours</label>
                                <h2 className="tm-blue-text">48h</h2>
                            </div>
                            <div>
                                <label>Hourly Rate</label>
                                <h2 className="tm-blue-text">$45</h2>
                            </div>
                            <div>
                                <label>Total Amount</label>
                                <h2 className="tm-blue-text">$1800</h2>
                            </div>
                        </div>

                        <div className="tm-inv-footer">
                            <button className="tm-btn-close" onClick={closeModal}>Close</button>
                            <div className="tm-inv-footer-right">
                                <button className="tm-btn-pdf"><Download size={14}/> Download PDF</button>
                                <button className="tm-btn-pay" onClick={handlePayNow}><DollarSign size={14}/> Pay Now</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* 5. Success Modal Overlay */}
            {activeModal === 'success' && (
                <div className="tm-modal-overlay">
                    <div className="tm-success-modal">
                        <div className="tm-check-wrapper">
                            <div className="tm-confetti">
                                <div className="tm-particle tm-p1"></div>
                                <div className="tm-particle tm-p2"></div>
                                <div className="tm-particle tm-p3"></div>
                                <div className="tm-particle tm-p4"></div>
                                <div className="tm-particle tm-p5"></div>
                                <div className="tm-particle tm-p6"></div>
                                <div className="tm-particle tm-p7"></div>
                                <div className="tm-particle tm-p8"></div>
                            </div>
                            <div className="tm-check-circle">
                                <Check size={36} strokeWidth={4} color="white" />
                            </div>
                        </div>
                        <h2 className="tm-success-message">Timesheet rejected<br/>successfully</h2>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Timesheets;
