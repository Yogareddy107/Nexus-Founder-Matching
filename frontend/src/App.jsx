import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import Startups from './pages/Startups';
import Investors from './pages/Investors';
import FundingTracker from './pages/FundingTracker';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

const AppContent = () => {
  const getAuth = () => {
    const token = localStorage.getItem('access_token');
    return token && token !== 'undefined' && token !== 'null';
  };
  const [isAuthenticated, setIsAuthenticated] = useState(getAuth());
  const location = useLocation();

  useEffect(() => {
    console.log("Session Check:", { location: location.pathname, authed: getAuth() });
    setIsAuthenticated(getAuth());
  }, [location]);

  return (
    <div style={{ paddingBottom: '100px' }}>
      {isAuthenticated && <Navbar />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
        <Route path="/startups" element={<ProtectedRoute><Startups /></ProtectedRoute>} />
        <Route path="/investors" element={<ProtectedRoute><Investors /></ProtectedRoute>} />
        <Route path="/funding" element={<ProtectedRoute><FundingTracker /></ProtectedRoute>} />
        <Route path="/admin-dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
