import React, { useState } from 'react';
import './Timesheets.css';
import { 
    CheckCircle, 
    AlertCircle,
    Clock,
    DollarSign,
    Download,
    ArrowLeft
} from 'lucide-react';

const TimesheetsEmpty = () => {
    const [activeTab, setActiveTab] = useState('All');

    const stats = [
        { label: 'Pending Review', value: '12', color: '#f59e0b', icon: <AlertCircle size={20} color="#ea580c" />, bg: '#ffedd5' },
        { label: 'Approved', value: '48', color: '#10b981', icon: <CheckCircle size={20} color="#15803d" />, bg: '#dcfce7' },
        { label: 'Total Hours', value: '1,248', color: '#3b82f6', icon: <Clock size={20} color="#2563eb" />, bg: '#eff6ff' },
        { label: 'This Period', value: '$48.3K', color: '#a855f7', icon: <DollarSign size={20} color="#9333ea" />, bg: '#f3e8ff' },
    ];

    return (
        <div className="tm-container">
            <header className="tm-header">
                <div className="tm-header-left">
                    <h1>Timesheets</h1>
                    <p>Timesheet Review & Approval</p>
                </div>
                <button className="tm-go-back" onClick={() => window.history.back()}>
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
                {['All', 'Pending', 'Not Submitted', 'Approved', 'Rejected Timesheets'].map(tab => (
                    <button 
                        key={tab}
                        className={`tm-tab ${activeTab === tab ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* EMPTY STATE TRIGGERED HERE */}
            <div style={{
                background: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                padding: '32px 24px',
                textAlign: 'left',
                color: '#003366',
                fontWeight: '800',
                fontSize: '1.25rem'
            }}>
                No Timesheets Available
            </div>
            
        </div>
    );
};

export default TimesheetsEmpty;
