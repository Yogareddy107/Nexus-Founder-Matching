import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Lightbulb, Plus, Building, User, Target, PieChart, Layers, Trash2 } from 'lucide-react';

const Startups = () => {
    const [ideas, setIdeas] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [newIdea, setNewIdea] = useState({
        title: '',
        description: '',
        industry: '',
        equity: 10,
        stage: 'idea',
        video_url: ''
    });

    useEffect(() => {
        fetchIdeas();
    }, []);

    const fetchIdeas = async () => {
        try {
            const res = await api.get('/founders/startups/');
            setIdeas(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/founders/startups/', newIdea);
            setShowModal(false);
            fetchIdeas();
            setNewIdea({ title: '', description: '', industry: '', equity: 10, stage: 'idea', video_url: '' });
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this idea?')) return;
        try {
            await api.delete(`/founders/startups/${id}/`);
            fetchIdeas();
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="loader"></div>;

    return (
        <div className="container" style={{ paddingTop: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <div>
                    <h1 className="text-gradient">Startup Ideas</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Pitch your vision or find a project to join.</p>
                </div>
                <button className="btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={20} /> Post New Idea
                </button>
            </div>

            <div className="responsive-grid">
                {ideas.map(idea => (
                    <div key={idea.id} className="glass-card compact-card" style={{ display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                            <div style={{ background: 'rgba(99, 102, 241, 0.15)', padding: '10px', borderRadius: '12px' }}>
                                <Lightbulb size={20} color="var(--primary)" />
                            </div>
                            <button onClick={() => handleDelete(idea.id)} style={{ background: 'transparent', border: 'none', color: 'rgba(239, 68, 68, 0.5)', cursor: 'pointer', padding: '4px' }}>
                                <Trash2 size={16} />
                            </button>
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '6px' }}>{idea.title}</h3>
                        <p style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.8rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Building size={14} /> {idea.industry}
                        </p>
                        <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-muted)', marginBottom: '20px', flex: 1 }}>
                            {idea.description}
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', borderTop: '1px solid var(--glass-border)', paddingTop: '16px', marginBottom: '16px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <PieChart size={14} color="var(--secondary)" />
                                <span style={{ fontSize: '0.8rem' }}>{idea.equity}% Equity</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <Layers size={14} color="var(--accent)" />
                                <span style={{ fontSize: '0.8rem', textTransform: 'capitalize' }}>{idea.stage}</span>
                            </div>
                        </div>

                        {idea.video_url && (
                            <a href={idea.video_url} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ width: '100%', justifyContent: 'center', display: 'flex', gap: '8px', marginBottom: '8px', color: 'var(--secondary)', borderColor: 'var(--secondary)' }}>
                                <Target size={16} /> Watch Video Pitch
                            </a>
                        )}
                        <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                            Apply to Connect
                        </button>
                    </div>
                ))}
            </div>

            {showModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(2, 6, 23, 0.9)', backdropFilter: 'blur(12px)',
                    display: 'flex', alignItems: 'flex-start', justifyContent: 'center', zIndex: 2000,
                    overflowY: 'auto', padding: '20px'
                }}>
                    <div className="glass-card" style={{
                        width: '100%',
                        maxWidth: '600px',
                        padding: '32px 24px',
                        margin: 'auto 0',
                        position: 'relative'
                    }}>
                        <h2 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>Post Your Startup Idea</h2>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Project Title</label>
                                <input
                                    placeholder="e.g. AI Resume Analyzer"
                                    value={newIdea.title}
                                    onChange={e => setNewIdea({ ...newIdea, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Industry</label>
                                <input
                                    placeholder="e.g. HR Tech"
                                    value={newIdea.industry}
                                    onChange={e => setNewIdea({ ...newIdea, industry: e.target.value })}
                                    required
                                />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Detailed Description</label>
                                <textarea
                                    placeholder="What problem are you solving? Who are you looking for?"
                                    rows={4}
                                    value={newIdea.description}
                                    onChange={e => setNewIdea({ ...newIdea, description: e.target.value })}
                                    required
                                />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Equity (%)</label>
                                    <input
                                        type="number"
                                        value={newIdea.equity}
                                        onChange={e => setNewIdea({ ...newIdea, equity: parseInt(e.target.value) })}
                                        required
                                    />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Current Stage</label>
                                    <select
                                        value={newIdea.stage}
                                        onChange={e => setNewIdea({ ...newIdea, stage: e.target.value })}
                                    >
                                        <option value="idea">Idea</option>
                                        <option value="mvp">MVP</option>
                                        <option value="launched">Launched</option>
                                    </select>
                                </div>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Pitch URL (Loom/YouTube)</label>
                                <input
                                    placeholder="https://loom.com/share/..."
                                    value={newIdea.video_url}
                                    onChange={e => setNewIdea({ ...newIdea, video_url: e.target.value })}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                                <button type="button" className="btn-ghost" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Publish Idea</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Startups;
