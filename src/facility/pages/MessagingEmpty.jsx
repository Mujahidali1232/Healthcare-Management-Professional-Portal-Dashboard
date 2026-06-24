import React, { useState } from 'react';
import { 
    Search, 
    LogOut, 
    MessageSquare, 
    Star
} from 'lucide-react';
import './Messaging.css';

const MessagingEmpty = () => {
    const [activeTab, setActiveTab] = useState('All');

    return (
        <div className="msg-container">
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
                <button className="msg-new-btn">
                    <MessageSquare size={18} /> New Message
                </button>
            </div>

            <div className="msg-layout">
                {/* Left Panel: Empty Conversation List */}
                <div className="msg-left-panel">
                    <div className="msg-search-area">
                        <div className="msg-search-box">
                            <Search size={18} color="#94a3b8" />
                            <input type="text" placeholder="Search conversations..." disabled />
                        </div>
                    </div>
                    
                    <div className="msg-tabs-row">
                        <button 
                            className={`msg-tab ${activeTab === 'All' ? 'active' : ''}`}
                            onClick={() => setActiveTab('All')}
                        >All</button>
                        <button 
                            className={`msg-tab ${activeTab === 'Unread' ? 'active' : ''}`}
                            onClick={() => setActiveTab('Unread')}
                        >Unread (0)</button>
                        <button 
                            className={`msg-tab ${activeTab === 'Starred' ? 'active' : ''}`}
                            onClick={() => setActiveTab('Starred')}
                        ><Star size={16} /></button>
                    </div>

                    <div className="msg-conv-list" style={{ padding: '24px' }}>
                        <h4 style={{ 
                            color: '#0f172a', 
                            fontSize: '0.95rem',
                            fontWeight: '700',
                            margin: 0
                        }}>No Messages to Display</h4>
                    </div>
                </div>

                {/* Right Panel: Empty Chat Window */}
                <div className="msg-chat-panel">
                    <div className="msg-empty-state">
                        <MessageSquare size={80} color="#cbd5e1" strokeWidth={1} style={{ marginBottom: '16px' }} />
                        <h3 style={{ color: '#64748b', marginBottom: '8px' }}>No Conversation Selected</h3>
                        <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '24px' }}>Select a conversation from the list to start messaging</p>
                        <button className="msg-start-btn" style={{ 
                            background: '#f59e0b', 
                            color: 'white', 
                            border: 'none', 
                            borderRadius: '20px', 
                            padding: '8px 24px', 
                            fontWeight: '600', 
                            display: 'inline-flex', 
                            alignItems: 'center', 
                            gap: '8px',
                            cursor: 'pointer'
                        }}>
                            <MessageSquare size={16} /> Start New Conversation
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MessagingEmpty;
