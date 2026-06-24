import React, { useState } from 'react';
import './TimesheetsActivity.css';
import { 
    Search, 
    Filter, 
    ArrowLeft,
    ArrowRight,
    Calendar,
    CheckCircle2,
    Mail,
    AlertCircle,
    X,
    XCircle,
    Check,
    Clock,
    Pencil,
    Timer
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TimesheetsActivity = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('All');

    return (
        <div className="ta-container">
            <header className="ta-header">
                <div className="ta-header-left">
                    <h1>Timesheets</h1>
                    <p>Timesheet Review & Approval</p>
                </div>
                <button className="ta-go-back" onClick={() => navigate('/facility/timesheets')}>
                    <ArrowLeft size={16} /> Go Back
                </button>
            </header>

            <div className="ta-main-card">
                <div className="ta-top-info">
                    <h2>Timesheets Activity</h2>
                    <p>View current status of Timesheets</p>
                </div>

                <div className="ta-search-filter-row">
                    <div className="ta-search-box">
                        <Search size={18} color="#64748b" />
                        <input type="text" placeholder="Search by name, role, or specialization..." />
                    </div>
                    <button className="ta-filter-btn">
                        <Filter size={18} /> Filter
                    </button>
                </div>

                <div className="ta-tabs-segment">
                    {['All', 'Active', 'Awaiting Timesheet'].map(tab => (
                        <button 
                            key={tab}
                            className={`ta-tab ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            <div className="ta-cards-list">


                {/* 3. Live Tracking State (Break in Progress) */}
                <div className="ta-pro-card">
                    <div className="ta-card-header">
                        <div className="ta-header-identity">
                            <h3>Sarah Johnson</h3>
                            <p className="ta-role">Registered Nurse</p>
                            <p className="ta-loc"><Calendar size={14} /> Feb 10, 2026 • Day Shift</p>
                        </div>
                        <div className="ta-badge ta-badge-green">
                            Active
                        </div>
                    </div>

                    <div className="ta-dark-tracker">
                        <div className="ta-dt-left">
                            <Timer size={24} color="white"/>
                            <div>
                                <span>Time on Shift (Facility View)</span>
                                <h2>05:23:41</h2>
                                <p>Clocked in 6:45 AM - Live tracking</p>
                            </div>
                        </div>
                        <div className="ta-dt-right">
                            <p>Elapsed Billable</p>
                            <h3>5h 0m</h3>
                            <span>Break excluded: 23 min</span>
                        </div>
                    </div>

                    <div className="ta-info-grid mt-4">
                        <div className="ta-info-tile ta-tile-blue">
                            <label>Department & Scheduled Time</label>
                            <strong>Emergency Department</strong>
                            <span>Scheduled: 7:00 AM - 3:00 PM (8h)</span>
                        </div>
                        <div className="ta-info-tile ta-tile-green">
                            <label>Hourly Rate</label>
                            <div className="ta-rate">
                                <span className="ta-rate-sign">$</span>
                                <span className="ta-rate-val">40</span>
                                <span className="ta-rate-unit">/hour</span>
                            </div>
                            <span>Est. Total: $360.00</span>
                        </div>
                    </div>

                    <div className="ta-section-label">Clock-In</div>
                    <div className="ta-timeline-list">
                        <div className="ta-action-box ta-box-success mb-2">
                            <div className="ta-ab-left">
                                <div className="ta-ab-icon-circle green-circle"><Check size={16} /></div>
                                <div>
                                    <h5>Clock-In Time</h5>
                                    <p>Clocked in at 6:58 AM - Attestation confirmed</p>
                                </div>
                            </div>
                            <div className="ta-ab-right">
                                <span className="ta-action-pill ta-pill-blue"><CheckCircle2 size={14} /> Clocked In</span>
                            </div>
                        </div>
                        <div className="ta-action-box ta-box-success">
                            <div className="ta-ab-left">
                                <div className="ta-ab-icon-circle green-circle"><Check size={16} /></div>
                                <div>
                                    <h5>Attestation Recorded</h5>
                                    <p>Attested at 6:58 AM</p>
                                </div>
                            </div>
                            <div className="ta-ab-right">
                                <span className="ta-action-pill ta-pill-green-shade">Confirmed <span className="font-bold ml-2">6:58 AM</span></span>
                            </div>
                        </div>
                    </div>

                    <div className="ta-section-label">Clock-Out</div>
                    <div className="ta-timeline-list">
                        <div className="ta-action-box ta-box-neutral">
                            <div className="ta-ab-left">
                                <div className="ta-ab-icon-circle gray-circle"><ArrowRight size={16} /></div>
                                <div>
                                    <h5>Clock-Out Time</h5>
                                    <p className="ta-gray">Not clocked out yet</p>
                                </div>
                            </div>
                            <div className="ta-ab-right">
                                <span className="ta-action-pill ta-pill-grey"><CheckCircle2 size={14} /> Not clocked out yet</span>
                            </div>
                        </div>
                    </div>

                    <div className="ta-section-label">Break Status</div>
                    <div className="ta-timeline-list">
                        <div className="ta-action-box ta-box-warning mb-2">
                            <div className="ta-ab-left">
                                <div className="ta-ab-icon-circle orange-circle"><Clock size={16} color="#ea580c"/></div>
                                <div>
                                    <h5 className="ta-orange-title">Break In Progress (Facility View)</h5>
                                    <p className="ta-dark-orange">Break Started 11:30 AM - Duration tracked</p>
                                </div>
                            </div>
                            <div className="ta-ab-right force-right-align">
                                <h3 className="ta-orange-title large-t">00 : 23 : 15</h3>
                                <p className="ta-dark-orange small-t">Will be excluded from billable hours</p>
                            </div>
                        </div>
                        <div className="ta-action-box ta-box-warning-light">
                            <div className="ta-ab-left">
                                <div className="ta-ab-icon-circle orange-circle-light"><Clock size={16} /></div>
                                <div>
                                    <h5 className="ta-light-orange-title">End Break</h5>
                                    <p className="ta-gray">Awaiting professional to end break</p>
                                </div>
                            </div>
                            <div className="ta-ab-right">
                                <span className="ta-action-pill ta-pill-orange-fill">Break Running</span>
                            </div>
                        </div>
                    </div>

                    <div className="ta-stats-row">
                        <div className="ta-stat-box">
                            <label>Breaks</label>
                            <p><strong>(1h per week) 6 hours × $25/hr</strong></p>
                        </div>
                        <div className="ta-stat-box ta-box-red">
                            <label>Exception flags</label>
                            <p><strong>None</strong></p>
                        </div>
                        <div className="ta-stat-box">
                            <label>Total Hours</label>
                            <p><strong>8h</strong></p>
                        </div>
                        <div className="ta-stat-box ta-box-orange">
                            <label>Total Amount</label>
                            <p><strong>$320</strong></p>
                        </div>
                    </div>

                    <div className="ta-card-footer-actions">
                        <button className="ta-btn-outline"><Mail size={16} /> Contact Professional</button>
                    </div>
                </div>


                {/* 4. Shift Completed State */}
                <div className="ta-pro-card">
                    <div className="ta-card-header">
                        <div className="ta-header-identity">
                            <h3>Sarah Johnson</h3>
                            <p className="ta-role">Registered Nurse</p>
                            <p className="ta-loc"><Calendar size={14} /> Feb 10, 2026 • Day Shift</p>
                        </div>
                        <div className="ta-badge ta-badge-green">
                            Active
                        </div>
                    </div>

                    <div className="ta-dark-tracker">
                        <div className="ta-dt-left">
                            <Clock size={24} color="white"/>
                            <div>
                                <span>Time on Shift (Facility View)</span>
                                <h2>Completed</h2>
                                <p>Clocked in 6:45 AM - Clocked out 3:02 PM</p>
                            </div>
                        </div>
                        <div className="ta-dt-right">
                            <p>Elapsed Billable</p>
                            <h3>5h 0m</h3>
                            <span>Break excluded: 23 min</span>
                        </div>
                    </div>

                    <div className="ta-info-grid mt-4">
                        <div className="ta-info-tile ta-tile-blue">
                            <label>Department & Scheduled Time</label>
                            <strong>Emergency Department</strong>
                            <span>Scheduled: 7:00 AM - 3:00 PM (8h)</span>
                        </div>
                        <div className="ta-info-tile ta-tile-green">
                            <label>Hourly Rate</label>
                            <div className="ta-rate">
                                <span className="ta-rate-sign">$</span>
                                <span className="ta-rate-val">40</span>
                                <span className="ta-rate-unit">/hour</span>
                            </div>
                            <span>Est. Total: $380.00</span>
                        </div>
                    </div>

                    <div className="ta-section-label">Clock-In</div>
                    <div className="ta-timeline-list">
                        <div className="ta-action-box ta-box-success mb-2">
                            <div className="ta-ab-left">
                                <div className="ta-ab-icon-circle green-circle"><Check size={16} /></div>
                                <div>
                                    <h5>Clock-In Time</h5>
                                    <p>Clocked in at 6:58 AM - Attestation confirmed</p>
                                </div>
                            </div>
                            <div className="ta-ab-right">
                                <span className="ta-action-pill ta-pill-blue"><CheckCircle2 size={14} /> Clocked In</span>
                            </div>
                        </div>
                        <div className="ta-action-box ta-box-success">
                            <div className="ta-ab-left">
                                <div className="ta-ab-icon-circle green-circle"><Check size={16} /></div>
                                <div>
                                    <h5>Attestation Recorded</h5>
                                    <p>Attested at 6:58 AM</p>
                                </div>
                            </div>
                            <div className="ta-ab-right">
                                <span className="ta-action-pill ta-pill-green-shade">Confirmed <span className="font-bold ml-2">6:58 AM</span></span>
                            </div>
                        </div>
                    </div>

                    <div className="ta-section-label">Clock-Out</div>
                    <div className="ta-timeline-list">
                        <div className="ta-action-box ta-box-success mb-2">
                            <div className="ta-ab-left">
                                <div className="ta-ab-icon-circle green-circle"><Check size={16} /></div>
                                <div>
                                    <h5>Clock-Out Time</h5>
                                    <p>Clocked in at 3:02 PM - Attestation confirmed</p>
                                </div>
                            </div>
                            <div className="ta-ab-right">
                                <span className="ta-action-pill ta-pill-blue"><CheckCircle2 size={14} /> Clocked Out</span>
                            </div>
                        </div>
                        <div className="ta-action-box ta-box-success">
                            <div className="ta-ab-left">
                                <div className="ta-ab-icon-circle green-circle"><Check size={16} /></div>
                                <div>
                                    <h5>Attestation Recorded</h5>
                                    <p>Attested at 3:02 PM</p>
                                </div>
                            </div>
                            <div className="ta-ab-right">
                                <span className="ta-action-pill ta-pill-green-shade">Confirmed <span className="font-bold ml-2">3:02 PM</span></span>
                            </div>
                        </div>
                    </div>

                    <div className="ta-total-summary-grid">
                        <div className="ta-ts-box">
                            <label>Total Shift Duration</label>
                            <h2>8h 4m</h2>
                        </div>
                        <div className="ta-ts-box ta-ts-orange">
                            <label>Break Time</label>
                            <h2>0h 30m</h2>
                            <span>Excluded from billing</span>
                        </div>
                        <div className="ta-ts-box ta-ts-green">
                            <label>Billable Hours</label>
                            <h2>7h 34m</h2>
                        </div>
                    </div>

                    <div className="ta-ready-approval-box">
                        <div className="ta-rab-header">
                            <h4>Timesheet Ready for Approval</h4>
                            <p>Professional has clocked out and submitted their timesheet. All clock-in/out times and attestations are recorded. Review the shift summary and approve or dispute below.</p>
                        </div>
                        <div className="ta-rab-grid">
                            <div>
                                <label>Billable hours</label>
                                <h3>7h 34m</h3>
                            </div>
                            <div>
                                <label>Total Amount</label>
                                <h3 className="ta-orange-text">$302.67</h3>
                            </div>
                            <div>
                                <label>Submitted at</label>
                                <h3>3:05 PM</h3>
                            </div>
                        </div>
                        <div className="ta-rab-actions">
                            <button className="ta-btn-solid-green"><Check size={16} strokeWidth={3}/> Approve Timesheet</button>
                            <button className="ta-btn-outline">Dispute / Flag</button>
                        </div>
                    </div>

                    <div className="ta-stats-row">
                        <div className="ta-stat-box">
                            <label>Breaks</label>
                            <p><strong>(1h per week) 6 hours × $25/hr</strong></p>
                        </div>
                        <div className="ta-stat-box ta-box-red">
                            <label>Exception flags</label>
                            <p><strong>None</strong></p>
                        </div>
                        <div className="ta-stat-box">
                            <label>Total Hours</label>
                            <p><strong>7h 34m</strong></p>
                        </div>
                        <div className="ta-stat-box ta-box-orange">
                            <label>Total Amount</label>
                            <p><strong>$302.67</strong></p>
                        </div>
                    </div>

                    <div className="ta-card-footer-actions">
                        <button className="ta-btn-outline"><Mail size={16} /> Contact Professional</button>
                    </div>
                </div>


            </div>
        </div>
    );
};

export default TimesheetsActivity;
