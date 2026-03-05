import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Target, TrendingUp, Calendar, Plus, Trash2, CheckCircle, Circle } from 'lucide-react';

const FundingTracker = () => {
    const [startups, setStartups] = useState([]);
    const [selectedStartup, setSelectedStartup] = useState(null);
    const [fundingRounds, setFundingRounds] = useState([]);
    const [milestones, setMilestones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showRoundModal, setShowRoundModal] = useState(false);
    const [showMilestoneModal, setShowMilestoneModal] = useState(false);

    const [newRound, setNewRound] = useState({
        amount: 0,
        valuation: 0,
        stage: 'Seed',
        date: new Date().toISOString().split('T')[0],
        investors: ''
    });

    const [newMilestone, setNewMilestone] = useState({
        title: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        is_completed: false
    });

    useEffect(() => {
        fetchStartups();
    }, []);

    useEffect(() => {
        if (selectedStartup) {
            setFundingRounds(selectedStartup.funding_rounds || []);
            setMilestones(selectedStartup.milestones || []);
        }
    }, [selectedStartup]);

    const fetchStartups = async () => {
        try {
            const res = await api.get('/founders/startups/');
            setStartups(res.data);
            if (res.data.length > 0 && !selectedStartup) {
                setSelectedStartup(res.data[0]);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddRound = async (e) => {
        e.preventDefault();
        try {
            await api.post('/founders/funding-rounds/', { ...newRound, startup: selectedStartup.id });
            setShowRoundModal(false);
            fetchStartups(); // Refresh to get updated nested data
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddMilestone = async (e) => {
        e.preventDefault();
        try {
            await api.post('/founders/milestones/', { ...newMilestone, startup: selectedStartup.id });
            setShowMilestoneModal(false);
            fetchStartups();
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="loader"></div>;
    if (startups.length === 0) return (
        <div className="container" style={{ paddingTop: '100px', textAlign: 'center' }}>
            <h2 style={{ marginBottom: '16px' }}>No Startups Found</h2>
            <p style={{ color: 'var(--text-muted)' }}>You need to post a startup idea first to track its funding.</p>
            <button className="btn-primary" style={{ marginTop: '24px' }} onClick={() => window.location.href = '/startups'}>Post an Idea</button>
        </div>
    );

    return (
        <div className="container" style={{ paddingTop: '40px', paddingBottom: '100px' }}>
            <div style={{ marginBottom: '40px' }}>
                <h1 className="text-gradient">Funding & Milestones</h1>
                <p style={{ color: 'var(--text-muted)' }}>Manage your startup's growth and financial history.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
                {/* Startup Selector */}
                <div className="glass-card" style={{ padding: '20px' }}>
                    <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px', display: 'block' }}>Select Startup</label>
                    <select
                        value={selectedStartup?.id}
                        onChange={(e) => setSelectedStartup(startups.find(s => s.id === parseInt(e.target.value)))}
                        style={{ width: '100%' }}
                    >
                        {startups.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                    </select>
                </div>

                <div className="responsive-grid" style={{ gap: '24px' }}>
                    {/* Funding Rounds Section */}
                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <TrendingUp size={20} color="var(--primary)" /> Funding History
                            </h2>
                            <button className="btn-ghost" onClick={() => setShowRoundModal(true)} style={{ padding: '4px 8px' }}><Plus size={18} /></button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {fundingRounds.length > 0 ? fundingRounds.map(round => (
                                <div key={round.id} style={{ padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <span style={{ fontWeight: '700', color: 'var(--primary)' }}>{round.stage} Round</span>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{round.date}</span>
                                    </div>
                                    <p style={{ fontSize: '1.1rem', fontWeight: '800' }}>${round.amount.toLocaleString()}</p>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>Valuation: ${round.valuation?.toLocaleString() || 'N/A'}</p>
                                    {round.investors && <p style={{ fontSize: '0.75rem', marginTop: '8px' }}>🚀 {round.investors}</p>}
                                </div>
                            )) : <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px' }}>No funding rounds recorded.</p>}
                        </div>
                    </div>

                    {/* Milestones Section */}
                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Target size={20} color="var(--secondary)" /> Roadmap & Milestones
                            </h2>
                            <button className="btn-ghost" onClick={() => setShowMilestoneModal(true)} style={{ padding: '4px 8px' }}><Plus size={18} /></button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {milestones.length > 0 ? milestones.map(m => (
                                <div key={m.id} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                    <div style={{ marginTop: '4px' }}>
                                        {m.is_completed ? <CheckCircle size={20} color="var(--success)" /> : <Circle size={20} color="var(--text-muted)" />}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <h4 style={{ fontSize: '1rem', marginBottom: '2px', textDecoration: m.is_completed ? 'line-through' : 'none', opacity: m.is_completed ? 0.6 : 1 }}>{m.title}</h4>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{m.date}</p>
                                        {m.description && <p style={{ fontSize: '0.85rem', marginTop: '4px', opacity: 0.8 }}>{m.description}</p>}
                                    </div>
                                </div>
                            )) : <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px' }}>No milestones added yet.</p>}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals could be implemented here to keep it concise */}
            {showRoundModal && (
                <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 3000 }}>
                    <div className="glass-card" style={{ width: '100%', maxWidth: '450px', padding: '32px' }}>
                        <h2 style={{ marginBottom: '20px' }}>Add Funding Round</h2>
                        <form onSubmit={handleAddRound} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <input type="number" placeholder="Amount ($)" value={newRound.amount} onChange={e => setNewRound({ ...newRound, amount: e.target.value })} required />
                            <input type="number" placeholder="Valuation ($)" value={newRound.valuation} onChange={e => setNewRound({ ...newRound, valuation: e.target.value })} />
                            <select value={newRound.stage} onChange={e => setNewRound({ ...newRound, stage: e.target.value })}>
                                <option value="Pre-seed">Pre-seed</option>
                                <option value="Seed">Seed</option>
                                <option value="Series A">Series A</option>
                                <option value="Series B">Series B</option>
                                <option value="Grant">Grant</option>
                            </select>
                            <input type="date" value={newRound.date} onChange={e => setNewRound({ ...newRound, date: e.target.value })} required />
                            <textarea placeholder="Investors (comma separated)" rows={2} value={newRound.investors} onChange={e => setNewRound({ ...newRound, investors: e.target.value })} />
                            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                                <button type="button" className="btn-ghost" style={{ flex: 1 }} onClick={() => setShowRoundModal(false)}>Cancel</button>
                                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Save Round</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showMilestoneModal && (
                <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 3000 }}>
                    <div className="glass-card" style={{ width: '100%', maxWidth: '450px', padding: '32px' }}>
                        <h2 style={{ marginBottom: '20px' }}>Add Milestone</h2>
                        <form onSubmit={handleAddMilestone} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <input placeholder="Milestone Title" value={newMilestone.title} onChange={e => setNewMilestone({ ...newMilestone, title: e.target.value })} required />
                            <textarea placeholder="Short description" rows={3} value={newMilestone.description} onChange={e => setNewMilestone({ ...newMilestone, description: e.target.value })} />
                            <input type="date" value={newMilestone.date} onChange={e => setNewMilestone({ ...newMilestone, date: e.target.value })} required />
                            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                                <button type="button" className="btn-ghost" style={{ flex: 1 }} onClick={() => setShowMilestoneModal(false)}>Cancel</button>
                                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Add Milestone</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FundingTracker;
