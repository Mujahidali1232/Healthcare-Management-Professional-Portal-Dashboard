import React from 'react';
import './Dashboard.css';
import { 
    Users, 
    Clock, 
    DollarSign, 
    TrendingUp, 
    Bell,
    MessageSquare,
    LogOut,
    ArrowRight,
    AlertCircle,
    Check
} from 'lucide-react';

const Dashboard = () => {
    const stats = [
        { title: 'Active Professionals', value: '03', sub: '+3 this week', icon: <Users size={24} color="#ffffff" />, bg: '#3b82f6' },
        { title: 'Pending Timesheets', value: '02', sub: 'Awaiting approval', icon: <Clock size={24} color="#ffffff" />, bg: '#f97316' },
        { title: "This Month's Billing", value: '$10,350', sub: '+12% from last month', icon: <DollarSign size={24} color="#ffffff" />, bg: '#10b981' },
        { title: 'Open Shift Requests', value: '3', sub: '4 urgent', icon: <TrendingUp size={24} color="#ffffff" />, bg: '#a855f7' },
    ];

    const upcomingShifts = [
        { id: 1, date: 'Feb 9, 2026', time: 'Day Shift (7AM - 3PM)', role: 'Registered Nurse', staff: 'Sarah Johnson', status: 'Confirmed' },
        { id: 2, date: 'Feb 9, 2026', time: 'Night Shift (11PM - 7AM)', role: 'LPN', staff: 'Michael Chen', status: 'Confirmed' },
        { id: 3, date: 'Feb 10, 2026', time: 'Day Shift (7AM - 3PM)', role: 'CNA', staff: 'Emily Davis', status: 'Confirmed' },
        { id: 4, date: 'Feb 10, 2026', time: 'Evening Shift (3PM - 11PM)', role: 'Registered Nurse', staff: 'Unassigned', status: 'Open' },
    ];

    const recentTimesheets = [
        { id: 1, name: 'Sarah Johnson', role: 'RN', dates: 'Feb 1-7, 2026', hours: '40 hours', status: 'Pending' },
        { id: 2, name: 'Michael Chen', role: 'LPN', dates: 'Feb 1-7, 2026', hours: '36 hours', status: 'Pending' },
        { id: 3, name: 'Emily Davis', role: 'CNA', dates: 'Feb 1-7, 2026', hours: '40 hours', status: 'Approved' },
    ];

    return (
        <div className="dashboard-container">
            <header className="dash-header">
                <div className="dash-header-info">
                    <h1>Dashboard</h1>
                    <p>Manage your facility operations</p>
                </div>
                <div className="dash-header-actions">
                    <button className="dash-icon-btn">
                        <Bell size={20} />
                        <span className="dash-badge orange-bg">3</span>
                    </button>
                    <button className="dash-icon-btn">
                        <MessageSquare size={20} />
                        <span className="dash-badge blue-bg">5</span>
                    </button>
                    <button className="dash-exit-btn">
                        <LogOut size={16} /> Exit Portal
                    </button>
                </div>
            </header>

            <section className="dash-stats-grid">
                {stats.map((stat, i) => (
                    <div key={i} className="dash-stat-card">
                        <div className="dash-stat-icon" style={{ backgroundColor: stat.bg }}>
                            {stat.icon}
                        </div>
                        <div className="dash-stat-content">
                            <h3>{stat.value}</h3>
                            <p className="dash-stat-title">{stat.title}</p>
                            <div className="dash-divider"></div>
                            <span className="dash-stat-sub">{stat.sub}</span>
                        </div>
                    </div>
                ))}
            </section>

            <section className="dash-quick-actions">
                <h2>Quick Actions</h2>
                <div className="dash-qa-grid">
                    <button className="dash-qa-btn blue-fill">
                        <Users size={20} /> Request Staff
                    </button>
                    <button className="dash-qa-btn orange-fill">
                        <Clock size={20} /> Review Timesheets
                    </button>
                    <button className="dash-qa-btn white-outline">
                        <Users size={20} /> View Staff
                    </button>
                    <button className="dash-qa-btn white-outline">
                        <DollarSign size={20} /> View Invoices
                    </button>
                </div>
            </section>

            <div className="dash-main-split">
                <section className="dash-content-section">
                    <div className="dash-section-header">
                        <h2>Upcoming Shifts</h2>
                        <button className="dash-view-all">View All <ArrowRight size={14} /></button>
                    </div>
                    <div className="dash-cards-list">
                        {upcomingShifts.map(shift => (
                            <div key={shift.id} className="dash-shift-card">
                                <div className="dash-sc-top">
                                    <div className="dash-sc-date">
                                        <CalendarRange size={16} /> {shift.date}
                                    </div>
                                    <span className={`dash-status-badge ${shift.status.toLowerCase()}`}>
                                        {shift.status}
                                    </span>
                                </div>
                                <div className="dash-sc-body">
                                    <p className="dash-sc-time">{shift.time}</p>
                                    <p className="dash-sc-role">{shift.role}</p>
                                    <p className="dash-sc-staff">Assigned to: {shift.staff}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="dash-content-section">
                    <div className="dash-section-header">
                        <h2>Recent Timesheets</h2>
                        <button className="dash-view-all">View All <ArrowRight size={14} /></button>
                    </div>
                    <div className="dash-cards-list">
                        {recentTimesheets.map(ts => (
                            <div key={ts.id} className="dash-ts-card">
                                <div className="dash-ts-top">
                                    <div className="dash-ts-user">
                                        <strong>{ts.name}</strong>
                                        <span className="dash-ts-role">{ts.role}</span>
                                    </div>
                                    <div className={`dash-status-pill ${ts.status.toLowerCase()}`}>
                                        {ts.status === 'Pending' ? <><AlertCircle size={12} /> Pending</> : <><Check size={12} /> Approved</>}
                                    </div>
                                </div>
                                <div className="dash-ts-mid">
                                    <span className="dash-ts-dates">{ts.dates}</span>
                                    <strong className="dash-ts-hours">{ts.hours}</strong>
                                </div>
                                {ts.status === 'Pending' && (
                                    <div className="dash-ts-actions">
                                        <button className="dash-btn-approve">Approve</button>
                                        <button className="dash-btn-reject">Reject</button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

const CalendarRange = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>
    </svg>
);

export default Dashboard;
