import React, { useState } from 'react';
import { 
    Search, 
    Filter, 
    ChevronLeft, 
    ChevronRight, 
    ChevronsLeft, 
    ChevronsRight,
    Edit3,
    Trash2,
    Eye,
    XCircle,
    CheckCircle2,
    Clock,
    ArrowLeft,
    X,
    ChevronDown
} from 'lucide-react';
import './UserRoleManagement.css';

const UserRoleManagement = () => {
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const roles = [
        { id: 1, name: 'Sarah Johnson', email: 'sarah.johnson@example.com', facility: 'St. Mary\'s Hospital', dept: 'RN', role: 'Admin', joined: 'March 12, 2025', status: 'Active', auth: 'Approved' },
        { id: 2, name: 'Lisa Anderson', email: 'lisa.a@example.com', facility: 'St. Mary\'s Hospital', dept: 'PALS', role: 'User', joined: 'June 16, 2025', status: 'Inactive', auth: 'Pending' },
        { id: 3, name: 'Michael Chen', email: 'm.chen@example.com', facility: 'General Medical', dept: 'PN', role: 'User', joined: 'October 22, 2025', status: 'Pending', auth: 'Pending' },
        { id: 4, name: 'Emma Davis', email: 'emma@example.com', facility: 'City Hospital', dept: 'ACLS', role: 'Guest', joined: 'October 22, 2025', status: 'Active', auth: 'Pending' },
        { id: 5, name: 'James Wilson', email: 'james.w@example.com', facility: 'County Hospital', dept: 'BLS', role: 'Admin', joined: 'June 16, 2025', status: 'Inactive', auth: 'Pending', highlight: true },
        { id: 6, name: 'David Martinez', email: 'david.m@example.com', facility: 'Care Home Plus', dept: 'PN', role: 'User', joined: 'March 12, 2025', status: 'Inactive', auth: 'Approved' },
        { id: 7, name: 'Robert Taylor', email: 'robert.t@example.com', facility: 'General Medical', dept: 'RN', role: 'Guest', joined: 'August 22, 2025', status: 'Active', auth: 'Rejected' },
    ];

    const handleEditClick = (user) => {
        setSelectedUser(user);
        setIsEditModalOpen(true);
    };

    const handleSaveRole = () => {
        setIsEditModalOpen(false);
        setIsSuccessOpen(true);
        setTimeout(() => setIsSuccessOpen(false), 2000);
    };

    return (
        <div className="urm-container">
            {isSuccessOpen && (
                <div className="urm-modal-overlay">
                    <div className="urm-success-card">
                        <div className="urm-check-outer">
                            <CheckCircle2 size={48} color="#003366" />
                        </div>
                        <h3>User Role Successfully Updated</h3>
                    </div>
                </div>
            )}

            {isEditModalOpen && (
                <div className="urm-modal-overlay">
                    <div className="urm-edit-modal">
                        <button className="urm-close-btn" onClick={() => setIsEditModalOpen(false)}>
                            <X size={24} />
                        </button>
                        
                        <div className="urm-edit-header">
                            <h2>Edit User Role & Permissions</h2>
                            <p>Modify role and permissions for {selectedUser?.name}</p>
                        </div>

                        <div className="urm-user-info-banner">
                            <div className="urm-info-item">
                                <label>Name</label>
                                <span>{selectedUser?.name}</span>
                            </div>
                            <div className="urm-info-item">
                                <label>Email</label>
                                <span>{selectedUser?.email}</span>
                            </div>
                        </div>

                        <label className="urm-section-label">Select Role</label>
                        <div className="urm-role-grid">
                            <div className={`urm-role-card admin ${selectedUser?.role === 'Admin' ? 'active' : ''}`}>Admin</div>
                            <div className={`urm-role-card user ${selectedUser?.role === 'User' ? 'active' : ''}`}>User</div>
                            <div className={`urm-role-card guest ${selectedUser?.role === 'Guest' ? 'active' : ''}`}>Guest</div>
                        </div>

                        <div className="urm-role-description">
                            <strong>Role Description:</strong>
                            <p>Support-only access, can manage tickets and basic operations</p>
                        </div>

                        <label className="urm-section-label">Permissions</label>
                        <div className="urm-perms-list">
                            {[
                                { label: 'Request Staff', desc: 'Submit staff requests', checked: true },
                                { label: 'View Professionals', desc: 'View assigned professionals', checked: true },
                                { label: 'Manage Timesheets', desc: 'Handle timesheet operations', checked: true },
                                { label: 'Approve Timesheets', desc: 'Approve submitted timesheets', checked: false },
                                { label: 'View Invoices', desc: 'Access invoice information', checked: true },
                                { label: 'Messaging', desc: 'Send and receive messages', checked: false },
                                { label: 'Facility Profile', desc: 'Edit facility details', checked: false },
                            ].map((p, i) => (
                                <div key={i} className="urm-perm-item">
                                    <input type="checkbox" defaultChecked={p.checked} id={`perm-${i}`} />
                                    <div className="urm-perm-info">
                                        <h4>{p.label}</h4>
                                        <p>{p.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <label className="urm-section-label">Account Status</label>
                        <div className="urm-status-selection">
                            <button className={`urm-status-opt active ${selectedUser?.status === 'Active' ? 'active' : ''}`}>Active</button>
                            <button className={`urm-status-opt inactive ${selectedUser?.status === 'Inactive' ? 'active' : ''}`}>Inactive</button>
                        </div>

                        <div className="urm-modal-footer">
                            <button className="urm-btn-cancel" onClick={() => setIsEditModalOpen(false)}>Cancel</button>
                            <button className="urm-btn-save" onClick={handleSaveRole}>Save Changes</button>
                        </div>
                    </div>
                </div>
            )}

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
                        <input type="text" placeholder="Search by facility name, role, or specialization..." />
                    </div>
                    <button className="urm-filter-btn">
                        <Filter size={18} /> Filter
                    </button>
                </div>
            </div>

            <div className="urm-table-card">
                <h3>User Role Management</h3>
                <table className="urm-table">
                    <thead>
                        <tr>
                            <th>Status</th>
                            <th>Staff Name</th>
                            <th>Facility</th>
                            <th>Department</th>
                            <th>Role</th>
                            <th>Joined</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {roles.map(user => (
                            <tr key={user.id} className={user.highlight ? 'highlight' : ''}>
                                <td>
                                    <span className={`urm-status-pill urm-${user.status.toLowerCase()}`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td><strong>{user.name}</strong></td>
                                <td>{user.facility}</td>
                                <td><span className="urm-dept">{user.dept}</span></td>
                                <td>{user.role}</td>
                                <td>
                                    <div className="urm-joined">
                                        <span>{user.joined.split(',')[0]}</span>
                                        <small>{user.joined.split(',')[1]}</small>
                                    </div>
                                </td>
                                <td>
                                    <div className={`urm-auth-pill urm-${user.auth === 'Approved' ? 'approved' : user.auth === 'Pending' ? 'pnd' : 'rejected'}`}>
                                        {user.auth === 'Approved' && <CheckCircle2 size={14} />}
                                        {user.auth === 'Pending' && <Clock size={14} />}
                                        {user.auth === 'Rejected' && <XCircle size={14} />}
                                        {user.auth}
                                    </div>
                                </td>
                                <td>
                                    <div className="urm-table-actions">
                                        {user.auth === 'Approved' ? (
                                            <>
                                                <button className="urm-action-btn" onClick={() => handleEditClick(user)}>
                                                    <Edit3 size={16} />
                                                </button>
                                                <button className="urm-action-btn delete">
                                                    <Trash2 size={16} />
                                                </button>
                                            </>
                                        ) : (
                                            <button className="urm-action-btn" onClick={() => handleEditClick(user)}>
                                                <Eye size={16} />
                                            </button>
                                        )}
                                        {user.auth === 'Pending' && user.highlight && (
                                            <button className="urm-action-btn delete">
                                                <XCircle size={16} />
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="urm-pagination-footer">
                    <div className="urm-rows-per-page">
                        <span>Rows per page</span>
                        <div className="urm-rows-select">
                            10 <ChevronDown size={14} />
                        </div>
                        <span>of 140 rows</span>
                    </div>
                    <div className="urm-pagination-controls">
                        <button className="urm-page-btn"><ChevronsLeft size={16} /></button>
                        <button className="urm-page-btn"><ChevronLeft size={16} /></button>
                        <button className="urm-page-btn active">1</button>
                        <button className="urm-page-btn">2</button>
                        <button className="urm-page-btn">3</button>
                        <span className="urm-page-btn" style={{ border: 'none' }}>...</span>
                        <button className="urm-page-btn">10</button>
                        <button className="urm-page-btn"><ChevronRight size={16} /></button>
                        <button className="urm-page-btn"><ChevronsRight size={16} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserRoleManagement;
