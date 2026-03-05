import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { MessageSquare, Send, User } from 'lucide-react';

const Messages = () => {
    const [conversations, setConversations] = useState([]);
    const [selectedConv, setSelectedConv] = useState(null);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchConvs = async () => {
            try {
                const res = await api.get('/messaging/conversations/');
                setConversations(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchConvs();
    }, []);

    useEffect(() => {
        if (selectedConv) {
            const fetchMsgs = async () => {
                try {
                    const res = await api.get(`/messaging/messages/?conversation=${selectedConv.id}`);
                    setMessages(res.data);
                } catch (err) {
                    console.error(err);
                }
            };
            fetchMsgs();
            const interval = setInterval(fetchMsgs, 5000);
            return () => clearInterval(interval);
        }
    }, [selectedConv]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || !selectedConv) return;
        try {
            const res = await api.post('/messaging/messages/', {
                conversation: selectedConv.id,
                content: input
            });
            setMessages([...messages, res.data]);
            setInput('');
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="loader"></div>;

    return (
        <div className="container" style={{ paddingTop: '20px', paddingBottom: '100px' }}>
            <div className="responsive-grid" style={{ height: 'calc(100vh - 160px)', gap: '16px' }}>
                <div className={`glass-card ${selectedConv ? 'hidden-mobile' : ''}`} style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <div style={{ padding: '16px', borderBottom: '1px solid var(--glass-border)' }}>
                        <h2 style={{ fontSize: '1.1rem' }}>My Conversations</h2>
                    </div>
                    <div style={{ flex: 1, overflowY: 'auto' }}>
                        {conversations.map(conv => (
                            <div
                                key={conv.id}
                                onClick={() => setSelectedConv(conv)}
                                style={{
                                    padding: '12px 16px',
                                    cursor: 'pointer',
                                    borderBottom: '1px solid var(--glass-border)',
                                    background: selectedConv?.id === conv.id ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ background: 'var(--primary)', padding: '6px', borderRadius: '50%' }}>
                                        <User size={16} color="white" />
                                    </div>
                                    <p style={{ fontWeight: '500', fontSize: '0.85rem' }}>
                                        {conv.participants.map(p => p.username).join(', ')}
                                    </p>
                                </div>
                            </div>
                        ))}
                        {conversations.length === 0 && (
                            <div style={{ padding: '32px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                No chats yet.
                            </div>
                        )}
                    </div>
                </div>

                <div className={`glass-card ${!selectedConv ? 'hidden-mobile' : ''}`} style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    {selectedConv ? (
                        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                            <div style={{
                                padding: '12px 16px',
                                borderBottom: '1px solid var(--glass-border)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ width: '8px', height: '8px', background: 'var(--success)', borderRadius: '50%' }}></div>
                                    <h2 style={{ fontSize: '1rem' }}>Chatting with {selectedConv.participants.map(p => p.username).filter(u => u !== localStorage.getItem('username')).join(', ')}</h2>
                                </div>
                                <button className="btn-ghost show-mobile" onClick={() => setSelectedConv(null)} style={{ padding: '4px 8px', fontSize: '0.8rem' }}>Back</button>
                            </div>

                            <div style={{
                                flex: 1,
                                overflowY: 'auto',
                                padding: '12px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px'
                            }}>
                                {messages.map((msg, i) => {
                                    const isMe = msg.sender_name === localStorage.getItem('username');
                                    return (
                                        <div key={i} style={{
                                            alignSelf: isMe ? 'flex-end' : 'flex-start',
                                            maxWidth: '90%'
                                        }}>
                                            <div style={{
                                                padding: '10px 14px',
                                                borderRadius: '18px',
                                                background: isMe ? 'var(--primary)' : 'rgba(255,255,255,0.06)',
                                                border: '1px solid var(--glass-border)',
                                                fontSize: '0.85rem',
                                                lineHeight: '1.4',
                                                boxShadow: isMe ? '0 2px 8px var(--primary-glow)' : 'none'
                                            }}>
                                                {msg.content}
                                            </div>
                                            <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '4px', padding: '0 4px', textAlign: isMe ? 'right' : 'left' }}>
                                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>

                            <div style={{ padding: '16px', borderTop: '1px solid var(--glass-border)', background: 'rgba(15, 23, 42, 0.4)' }}>
                                <form onSubmit={handleSend} style={{ display: 'flex', gap: '8px' }}>
                                    <input
                                        placeholder="Type a message..."
                                        value={input}
                                        onChange={e => setInput(e.target.value)}
                                        style={{ borderRadius: '24px', padding: '10px 18px', fontSize: '0.9rem' }}
                                    />
                                    <button className="btn-primary" type="submit" style={{ borderRadius: '50%', padding: '0', width: '42px', height: '42px', flexShrink: 0, justifyContent: 'center' }}>
                                        <Send size={18} />
                                    </button>
                                </form>
                            </div>
                        </div>
                    ) : (
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', gap: '12px', padding: '20px' }}>
                            <MessageSquare size={40} opacity={0.2} />
                            <p style={{ fontSize: '0.9rem' }}>Select a contact to message.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Messages;
