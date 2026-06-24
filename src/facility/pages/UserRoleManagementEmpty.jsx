import React from 'react';
import { 
    Search, 
    Filter, 
    ChevronLeft, 
    ChevronRight, 
    ChevronsLeft, 
    ChevronsRight,
    ArrowLeft,
    ChevronDown
} from 'lucide-react';
import './UserRoleManagement.css';

const UserRoleManagementEmpty = () => {
    return (
        <div className="urm-container">
            <header className="urm-header">
                <div className="urm-header-left">
                    <h1>User Role Management</h1>
                    <p>Manage your facility operations</p>
                </div>
                <button className="urm-go-back-btn" onClick={() => window.history.back()}>
                    <ArrowLeft size={16} /> Go Back
                </button>
            </header>

            <div className="urm-banner-card">
                <div className="urm-banner-content">
                    <h2>Manage Facility Roles</h2>
                    <p>Manage and handle requests made by professionals</p>
                </div>

                <div className="urm-filter-row">
                    <div className="urm-search-box">
                        <Search size={20} color="#94a3b8" />
                        <input type="text" placeholder="Search by facility name, role, or specialization..." disabled />
                    </div>
                    <button className="urm-filter-btn" disabled>
                        <Filter size={18} /> Filter
                    </button>
                </div>
            </div>

            <div className="urm-table-card">
                <h3>Shift Requests</h3>
                
                {/* EMPTY STATE TRIGGERED HERE */}
                <div style={{
                    background: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '24px',
                    textAlign: 'left',
                    marginTop: '16px',
                    color: '#003366',
                    fontWeight: '700',
                    fontSize: '1.25rem'
                }}>
                    No Requests Available
                </div>
                
                <div className="urm-pagination-footer" style={{ marginTop: '24px' }}>
                    <div className="urm-rows-per-page">
                        <span>Rows per page</span>
                        <div className="urm-rows-select" style={{ opacity: 0.5 }}>
                            10 <ChevronDown size={14} />
                        </div>
                        <span>of 0 rows</span>
                    </div>
                    <div className="urm-pagination-controls" style={{ opacity: 0.5 }}>
                        <button className="urm-page-btn"><ChevronsLeft size={16} /></button>
                        <button className="urm-page-btn"><ChevronLeft size={16} /></button>
                        <button className="urm-page-btn active">1</button>
                        <button className="urm-page-btn"><ChevronRight size={16} /></button>
                        <button className="urm-page-btn"><ChevronsRight size={16} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserRoleManagementEmpty;
