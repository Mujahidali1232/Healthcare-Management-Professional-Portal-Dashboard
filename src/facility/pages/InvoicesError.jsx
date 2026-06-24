import React, { useState } from 'react';
import './Invoices.css';
import { 
    Search, 
    Filter, 
    LogOut,
    Eye,
    Download,
    DollarSign,
    FileText,
    ChevronDown,
    X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const InvoicesError = () => {
    const navigate = useNavigate();
    
    // We mock existing table data since the screenshot shows the blurred background contains the list.
    const invoices = [
        { id: 'INV-2026-001', staff: 'Sarah Johnson', facility: 'Memorial Hospital', dept: 'Emergency', date: '2026-03-01', added: 'Feb 15, 2026', amount: '$1,800.00', status: 'Unpaid' },
        { id: 'INV-2026-002', staff: 'Michael Chen', facility: 'St. Mary\'s', dept: 'ICU', date: '2026-03-01', added: 'Feb 15, 2026', amount: '$2,100.00', status: 'Unpaid' },
        { id: 'INV-2026-003', staff: 'Emma Davis', facility: 'General Med', dept: 'Pediatrics', date: '2026-02-15', added: 'Jan 31, 2026', amount: '$1,500.00', status: 'Unpaid' },
        { id: 'INV-2026-004', staff: 'Lisa Anderson', facility: 'Memorial Hospital', dept: 'Surgery', date: '2026-02-15', added: 'Jan 31, 2026', amount: '$2,400.00', status: 'Unpaid' },
        { id: 'INV-2026-005', staff: 'James Wilson', facility: 'St. Mary\'s', dept: 'Emergency', date: '2026-02-01', added: 'Jan 15, 2026', amount: '$1,800.00', status: 'Paid' },
        { id: 'INV-2026-006', staff: 'David Martinez', facility: 'General Med', dept: 'ICU', date: '2026-02-01', added: 'Jan 15, 2026', amount: '$2,100.00', status: 'Paid' }
    ];

    return (
        <div className="inv-page-wrapper">
            
            {/* INVOICE ERROR MODAL OVERLAY */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                background: 'rgba(15, 23, 42, 0.5)', /* dimmed background */
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 1000
            }}>
                <div style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '48px 32px',
                    width: '400px',
                    textAlign: 'center',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                }}>
                    <div style={{
                        width: '64px',
                        height: '64px',
                        background: '#ef4444',
                        borderRadius: '50%',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        margin: '0 auto 24px auto'
                    }}>
                        <X size={32} color="white" strokeWidth={3} />
                    </div>
                    <h2 style={{
                        color: 'black',
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        margin: 0,
                        lineHeight: '1.3'
                    }}>
                        Invoice Generation<br/>Failed. Please Try again.
                    </h2>
                </div>
            </div>

            <header className="inv-dashboard-header">
                <div className="inv-header-info">
                    <h1>Invoices</h1>
                    <p>Invoice Management</p>
                </div>
                <div className="inv-header-actions">
                    <button className="inv-exit-portal-btn" onClick={() => window.history.back()}>
                        <LogOut size={16} /> Exit Portal
                    </button>
                </div>
            </header>

            <div className="inv-content-wrapper">
                <div className="inv-stats-grid">
                    <div className="inv-stat-card">
                        <div className="inv-stat-header">
                            <div className="inv-icon-circle blue">
                                <DollarSign size={16} />
                            </div>
                            <span className="inv-stat-label">Total Outstanding</span>
                        </div>
                        <h2 className="inv-stat-value blue-text">$0</h2>
                    </div>
                    <div className="inv-stat-card">
                        <div className="inv-stat-header">
                            <div className="inv-icon-circle green">
                                <DollarSign size={16} />
                            </div>
                            <span className="inv-stat-label">Paid This Year</span>
                        </div>
                        <h2 className="inv-stat-value green-text">$0</h2>
                    </div>
                    <div className="inv-stat-card">
                        <div className="inv-stat-header">
                            <div className="inv-icon-circle purple">
                                <FileText size={16} />
                            </div>
                            <span className="inv-stat-label">Total Invoices</span>
                        </div>
                        <h2 className="inv-stat-value purple-text">0</h2>
                    </div>
                </div>

                <div className="inv-table-card">
                    <div className="inv-table-header-area">
                        <div className="inv-table-titles">
                            <h2>Weekly Invoices</h2>
                            <p>View and download your facility invoices</p>
                        </div>
                        
                        <div className="inv-filter-row">
                            <div className="inv-search-box">
                                <Search size={18} color="#94a3b8" />
                                <input type="text" placeholder="Search by name, role, or specialization..." />
                            </div>
                            <button className="inv-btn-filter">
                                <Filter size={16} /> Filter
                            </button>
                        </div>
                    </div>

                    <div className="inv-table-responsive">
                        <table className="inv-table">
                            <thead>
                                <tr>
                                    <th>Invoice #</th>
                                    <th>Staff Name</th>
                                    <th>Facility</th>
                                    <th>Department</th>
                                    <th>Date Added</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {invoices.map(inv => (
                                    <tr key={inv.id}>
                                        <td className="inv-strong-text">{inv.id}</td>
                                        <td className="inv-strong-text">{inv.staff}</td>
                                        <td>{inv.facility}</td>
                                        <td><span className="inv-dept-tag">{inv.dept}</span></td>
                                        <td>{inv.added}</td>
                                        <td className="inv-strong-text">{inv.amount}</td>
                                        <td>
                                            <span className={`inv-status-badge ${inv.status.toLowerCase()}`}>
                                                {inv.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button className="inv-action-btn-view">
                                                <Eye size={16} /> View Details
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvoicesError;
