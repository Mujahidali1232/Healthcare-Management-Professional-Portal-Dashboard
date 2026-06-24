import React, { useState } from 'react';
import { 
    Search, 
    LogOut, 
    MessageSquare, 
    Star, 
    Paperclip, 
    Send, 
    X,
    MoreVertical,
    ChevronDown,
    Clock,
    CheckCheck,
    Mail
} from 'lucide-react';
import './Messaging.css';

const Messaging = () => {
    const [activeTab, setActiveTab] = useState('All');
    const [selectedChat, setSelectedChat] = useState(1);
    const [showNewMessage, setShowNewMessage] = useState(false);

    const conversations = [
        {
            id: 1,
            name: 'Sarah Johnson',
            role: 'Registered Nurse',
            initials: 'S',
            snippet: 'Thank you for approving my timesheet. Looking fo...',
            time: '10 minutes ago',
            unread: 0,
            starred: true,
            color: '#003366'
        },
        {
            id: 2,
            name: 'Michael Chen',
            role: 'Licensed Practical Nurse',
            initials: 'M',
            snippet: 'Can I request a schedule change for Friday? I hav...',
            time: '2 hours ago',
            unread: 2,
            starred: false,
            color: '#003366'
        },
        {
            id: 3,
            name: 'James Wilson',
            role: 'Registered Nurse',
            initials: 'J',
            snippet: 'Received the updated ICU protocols. Will review be...',
            time: 'Yesterday',
            unread: 0,
            starred: false,
            color: '#003366'
        },
        {
            id: 4,
            name: 'Emily Rodriguez',
            role: 'Physical Therapist',
            initials: 'E',
            snippet: 'Equipment request submitted for rehab departmen...',
            time: '2 days ago',
            unread: 1,
            starred: true,
            color: '#003366'
        }
    ];

    const currentMessages = [
        {
            id: 1,
            sender: 'Memorial Hospital',
            time: 'Feb 10, 2026 2:30 PM',
            text: 'Hi! I wanted to follow up on my timesheet submission for last week. Has it been reviewed?',
            type: 'sent',
            status: 'read'
        },
        {
            id: 2,
            sender: 'Memorial Hospital',
            time: 'Feb 10, 2026 3:15 PM',
            text: 'Yes, I\'ve reviewed and approved your timesheet. It\'s now with admin for final processing. You should see payment within 5 business days.',
            type: 'sent',
            status: 'read'
        }
    ];

    const receivedMessage = {
        id: 3,
        sender: 'Sarah Johnson',
        time: 'Feb 11, 2026 9:45 AM',
        text: 'Thank you for approving my timesheet. Looking forward to next week\'s shifts.',
        type: 'received'
    };

    const handleTabClick = (tab) => {
        setActiveTab(tab);
    };

    const handleConvClick = (id) => {
        setSelectedChat(id);
    };

    const getRecipient = () => {
        return conversations.find(c => c.id === selectedChat);
    };

    return (
        <div className="msg-container">
            {showNewMessage && <NewMessageModal onClose={() => setShowNewMessage(false)} />}
            
            <header className="msg-header">
                <div className="msg-header-left">
                    <h1>Messaging</h1>
                    <p>Manage your facility operations</p>
                </div>
                <button className="msg-exit-btn" onClick={() => window.history.back()}>
                    <LogOut size={16} /> Exit Portal
                </button>
            </header>

            <div className="msg-banner-card">
                <div className="msg-banner-content">
                    <h2>Messages</h2>
                    <p>Communicate with your assigned professionals</p>
                </div>
                <button className="msg-new-btn" onClick={() => setShowNewMessage(true)}>
                    <MessageSquare size={18} /> New Message
                </button>
            </div>

            <div className="msg-layout">
                {/* Left Panel: Conversation List */}
                <div className="msg-left-panel">
                    <div className="msg-search-area">
                        <div className="msg-search-box">
                            <Search size={18} color="#94a3b8" />
                            <input type="text" placeholder="Search conversations..." />
                        </div>
                    </div>
                    
                    <div className="msg-tabs-row">
                        <button 
                            className={`msg-tab ${activeTab === 'All' ? 'active' : ''}`}
                            onClick={() => handleTabClick('All')}
                        >All</button>
                        <button 
                            className={`msg-tab ${activeTab === 'Unread' ? 'active' : ''}`}
                            onClick={() => handleTabClick('Unread')}
                        >Unread (3)</button>
                        <button 
                            className={`msg-tab ${activeTab === 'Starred' ? 'active' : ''}`}
                            onClick={() => handleTabClick('Starred')}
                        ><Star size={16} /></button>
                    </div>

                    <div className="msg-conv-list">
                        {conversations.map(conv => (
                            <div 
                                key={conv.id} 
                                className={`msg-conv-item ${selectedChat === conv.id ? 'active' : ''}`}
                                onClick={() => handleConvClick(conv.id)}
                            >
                                <div className="msg-avatar" style={{ backgroundColor: conv.color }}>
                                    {conv.initials}
                                </div>
                                <div className="msg-item-body">
                                    <div className="msg-item-top">
                                        <h3>{conv.name}</h3>
                                        {conv.unread > 0 && <span className="msg-unread-badge">{conv.unread}</span>}
                                    </div>
                                    <p className="msg-item-role">{conv.role}</p>
                                    <p className="msg-item-snippet">{conv.snippet}</p>
                                    <div className="msg-item-footer">
                                        <span>10 minutes ago</span>
                                        {conv.starred && <Star size={14} className="msg-item-star" fill="#f59e0b" />}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Panel: Chat Window */}
                <div className="msg-chat-panel">
                    {!selectedChat ? (
                        <div className="msg-empty-state">
                            <MessageSquare size={80} color="#e2e8f0" />
                            <h3>No Conversation Selected</h3>
                            <p>Select a conversation from the list to start messaging</p>
                            <button className="msg-start-btn" onClick={() => setShowNewMessage(true)}>
                                <MessageSquare size={16} /> Start New Conversation
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="msg-chat-header">
                                <div className="msg-avatar" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>
                                    {getRecipient()?.initials}
                                </div>
                                <div className="msg-chat-info">
                                    <h3>{getRecipient()?.name}</h3>
                                    <p>{getRecipient()?.role}</p>
                                </div>
                                <button className="msg-more-btn"><MoreVertical size={20} /></button>
                            </div>

                            <div className="msg-chat-body">
                                {currentMessages.map(msg => (
                                    <div key={msg.id} className={`msg-bubble-group ${msg.type}`}>
                                        <div className="msg-bubble">
                                            <div className="msg-bubble-meta">
                                                <span>{msg.sender}</span>
                                                <span>{msg.time}</span>
                                            </div>
                                            <p className="msg-text">{msg.text}</p>
                                            {msg.type === 'sent' && (
                                                <div className="msg-status-icons">
                                                    <CheckCheck size={14} color="#60a5fa" />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                                
                                <div className="msg-date-sep">
                                    <span>Feb 11, 2026 9:45 AM</span>
                                </div>
                                
                                <div className={`msg-bubble-group received`}>
                                    <div className="msg-bubble">
                                        <div className="msg-bubble-meta">
                                            <span>{receivedMessage.sender}</span>
                                            <span>{receivedMessage.time}</span>
                                        </div>
                                        <p className="msg-text">{receivedMessage.text}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="msg-input-area">
                                <div className="msg-input-box">
                                    <button className="msg-attach-btn"><Paperclip size={18} /></button>
                                    <textarea placeholder="Type your message..." rows="1"></textarea>
                                    <button className="msg-send-btn"><Send size={18} /></button>
                                </div>
                                <p className="msg-input-hint">Press Enter to send, Shift+Enter for new line</p>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

const NewMessageModal = ({ onClose }) => {
    return (
        <div className="msg-modal-overlay">
            <div className="msg-modal">
                <div className="msg-modal-header">
                    <div className="msg-m-title">
                        <h2>New Message</h2>
                        <p>Send a message to a professional</p>
                    </div>
                    <button className="msg-m-close" onClick={onClose}><X size={24} /></button>
                </div>

                <div className="msg-m-body">
                    <div className="msg-form-group">
                        <label>Recipient *</label>
                        <div className="msg-select-box">
                            <span>Sarah Johnson</span>
                            <ChevronDown size={18} color="#64748b" />
                        </div>
                    </div>
                    <div className="msg-form-group">
                        <label>Subject *</label>
                        <input type="text" className="msg-input-field" defaultValue="Shift" />
                    </div>
                    <div className="msg-form-group">
                        <label>Message *</label>
                        <textarea className="msg-input-field" placeholder="Type your message..." rows="6"></textarea>
                    </div>

                    <div className="msg-m-actions">
                        <button className="msg-btn-cancel" onClick={onClose}>Cancel</button>
                        <button className="msg-btn-send"><Send size={18} /> Send Message</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Messaging;
