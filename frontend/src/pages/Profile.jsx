import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { User, Mail, MapPin, Linkedin, Link as LinkIcon, Save, Award } from 'lucide-react';

const Profile = () => {
    const [profile, setProfile] = useState({
        bio: '',
        skills: '',
        experience: 0,
        location: '',
        linkedin: '',
        portfolio: '',
        role: 'Founder',
        ticket_size_min: 0,
        ticket_size_max: 0,
        investment_interests: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await api.get('/founders/profiles/me/');
                setProfile(res.data);
            } catch (err) {
                console.error("Error fetching profile", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleChange = (e) => {
        const value = e.target.name === 'experience' ? parseInt(e.target.value) : e.target.value;
        setProfile({ ...profile, [e.target.name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMsg('');
        try {
            await api.patch('/founders/profiles/me/', profile);
            setMsg('Profile updated successfully!');
        } catch (err) {
            setMsg('Error updating profile.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="loader"></div>;

    return (
        <div className="container" style={{ padding: '40px 20px' }}>
            <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
                    <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', padding: '20px', borderRadius: '50%' }}>
                        <User size={40} color="white" />
                    </div>
                    <div>
                        <h1 className="text-gradient">Your Profile</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Complete your details to find better matches.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Professional Role</label>
                        <select name="role" value={profile.role} onChange={handleChange} style={{ fontSize: '0.9rem' }}>
                            <option value="Founder">Founder</option>
                            <option value="Co-founder">Co-founder</option>
                            <option value="Investor">Investor</option>
                        </select>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Location</label>
                        <div style={{ position: 'relative' }}>
                            <MapPin size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
                            <input
                                name="location"
                                style={{ paddingLeft: '40px', width: '100%', fontSize: '0.9rem' }}
                                placeholder="e.g. San Francisco, US"
                                value={profile.location}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {profile.role === 'Investor' && (
                        <>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Min Ticket Size ($)</label>
                                <input name="ticket_size_min" type="number" value={profile.ticket_size_min} onChange={handleChange} style={{ fontSize: '0.9rem' }} />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Max Ticket Size ($)</label>
                                <input name="ticket_size_max" type="number" value={profile.ticket_size_max} onChange={handleChange} style={{ fontSize: '0.9rem' }} />
                            </div>
                            <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Investment Interests</label>
                                <input name="investment_interests" placeholder="SaaS, FinTech, AI, HealthTech" value={profile.investment_interests} onChange={handleChange} style={{ fontSize: '0.9rem' }} />
                            </div>
                        </>
                    )}

                    <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Bio / Mission</label>
                        <textarea
                            name="bio"
                            placeholder="Tell potential co-founders about yourself and your vision..."
                            rows={4}
                            value={profile.bio}
                            onChange={handleChange}
                            style={{ fontSize: '0.9rem' }}
                        />
                    </div>

                    <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Skills (Comma separated)</label>
                        <input
                            name="skills"
                            placeholder="Python, Marketing, UI/UX, Project Management"
                            value={profile.skills}
                            onChange={handleChange}
                            style={{ fontSize: '0.9rem' }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Years of Experience</label>
                        <input
                            name="experience"
                            type="number"
                            value={profile.experience}
                            onChange={handleChange}
                            style={{ fontSize: '0.9rem' }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>LinkedIn URL</label>
                        <div style={{ position: 'relative' }}>
                            <Linkedin size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
                            <input
                                name="linkedin"
                                type="url"
                                style={{ paddingLeft: '40px', width: '100%', fontSize: '0.9rem' }}
                                placeholder="https://linkedin.com/in/..."
                                value={profile.linkedin}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div style={{ gridColumn: '1 / -1', textAlign: 'right', marginTop: '12px' }}>
                        {msg && <div style={{ marginBottom: '12px', color: 'var(--success)', fontSize: '0.85rem', textAlign: 'center' }}>{msg}</div>}
                        <button className="btn-primary" type="submit" disabled={saving} style={{ width: '100%', justifyContent: 'center' }}>
                            {saving ? 'Saving...' : <><Save size={18} /> Update Profile</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Profile;
