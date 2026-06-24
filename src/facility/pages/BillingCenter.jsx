import React from 'react';
import './BillingCenter.css';
import { 
    ArrowLeft, 
    ShieldCheck, 
    Info, 
    Building2,
    Database,
    UserCircle,
    FileText,
    Calendar,
    DollarSign,
    CheckCircle2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BillingCenter = () => {
    const navigate = useNavigate();

    const handleProcessPayment = (e) => {
        e.preventDefault();
        // Handle payment processing logic here
        // Usually transitions to a success state or returns to timesheets
    };

    return (
        <div className="bc-container">
            <header className="bc-header">
                <div className="bc-header-info">
                    <h1>Billing Center</h1>
                    <p>Payment details to make payments for professionals</p>
                </div>
                <button className="bc-go-back" onClick={() => navigate('/facility/timesheets')}>
                    <ArrowLeft size={16} /> Go Back
                </button>
            </header>

            <div className="bc-profile-banner">
                <div className="bc-profile-left">
                    <div className="bc-avatar-circle">SJ</div>
                    <div className="bc-profile-info">
                        <h3>Sarah Johnson</h3>
                        <p>Registered Nurse (RN) • License: RN-CA-123456</p>
                    </div>
                </div>
                <div className="bc-profile-right">
                    <div className="bc-translucent-box">
                        <label>INVOICE NUMBER</label>
                        <strong>INV-2026-002</strong>
                    </div>
                    <div className="bc-translucent-box">
                        <label>WORK PERIOD</label>
                        <strong>Feb 1-7, 2026</strong>
                    </div>
                </div>
            </div>

            <div className="bc-verified-account">
                <div className="bc-verified-header">
                    <div className="bc-v-title">
                        <ShieldCheck size={20} color="#15803d" />
                        <h3>EDM Solutions Account</h3>
                    </div>
                    <span className="bc-badge-verified">VERIFIED</span>
                </div>
                
                <div className="bc-account-grid">
                    <div className="bc-acct-row"><label>Bank Name:</label><strong>Chase Bank</strong></div>
                    <div className="bc-acct-row"><label>Account Type:</label><strong>Checking</strong></div>
                    <div className="bc-acct-row"><label>Account Number:</label><strong>******5678</strong></div>
                    <div className="bc-acct-row"><label>Routing Number:</label><strong>021000021</strong></div>
                    <div className="bc-acct-row"><label>Account Holder:</label><strong>EDM Solutions</strong></div>
                </div>
            </div>

            <div className="bc-info-alert">
                <Info size={18} />
                <p>Payment will be sent directly to the professional's verified bank account via ACH transfer. Processing typically takes 1-2 business days.</p>
            </div>

            {/* Split Layout for Form vs Summary */}
            <div className="bc-split-layout">
                {/* LEFT: FORM */}
                <div className="bc-form-container">
                    <div className="bc-form-header">
                        <h2>Facility Payment Information</h2>
                        <p>Enter your facility's payment details</p>
                    </div>

                    <form onSubmit={handleProcessPayment}>
                        <div className="bc-form-section">
                            <div className="bc-section-title">
                                <Building2 size={18} color="#003366" /> <h3>Facility Details</h3>
                            </div>
                            <div className="bc-input-grid">
                                <div className="bc-field">
                                    <label>Facility Name <span className="bc-asterisk">*</span></label>
                                    <input type="text" defaultValue="Memorial Hospital" className="bc-input" />
                                </div>
                                <div className="bc-field">
                                    <label>Tax ID / EIN <span className="bc-asterisk">*</span></label>
                                    <input type="text" placeholder="XX-XXXXXXXX" className="bc-input" />
                                </div>
                            </div>
                        </div>

                        <div className="bc-form-section">
                            <div className="bc-section-title">
                                <Database size={18} color="#003366" /> <h3>Payment Source Account</h3>
                            </div>
                            <div className="bc-input-grid">
                                <div className="bc-field">
                                    <label>Bank Name <span className="bc-asterisk">*</span></label>
                                    <input type="text" placeholder="e.g. Bank of America" className="bc-input" />
                                </div>
                                <div className="bc-field">
                                    <label>Account Type <span className="bc-asterisk">*</span></label>
                                    <select className="bc-select">
                                        <option>Select account type</option>
                                    </select>
                                </div>
                                <div className="bc-field">
                                    <label>Account Number <span className="bc-asterisk">*</span></label>
                                    <input type="text" placeholder="Enter account number" className="bc-input" />
                                    <span className="bc-hint">Your facility's bank account</span>
                                </div>
                                <div className="bc-field">
                                    <label>Routing Number <span className="bc-asterisk">*</span></label>
                                    <input type="text" placeholder="9-digit routing number" className="bc-input" />
                                </div>
                                <div className="bc-field bc-col-span-2">
                                    <label>Account Holder Name <span className="bc-asterisk">*</span></label>
                                    <input type="text" placeholder="Name as it appears on account" className="bc-input" />
                                </div>
                            </div>
                        </div>

                        <div className="bc-form-section">
                            <div className="bc-section-title">
                                <UserCircle size={18} color="#003366" /> <h3>Authorized Person</h3>
                            </div>
                            <div className="bc-input-grid">
                                <div className="bc-field">
                                    <label>Full Name <span className="bc-asterisk">*</span></label>
                                    <input type="text" placeholder="Authorized person's name" className="bc-input" />
                                </div>
                                <div className="bc-field">
                                    <label>Title/Position <span className="bc-asterisk">*</span></label>
                                    <input type="text" placeholder="e.g., Finance Director" className="bc-input" />
                                </div>
                                <div className="bc-field">
                                    <label>Email Address <span className="bc-asterisk">*</span></label>
                                    <input type="email" placeholder="email@facility.com" className="bc-input" />
                                </div>
                                <div className="bc-field">
                                    <label>Phone Number <span className="bc-asterisk">*</span></label>
                                    <input type="text" placeholder="(XXX) XXX-XXXX" className="bc-input" />
                                </div>
                            </div>
                        </div>

                        <div className="bc-form-section">
                            <div className="bc-field bc-col-span-2">
                                <label>Payment Notes (Optional)</label>
                                <input type="text" placeholder="e.g. Reference number or additional notes" className="bc-input bc-full-wide" />
                            </div>
                        </div>

                        <div className="bc-form-actions">
                            <button type="button" className="bc-btn-cancel">Cancel</button>
                            <button type="submit" className="bc-btn-submit">Process Payment</button>
                        </div>
                    </form>
                </div>

                {/* RIGHT: PAYMENT SUMMARY */}
                <div className="bc-summary-container">
                    <h2 className="bc-summary-title">Payment Summary</h2>
                    
                    <div className="bc-summary-rows">
                        <div className="bc-summary-line">
                            <span>Regular Hours (40 hrs @ $45/hr):</span>
                            <strong>$1,800.00</strong>
                        </div>
                        <div className="bc-summary-line">
                            <span>Overtime (8 hrs @ $67.50/hr):</span>
                            <strong>$540.00</strong>
                        </div>
                        <div className="bc-summary-line red">
                            <span>Breaks Deduction:</span>
                            <strong>-$150.00</strong>
                        </div>
                        
                        <div className="bc-summary-divider"></div>
                        
                        <div className="bc-summary-line subtotal">
                            <span>Subtotal:</span>
                            <strong>$2,190.00</strong>
                        </div>
                        
                        <div className="bc-summary-line platform">
                            <span>Platform Fee (3%):</span>
                            <strong>$65.70</strong>
                        </div>
                        
                        <div className="bc-summary-fees-box">
                            <div className="bc-summary-line yellow">
                                <span>ACH Processing Fee:</span>
                                <strong>$0.50</strong>
                            </div>
                            <div className="bc-summary-line yellow">
                                <span>Service Fee:</span>
                                <strong>$114.30</strong>
                            </div>
                        </div>
                        
                        <div className="bc-summary-divider-solid"></div>
                        
                        <div className="bc-summary-total">
                            <span>Total Payment:</span>
                            <strong className="bc-total-green">$2,370.00</strong>
                        </div>
                        
                        <div className="bc-summary-divider-solid"></div>
                        
                        <div className="bc-payment-details-footer">
                            <h4>Payment Details:</h4>
                            <ul>
                                <li>Professional receives: $2,190.00</li>
                                <li>Processing time: 1-2 business days</li>
                                <li>Payment method: ACH Transfer</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BillingCenter;
