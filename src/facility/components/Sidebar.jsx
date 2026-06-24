import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
    LayoutGrid, 
    UserPlus, 
    Users, 
    Clock, 
    FileCheck, 
    FileText, 
    Building2, 
    Bell, 
    MessageSquare, 
    ChevronDown, 
    ArrowLeft, 
    LogOut,
    User
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const navigate = useNavigate();
    const [shiftOpen, setShiftOpen] = useState(true);
    const [profileOpen, setProfileOpen] = useState(true);

    const SignalIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/>
            <circle cx="12" cy="12" r="2" fill="currentColor"/>
        </svg>
    );

    const menuItems = [
        { name: 'Dashboard', icon: <LayoutGrid size={20} />, path: 'dashboard' },
        { 
            name: 'Shift Management', 
            icon: <UserPlus size={20} />, 
            path: 'shifts',
            hasSubmenu: true,
            isOpen: shiftOpen,
            toggle: () => setShiftOpen(!shiftOpen),
            submenu: [
                { name: 'Shift Status', icon: <SignalIcon />, path: 'shifts-status' },
                { name: 'Applicants', icon: <Users size={18} />, path: 'applicants' }
            ]
        },
        { name: 'Assigned Professionals', icon: <Users size={20} />, path: 'professionals' },
        { name: 'Timesheets', icon: <Clock size={20} />, path: 'timesheets' },
        { name: 'Timesheet Approvals', icon: <FileCheck size={20} />, path: 'timesheets-activity' },
        { name: 'Invoices', icon: <FileText size={20} />, path: 'invoices' },
        { name: 'Messaging', icon: <MessageSquare size={20} />, path: 'messaging' },
        { name: 'Notifications', icon: <Bell size={20} />, path: 'notifications' },
        { 
            name: 'Facility Profile', 
            icon: <Building2 size={20} />, 
            path: 'profile',
            hasSubmenu: true,
            isOpen: profileOpen,
            toggle: () => setProfileOpen(!profileOpen),
            submenu: [
                { name: 'User Role Managment', icon: <User size={18} fill="currentColor" strokeWidth={2}/>, path: 'role-management' }
            ]
        },
    ];

    return (
        <aside className="facility-sidebar">
            <div className="sidebar-header">
                <div className="facility-brand">
                    <div className="brand-icon">
                        <Building2 size={22} color="white" />
                    </div>
                    <div className="brand-text">
                        <h3>Facility Portal</h3>
                        <span>Memorial Hospital</span>
                    </div>
                </div>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item, index) => (
                    <div key={index} className="menu-group">
                        {item.hasSubmenu ? (
                            <>
                                <NavLink 
                                    to={item.path}
                                    className={({ isActive }) => `menu-item has-submenu ${isActive || item.isOpen ? 'active-parent' : ''}`}
                                    onClick={(e) => {
                                        item.toggle();
                                    }}
                                >
                                    <div className="item-main">
                                        <span className="item-icon">{item.icon}</span>
                                        <span className="item-text">{item.name}</span>
                                    </div>
                                    <ChevronDown className={`submenu-arrow ${item.isOpen ? 'rotated' : ''}`} size={16} />
                                </NavLink>
                                {item.isOpen && (
                                    <div className="submenu">
                                        {item.submenu.map((sub, idx) => (
                                            <NavLink 
                                                key={idx}
                                                to={sub.path}
                                                className={({ isActive }) => `submenu-item ${isActive ? 'active-sub' : ''}`}
                                            >
                                                <span className="sub-icon">{sub.icon}</span>
                                                <span className="sub-text">{sub.name}</span>
                                            </NavLink>
                                        ))}
                                    </div>
                                )}
                            </>
                        ) : (
                            <NavLink 
                                to={item.path}
                                className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}
                            >
                                <div className="item-main">
                                    <span className="item-icon">{item.icon}</span>
                                    <span className="item-text">{item.name}</span>
                                </div>
                            </NavLink>
                        )}
                    </div>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="footer-links">
                    <button className="back-portals-btn" onClick={() => navigate('/portals')}>
                        <span><ArrowLeft size={16} strokeWidth={2.5} /></span>
                        Back to Portals
                    </button>
                    <button className="logout-link" onClick={() => navigate('/facility/auth')}>
                        <LogOut size={18} strokeWidth={2.5} /> Logout
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
