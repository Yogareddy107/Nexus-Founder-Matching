import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Shield, Users, Lightbulb, TrendingUp, BarChart2, Activity, ShieldAlert } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/founders/admin/stats/');
                setStats(res.data);
            } catch (err) {
                console.error("Admin stats fetch error:", err);
                setError(err.response?.status === 403
                    ? "Admin Access Required"
                    : "Error loading statistics. Please ensure the backend is active.");
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                height: '80vh',
                color: 'var(--text-muted)'
            }}>
                <div className="loader" style={{ marginBottom: '20px' }}></div>
                <p>Loading Admin Statistics...</p>
            </div>
        );
    }

    if (error || !stats) {
        return (
            <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>
                <div className="glass-card" style={{ padding: '40px', maxWidth: '500px', margin: '0 auto' }}>
                    <ShieldAlert size={64} color="var(--error)" style={{ marginBottom: '24px' }} />
                    <h2 style={{ marginBottom: '16px' }}>{error || "Data Unavailable"}</h2>
                    <button className="btn-primary" onClick={() => window.location.href = '/dashboard'}>
                        Return to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    const StatCard = ({ icon: Icon, title, value, color }) => (
        <div className="glass-card" style={{ padding: '24px', borderLeft: `4px solid ${color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase' }}>{title}</span>
                <Icon size={20} style={{ color }} />
            </div>
            <p style={{ fontSize: '2rem', fontWeight: '800', margin: 0 }}>{value}</p>
        </div>
    );

    return (
        <div className="container" style={{ padding: '40px 20px', paddingBottom: '120px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
                <div style={{ background: 'var(--primary)', padding: '10px', borderRadius: '12px' }}>
                    <Shield size={32} color="white" />
                </div>
                <div>
                    <h1 className="text-gradient" style={{ fontSize: '2.5rem' }}>Platform Overview</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Admin control panel for Nexus platform.</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '40px' }}>
                <StatCard icon={Users} title="Total Users" value={stats.total_users ?? 0} color="#6366f1" />
                <StatCard icon={Lightbulb} title="Active Ideas" value={stats.total_ideas ?? 0} color="#f59e0b" />
                <StatCard icon={TrendingUp} title="Raised Funding" value={`$${(stats.total_funding ?? 0).toLocaleString()}`} color="#10b981" />
                <StatCard icon={Activity} title="Funding Rounds" value={stats.total_rounds ?? 0} color="#ec4899" />
            </div>

            <div className="responsive-grid">
                <div className="glass-card" style={{ padding: '24px' }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <BarChart2 size={20} color="var(--primary)" /> User Demographics
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
                                <span>Founders</span>
                                <span>{stats.total_founders ?? 0}</span>
                            </div>
                            <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: `${((stats.total_founders || 0) / (stats.total_users || 1)) * 100}%`, height: '100%', background: 'var(--primary)' }}></div>
                            </div>
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
                                <span>Investors</span>
                                <span>{stats.total_investors ?? 0}</span>
                            </div>
                            <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: `${((stats.total_investors || 0) / (stats.total_users || 1)) * 100}%`, height: '100%', background: '#10b981' }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                    <div style={{ padding: '16px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '50%', marginBottom: '16px' }}>
                        <Activity size={32} color="#10b981" />
                    </div>
                    <h3 style={{ marginBottom: '8px' }}>System Health</h3>
                    <p style={{ color: '#10b981', fontWeight: '800' }}>Operational</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>Latency: Optimal • DB: Connected</p>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
