import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    Download,
    DollarSign,
    Calendar
} from 'lucide-react';
import '../pages/Invoices.css';

const InvoiceDetail = ({ invoice, onClose }) => {
    const navigate = useNavigate();

    return (
        <div className="imd-overlay">
            <div className="imd-modal">
                <div className="imd-header">
                    <div className="imd-title">
                        <h2>{invoice.id}</h2>
                        <p>January 2026</p>
                    </div>
                    <span className={`inc-badge-status inc-${invoice.status.toLowerCase()}`}>
                        {invoice.status}
                    </span>
                </div>

                <div className="imd-grid-3">
                    <div className="imd-info-block">
                        <label>{invoice.staff}</label>
                        <p>RN</p>
                    </div>
                    <div className="imd-info-block">
                        <label>Facility</label>
                        <p>{invoice.hospital}</p>
                    </div>
                    <div className="imd-info-block">
                        <label>Department</label>
                        <p>Emergency</p>
                    </div>
                </div>

                <div className="imd-banner">
                    <span>Shift Date & Time</span>
                    <strong><Calendar size={16} /> Period: {invoice.period}</strong>
                    <p>Day Shift: {invoice.schedule}</p>
                </div>

                <div className="imd-section">
                    <h3 className="imd-section-title">Shift Details</h3>
                    <div className="imd-dates-grid">
                        <div className="imd-date-item"><strong>Feb 10</strong><span>07:00 - 15:00</span></div>
                        <div className="imd-date-item"><strong>Feb 11</strong><span>07:00 - 15:00</span></div>
                        <div className="imd-date-item"><strong>Feb 12</strong><span>07:00 - 15:00</span></div>
                        <div className="imd-date-item"><strong>Feb 13</strong><span>07:00 - 15:00</span></div>
                        <div className="imd-date-item"><strong>Feb 14</strong><span>07:00 - 15:00</span></div>
                        <div className="imd-date-item"><strong>Feb 15</strong><span>07:00 - 15:00</span></div>
                        
                        <div className="imd-total-badge">48h</div>
                    </div>
                </div>

                <div className="imd-section">
                    <h3 className="imd-section-title">Line Items Breakdown</h3>
                    
                    <div className="imd-line-item">
                        <div className="imd-li-left">
                            <h4>RN Services - {invoice.staff}</h4>
                            <p>160 hours × $45/hr</p>
                        </div>
                        <div className="imd-li-right imd-blue">$1,950</div>
                    </div>
                    
                    <div className="imd-line-item">
                        <div className="imd-li-left">
                            <h4>Breaks</h4>
                            <p>(1h per week) 6 hours × $25/hr</p>
                        </div>
                        <div className="imd-li-right imd-red">- $150</div>
                    </div>
                    
                    <div className="imd-line-item">
                        <div className="imd-li-left">
                            <h4>Overtime</h4>
                            <p>(1h per week) 6 hours × $40/hr</p>
                        </div>
                        <div className="imd-li-right imd-blue">None</div>
                    </div>
                </div>

                <div className="imd-summary-box">
                    <div className="imd-sum-block">
                        <label>Total Hours</label>
                        <strong>48h</strong>
                    </div>
                    <div className="imd-sum-block">
                        <label>Hourly Rate</label>
                        <strong>$45</strong>
                    </div>
                    <div className="imd-sum-block">
                        <label>Total Amount</label>
                        <strong>{invoice.amount}</strong>
                    </div>
                </div>

                <div className="imd-footer-buttons">
                    <button className="imd-btn imd-btn-close" onClick={onClose}>Close</button>
                    <button className="imd-btn imd-btn-dl"><Download size={16} /> Download PDF</button>
                    {invoice.status === 'Unpaid' && (
                        <button className="imd-btn imd-btn-pay" onClick={() => navigate('/facility/billing')}>
                            <DollarSign size={16} /> Pay Now
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InvoiceDetail;
