import React, { useState, useEffect } from 'react';
import { Home, Lightbulb, MessageSquare, User, Landmark, TrendingUp, Shield, LogOut } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Navbar = () => {
    const [isAdmin, setIsAdmin] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const checkAdmin = async () => {
            try {
                const res = await api.get('/founders/profiles/me/');
                if (res.data.user?.is_staff || res.data.user?.is_superuser) {
                    setIsAdmin(true);
                }
            } catch (err) {
                // Ignore errors
            }
        };
        checkAdmin();
    }, []);

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to log out?')) {
            localStorage.clear();
            window.location.href = '/login';
        }
    };

    return (
        <nav style={{
            position: 'fixed',
            bottom: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'calc(100% - 24px)',
            maxWidth: isAdmin ? '600px' : '550px',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '8px 12px',
            borderRadius: '100px',
            border: '1px solid var(--glass-border)',
            background: 'rgba(15, 23, 42, 0.8)',
            backdropFilter: 'blur(16px)',
            transition: 'max-width 0.3s ease'
        }}>
            <NavIcon to="/dashboard" icon={<Home size={20} />} label="Home" />
            <NavIcon to="/startups" icon={<Lightbulb size={20} />} label="Ideas" />
            <NavIcon to="/investors" icon={<Landmark size={20} />} label="Investors" />
            <NavIcon to="/funding" icon={<TrendingUp size={20} />} label="Funding" />
            {isAdmin && <NavIcon to="/admin-dashboard" icon={<Shield size={20} />} label="Admin" showLabel={true} />}
            <NavIcon to="/messages" icon={<MessageSquare size={20} />} label="Chat" />
            <NavIcon to="/profile" icon={<User size={20} />} label="Profile" />
            <button
                onClick={handleLogout}
                style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#ef4444',
                    cursor: 'pointer',
                    padding: '8px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s'
                }}
                title="Logout"
            >
                <LogOut size={20} />
            </button>
        </nav>
    );
};

const NavIcon = ({ to, icon, label, showLabel }) => (
    <NavLink
        to={to}
        style={({ isActive }) => ({
            color: isActive ? 'var(--primary)' : 'var(--text-muted)',
            padding: '8px 12px',
            borderRadius: '100px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.2s',
            background: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
            textDecoration: 'none'
        })}
        title={label}
    >
        {icon}
        {showLabel && <span style={{ fontSize: '0.75rem', fontWeight: '700' }}>{label}</span>}
    </NavLink>
);

export default Navbar;
