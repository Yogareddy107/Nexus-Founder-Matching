import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Users, Lightbulb, MessageSquare, Briefcase, Bell, Shield } from 'lucide-react';

const Dashboard = () => {
    const [matches, setMatches] = useState([]);
    const [recommendations, setRecommendations] = useState([]);
    const [ideas, setIdeas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Check admin status first
                api.get('/founders/profiles/me/')
                    .then(res => {
                        if (res.data.user?.is_staff || res.data.user?.is_superuser) {
                            setIsAdmin(true);
                        }
                    })
                    .catch(() => { });

                // Fetch independently so one failure doesn't block others
                api.get('/founders/profiles/matches/')
                    .then(res => setMatches(res.data || []))
                    .catch(err => console.error("Matches load fail", err));

                api.get('/founders/recommendations/')
                    .then(res => setRecommendations(res.data || []))
                    .catch(err => console.error("Recommendations load fail", err));

                api.get('/founders/startups/')
                    .then(res => setIdeas(res.data || []))
                    .catch(err => console.error("Startups load fail", err));

                setLoading(false);
            } catch (err) {
                console.error("Critical error in dashboard fetch", err);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}><div className="loader"></div></div>;

    return (
        <div className="container" style={{ padding: '20px' }}>
            {isAdmin && (
                <div
                    onClick={() => window.location.href = '/admin-dashboard'}
                    style={{
                        background: 'linear-gradient(90deg, #6366f1 0%, #a855f7 100%)',
                        padding: '12px 24px',
                        borderRadius: '16px',
                        marginBottom: '32px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        cursor: 'pointer',
                        boxShadow: '0 4px 20px rgba(99, 102, 241, 0.3)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        transition: 'transform 0.2s',
                    }}
                    onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ padding: '8px', background: 'rgba(255, 255, 255, 0.2)', borderRadius: '12px' }}>
                            <Shield size={20} color="white" />
                        </div>
                        <div>
                            <p style={{ margin: 0, fontWeight: '800', fontSize: '0.9rem', color: 'white', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Admin Mode Active</p>
                            <p style={{ margin: 0, fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.8)' }}>You have system-wide access to platform metrics.</p>
                        </div>
                    </div>
                    <button className="btn-primary" style={{ background: 'white', color: '#6366f1', border: 'none', padding: '6px 16px', fontSize: '0.8rem' }}>Control Panel</button>
                </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
                <div>
                    <h1 className="text-gradient" style={{ fontSize: '2.5rem' }}>Nexus Dashboard</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Discover matches and explore startup ideas.</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="btn-ghost" style={{ padding: '10px' }}><Bell size={20} /></button>
                    <button className="btn-primary" onClick={() => window.location.href = '/startups'}><Lightbulb size={20} /> Post an Idea</button>
                </div>
            </div>

            {recommendations.length > 0 && (
                <section style={{ marginBottom: '40px' }}>
                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', padding: '0 4px' }}>
                        <Users className="text-tertiary" size={24} style={{ color: 'var(--secondary)' }} /> Recommended for You
                    </h2>
                    <div style={{
                        display: 'flex',
                        gap: '16px',
                        overflowX: 'auto',
                        paddingBottom: '24px',
                        paddingLeft: '4px',
                        paddingRight: '4px',
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                        WebkitOverflowScrolling: 'touch'
                    }}>
                        {recommendations.map((rec, idx) => (
                            <div key={idx} className="glass-card" style={{
                                minWidth: '260px',
                                width: '260px',
                                flex: '0 0 auto',
                                padding: '20px',
                                borderLeft: '4px solid var(--secondary)'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                    <h4 style={{ margin: 0, fontSize: '1rem' }}>{rec.profile?.user?.username || "Founder"}</h4>
                                    <span style={{ fontSize: '0.65rem', background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '4px' }}>{rec.compatibility?.total_score || 0}% Score</span>
                                </div>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '16px' }}>{rec.profile?.role || "Founder"}</p>
                                <button className="btn-primary" style={{ width: '100%', fontSize: '0.75rem', padding: '8px' }} onClick={() => window.location.href = '/messages'}>Connect</button>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <div className="responsive-grid">
                <section>
                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <Users className="text-gradient" size={24} /> Suggested Founders
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {matches.length > 0 ? matches.map((match, idx) => {
                            const p = match.profile;
                            const comp = match.compatibility;
                            return (
                                <div key={p.id || idx} className="glass-card compact-card">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <div>
                                            <h3 style={{ marginBottom: '4px' }}>{p.user?.username || 'Founder'}</h3>
                                            <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600', marginBottom: '8px' }}>{p.role}</p>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ background: 'var(--primary)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '800', color: 'white' }}>
                                                {comp?.total_score}% Match
                                            </div>
                                            <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '4px' }}>{comp?.label}</p>
                                        </div>
                                    </div>

                                    {/* Compatibility Breakdown UI */}
                                    <div style={{ margin: '12px 0', padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem' }}>
                                            <span>Skills Synergy</span>
                                            <span>{comp?.breakdown?.skill_match}/45</span>
                                        </div>
                                        <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                                            <div style={{ width: `${(comp?.breakdown?.skill_match / 45) * 100}%`, height: '100%', background: 'var(--primary)' }}></div>
                                        </div>

                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginTop: '4px' }}>
                                            <span>Experience Synergy</span>
                                            <span>{comp?.breakdown?.experience_synergy}/30</span>
                                        </div>
                                        <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                                            <div style={{ width: `${(comp?.breakdown?.experience_synergy / 30) * 100}%`, height: '100%', background: 'var(--secondary)' }}></div>
                                        </div>
                                    </div>

                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px', lineHeight: '1.4' }}>
                                        {p.bio || "No bio provided."}
                                    </p>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                                        {p.skills && p.skills.split(',').map(skill => (
                                            <span key={skill} style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.05)', padding: '3px 8px', borderRadius: '4px', border: '1px solid var(--glass-border)' }}>
                                                {skill.trim()}
                                            </span>
                                        ))}
                                    </div>
                                    <button className="btn-ghost" style={{ width: '100%', justifyContent: 'center', display: 'flex', gap: '8px', fontSize: '0.85rem' }} onClick={() => window.location.href = '/messages'}>
                                        <MessageSquare size={16} /> Connect Now
                                    </button>
                                </div>
                            );
                        }) : <p style={{ color: 'var(--text-muted)' }}>No matches found yet. Try updating your profile!</p>}
                    </div>
                </section>

                <section>
                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <Briefcase className="text-gradient" size={24} /> Startup Ideas
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {ideas.length > 0 ? ideas.map(idea => (
                            <div key={idea.id} className="glass-card compact-card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                    <h3 style={{ margin: 0 }}>{idea.title}</h3>
                                    <span style={{ fontSize: '0.75rem', background: 'var(--primary)', color: 'white', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase', fontWeight: '700' }}>
                                        {idea.stage}
                                    </span>
                                </div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>{idea.industry} • {idea.equity}% Equity</p>
                                <p style={{ fontSize: '0.9rem', marginBottom: '20px', lineHeight: '1.5' }}>{idea.description}</p>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <button className="btn-primary" style={{ flex: 1 }}>Apply to Join</button>
                                    <button className="btn-ghost" onClick={() => window.location.href = '/startups'}>Details</button>
                                </div>
                            </div>
                        )) : <p style={{ color: 'var(--text-muted)' }}>No startup ideas posted yet.</p>}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Dashboard;
