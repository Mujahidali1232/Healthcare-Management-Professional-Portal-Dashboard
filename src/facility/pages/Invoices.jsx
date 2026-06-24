import React, { useState } from 'react';
import './Invoices.css';
import { 
    Search, 
    Filter, 
    LogOut,
    Eye,
    FileText,
    DollarSign
} from 'lucide-react';
import InvoiceDetail from '../components/InvoiceDetail';

const Invoices = () => {
    const [selectedInvoice, setSelectedInvoice] = useState(null);

    const stats = [
        { label: 'Total Outstanding', value: '$12,340', valClass: 'inc-val-blue', iconClass: 'inc-icon-blue', icon: <DollarSign size={20} color="white" /> },
        { label: 'Paid This Year', value: '$94,230', valClass: 'inc-val-green', iconClass: 'inc-icon-green', icon: <DollarSign size={20} color="white" /> },
        { label: 'Total Invoices', value: '52', valClass: 'inc-val-purple', iconClass: 'inc-icon-purple', icon: <FileText size={20} color="white" /> }
    ];

    const invoices = [
        { id: 'INV-2026-001', staff: 'Sarah Johnson', hospital: 'St. Mary\'s Hospital', period: 'Feb 1-7, 2026', schedule: '07:00 AM - 03:00 PM', duration: '8h Shift', amount: '$1800', status: 'Unpaid' },
        { id: 'INV-2026-001', staff: 'Lisa Anderson', hospital: 'St. Mary\'s Hospital', period: 'Feb 1-7, 2026', schedule: '08:00 AM - 04:00 PM', duration: '8h', amount: '$1900', status: 'Unpaid' },
        { id: 'INV-2026-001', staff: 'Michael Chen', hospital: 'General Medical', period: 'Feb 1-7, 2026', schedule: '08:00 AM - 04:00 PM', duration: '8h', amount: '$2000', status: 'Unpaid' },
        { id: 'INV-2026-001', staff: 'Emma Davis', hospital: 'City Hospital', period: 'Feb 1-7, 2026', schedule: '02:00 PM - 10:00 PM', duration: '8h', amount: '$1800', status: 'Unpaid' },
        { id: 'INV-2026-001', staff: 'James Wilson', hospital: 'County Hospital', period: 'Feb 1-7, 2026', schedule: '10:00 PM - 06:00 AM', duration: '8h', amount: '$1800', status: 'Unpaid' },
        { id: 'INV-2026-001', staff: 'David Martinez', hospital: 'Care Home Plus', period: 'Feb 1-7, 2026', schedule: '08:00 AM - 04:00 PM', duration: '8h', amount: '$1800', status: 'Paid' },
        { id: 'INV-2026-001', staff: 'Robert Taylor', hospital: 'General Medical', period: 'Feb 1-7, 2026', schedule: '12:00 PM - 08:00 PM', duration: '8h', amount: '$1800', status: 'Paid' },
    ];

    return (
        <div className="inc-container">
            {selectedInvoice && <InvoiceDetail invoice={selectedInvoice} onClose={() => setSelectedInvoice(null)} />}
            
            <header className="inc-header">
                <div className="inc-header-info">
                    <h1>Invoices</h1>
                    <p>Invoice Management</p>
                </div>
                <button className="inc-exit-btn">
                    <LogOut size={16} /> Exit Portal
                </button>
            </header>

            <div className="inc-stats-row">
                {stats.map((stat, i) => (
                    <div key={i} className="inc-stat-card">
                        <div className="inc-stat-top">
                            <div className={`inc-stat-badge ${stat.iconClass}`}>
                                {stat.icon}
                            </div>
                            <span className="inc-stat-label">{stat.label}</span>
                        </div>
                        <h2 className={stat.valClass}>{stat.value}</h2>
                    </div>
                ))}
            </div>

            <div className="inc-table-card">
                <div className="inc-table-header">
                    <h2>Weekly Invoices</h2>
                    <p>View and download your facility invoices</p>
                </div>

                <div className="inc-search-row">
                    <div className="inc-search-box">
                        <Search size={18} color="#64748b" />
                        <input type="text" placeholder="Search by name, role, or specialization..." />
                    </div>
                    <button className="inc-filter-btn">
                        <Filter size={18} /> Filter
                    </button>
                </div>

                <div className="inc-table-wrapper">
                    <table className="inc-table">
                        <thead>
                            <tr>
                                <th>Invoice #</th>
                                <th>Staff Name</th>
                                <th>Facility</th>
                                <th>Period</th>
                                <th>Scheduled</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th align="right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoices.map((inv, i) => (
                                <tr key={i}>
                                    <td>{inv.id}</td>
                                    <td><strong>{inv.staff}</strong></td>
                                    <td>{inv.hospital}</td>
                                    <td>{inv.period}</td>
                                    <td>
                                        <div className="inc-sched-time">{inv.schedule}</div>
                                        <div className="inc-sched-dur">{inv.duration}</div>
                                    </td>
                                    <td>{inv.amount}</td>
                                    <td>
                                        <span className={`inc-badge-status inc-${inv.status.toLowerCase()}`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td align="right">
                                        <button 
                                            className="inc-view-btn"
                                            onClick={() => setSelectedInvoice(inv)}
                                        >
                                            <Eye size={14} /> View Details
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Invoices;
