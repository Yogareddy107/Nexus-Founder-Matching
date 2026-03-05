import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Landmark, TrendingUp, Search, Filter, MessageSquare, Linkedin } from 'lucide-react';

const Investors = () => {
    const [investors, setInvestors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('');

    useEffect(() => {
        const fetchInvestors = async () => {
            try {
                const res = await api.get('/founders/profiles/');
                // Filter for users with role 'Investor'
                const onlyInvestors = res.data.filter(p => p.role === 'Investor');
                setInvestors(onlyInvestors);
            } catch (err) {
                console.error("Error fetching investors", err);
            } finally {
                setLoading(false);
            }
        };
        fetchInvestors();
    }, []);

    const filteredInvestors = investors.filter(inv =>
        inv.user?.username.toLowerCase().includes(filter.toLowerCase()) ||
        inv.investment_interests?.toLowerCase().includes(filter.toLowerCase())
    );

    if (loading) return <div className="loader"></div>;

    return (
        <div className="container" style={{ paddingTop: '20px', paddingBottom: '100px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
                <div>
                    <h1 className="text-gradient" style={{ fontSize: '1.8rem' }}>Investors</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Pitch your vision to active ecosystem partners.</p>
                </div>
            </div>

            <div className="glass-card" style={{ marginBottom: '32px', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Search size={18} color="var(--text-muted)" />
                <input
                    placeholder="Search investors or interests..."
                    style={{ border: 'none', background: 'transparent', width: '100%', outline: 'none', fontSize: '0.9rem' }}
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                />
            </div>

            <div className="responsive-grid">
                {filteredInvestors.length > 0 ? filteredInvestors.map(inv => (
                    <div key={inv.id} className="glass-card compact-card" style={{ display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                            <div style={{ background: 'rgba(52, 211, 153, 0.15)', padding: '10px', borderRadius: '12px' }}>
                                <Landmark size={20} color="#34d399" />
                            </div>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {inv.linkedin && (
                                    <a href={inv.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }}>
                                        <Linkedin size={18} />
                                    </a>
                                )}
                            </div>
                        </div>

                        <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{inv.user?.username}</h3>
                        <p style={{ fontSize: '0.8rem', color: '#34d399', fontWeight: '700', marginBottom: '16px' }}>Investor</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <TrendingUp size={14} color="var(--text-muted)" />
                                <span style={{ fontSize: '0.85rem' }}>
                                    Ticket: ${inv.ticket_size_min?.toLocaleString()} - ${inv.ticket_size_max?.toLocaleString()}
                                </span>
                            </div>

                            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '12px' }}>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Interests</p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                    {inv.investment_interests ? inv.investment_interests.split(',').map(tag => (
                                        <span key={tag} style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '4px', border: '1px solid var(--glass-border)' }}>
                                            {tag.trim()}
                                        </span>
                                    )) : <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Global</span>}
                                </div>
                            </div>
                        </div>

                        <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '24px', background: '#34d399', borderColor: '#34d399' }} onClick={() => window.location.href = '/messages'}>
                            <MessageSquare size={16} /> Send Pitch
                        </button>
                    </div>
                )) : (
                    <div style={{ textAlign: 'center', padding: '40px', gridColumn: '1 / -1' }}>
                        <p style={{ color: 'var(--text-muted)' }}>No investors found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Investors;
