import React from 'react';
import { 
    LogOut, 
    Bell, 
    CheckCircle2, 
    Clock, 
    AlertCircle, 
    FileText, 
    UserPlus,
    Calendar,
    ChevronDown
} from 'lucide-react';
import './Notifications.css';

const Notifications = () => {
    const stats = [
        { label: 'Unread', value: '3', color: '#003366' },
        { label: 'Timesheets', value: '2', color: '#f59e0b' },
        { label: 'Urgent', value: '1', color: '#ef4444' },
        { label: 'This Week', value: '48', color: '#3b82f6' }
    ];

    const notificationItems = [
        {
            id: 1,
            type: 'timesheet',
            title: 'New Timesheet Submitted',
            desc: 'Sarah Johnson submitted a timesheet for Feb 1-7, 2026 (40 hours)',
            time: '5 minutes ago',
            icon: <Clock size={20} color="#f59e0b" />,
            bg: '#fff7ed',
            isNew: true
        },
        {
            id: 2,
            type: 'shift',
            title: 'Shift Confirmed',
            desc: 'Michael Chen confirmed the night shift on Feb 9, 2026',
            time: '1 hour ago',
            icon: <UserPlus size={20} color="#3b82f6" />,
            bg: '#eff6ff',
            isNew: true
        },
        {
            id: 3,
            type: 'urgent',
            title: 'Urgent Shift Request',
            desc: 'Emergency Department needs 2 RNs for tomorrow\'s day shift',
            time: '2 hours ago',
            icon: <AlertCircle size={20} color="#ef4444" />,
            bg: '#fef2f2',
            isNew: true
        },
        {
            id: 4,
            type: 'approval',
            title: 'Timesheet Approved',
            desc: 'You approved Emily Davis\'s timesheet for Feb 1-7, 2026',
            time: '3 hours ago',
            icon: <CheckCircle2 size={20} color="#10b981" />,
            bg: '#f0fdf4',
            isNew: false
        },
        {
            id: 5,
            type: 'invoice',
            title: 'New Invoice Generated',
            desc: 'Invoice INV-2026-002 is ready for review ($12,340)',
            time: '1 day ago',
            icon: <FileText size={20} color="#a855f7" />,
            bg: '#f5f3ff',
            isNew: false
        }
    ];

    return (
        <div className="nt-container">
            <header className="nt-header">
                <div className="nt-header-left">
                    <h1>Notifications</h1>
                    <p>Manage your facility operations</p>
                </div>
                <button className="nt-exit-btn" onClick={() => window.history.back()}>
                    <LogOut size={16} /> Exit Portal
                </button>
            </header>

            <div className="nt-banner-card">
                <div className="nt-banner-inner">
                    <div className="nt-banner-content">
                        <h2>Notifications</h2>
                        <p>Stay updated with important facility activities</p>
                    </div>
                    <button className="nt-mark-read-btn">Mark All as Read</button>
                </div>
            </div>

            <div className="nt-stats-row">
                {stats.map((stat, i) => (
                    <div key={i} className="nt-stat-card">
                        <span className="val" style={{ color: stat.color }}>{stat.value}</span>
                        <span className="label">{stat.label}</span>
                    </div>
                ))}
            </div>

            <div className="nt-listing">
                {notificationItems.map(notif => (
                    <div key={notif.id} className={`nt-item ${notif.isNew ? 'unread' : 'read'}`}>
                        <div className="nt-icon-box" style={{ backgroundColor: notif.bg }}>
                            {notif.icon}
                        </div>
                        <div className="nt-main">
                            <div className="nt-item-header">
                                <h3>{notif.title}</h3>
                                {notif.isNew && <span className="nt-new-tag">New</span>}
                            </div>
                            <p className="nt-desc">{notif.desc}</p>
                            <div className="nt-time-row">
                                <Bell size={12} /> {notif.time}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="nt-footer">
                <button className="nt-load-more-btn">Load More Notifications</button>
            </div>
        </div>
    );
};

export default Notifications;
