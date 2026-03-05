import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';
import { LogIn, UserPlus } from 'lucide-react';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const data = await login(username, password);
            localStorage.setItem('username', username);

            // Check if admin and redirect accordingly
            try {
                const profileRes = await api.get('/founders/profiles/me/');
                const user = profileRes.data.user;
                if (user?.is_staff || user?.is_superuser) {
                    navigate('/admin-dashboard');
                } else {
                    navigate('/dashboard');
                }
            } catch (profileErr) {
                console.error("Profile check failed after login", profileErr);
                navigate('/dashboard');
            }
        } catch (err) {
            setError('Invalid credentials. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            <div className="glass-card" style={{ padding: '40px', width: '100%', maxWidth: '400px' }}>
                <h1 className="text-gradient" style={{ marginBottom: '4px', textAlign: 'center', fontSize: '2rem' }}>Nexus</h1>
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '24px', fontSize: '0.9rem' }}>Find your next co-founder</p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Username</label>
                        <input
                            type="text"
                            placeholder="Type your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && <p style={{ color: 'var(--error)', fontSize: '0.85rem' }}>{error}</p>}

                    <button className="btn-primary" type="submit" disabled={loading} style={{ marginTop: '10px', justifyContent: 'center' }}>
                        {loading ? <div className="loader" style={{ width: '20px', height: '20px', borderThickness: '2px' }}></div> : <><LogIn size={18} /> Sign In</>}
                    </button>

                    <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '0.9rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>New here? </span>
                        <Link to="/register" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '500' }}>Create account</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
