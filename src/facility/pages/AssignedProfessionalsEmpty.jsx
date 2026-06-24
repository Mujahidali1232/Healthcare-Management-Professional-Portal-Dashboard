import React, { useState } from 'react';
import './AssignedProfessionals.css';
import { 
    Search, 
    Filter, 
    LogOut,
    User
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AssignedProfessionalsEmpty = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('All');

    return (
        <div className="ap-page-wrapper">
            <header className="ap-dashboard-header">
                <div className="ap-header-info">
                    <h1>Assigned Professionals</h1>
                    <p>Manage your facility operations</p>
                </div>
                <div className="ap-header-actions">
                    <button className="ap-exit-portal-btn" onClick={() => window.history.back()}>
                        <LogOut size={16} /> Exit Portal
                    </button>
                </div>
            </header>

            <div className="ap-content-wrapper">
                <div className="ap-header-box">
                    <div className="ap-box-left">
                        <h2>Assigned Professionals</h2>
                        <p>Manage and communicate with your healthcare staff</p>
                    </div>
                    <div className="ap-box-right">
                        <button className="ap-btn-applicants" onClick={() => navigate('/facility/applicants')}>
                            <User size={16} /> Applicants
                        </button>
                    </div>

                    <div className="ap-filter-row">
                        <div className="ap-search-box-wide">
                            <Search size={18} color="#64748b" />
                            <input type="text" placeholder="Search by name, role, or specialization..." disabled />
                        </div>
                        <button className="ap-btn-filter-dark" disabled>
                            <Filter size={16} /> Filter
                        </button>
                    </div>

                    <div className="ap-tabs-row" style={{ marginTop: '24px' }}>
                        {['All', 'Active', 'Working'].map(tab => (
                            <button 
                                key={tab} 
                                className={`ap-tab-btn ${activeTab === tab ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* EMPTY STATE HERE */}
                <div style={{
                    background: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '32px 24px',
                    textAlign: 'left',
                    marginTop: '24px',
                    color: '#003366',
                    fontWeight: '800',
                    fontSize: '1.25rem'
                }}>
                    No Professionals Available
                </div>
            </div>
        </div>
    );
};

export default AssignedProfessionalsEmpty;
