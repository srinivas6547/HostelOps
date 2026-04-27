import React, { useState, useEffect } from 'react'
import Register from './Register'
import Login from './Login'
import OwnerDashboard from './OwnerDashboard'
import Layout from './components/Layout'
import './App.css'

function App() {
  const [view, setView] = useState('login'); 
  const [userRole, setUserRole] = useState(localStorage.getItem('user_role'));
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('access_token'));

  useEffect(() => {
    if (isLoggedIn) {
      setView(userRole === 'owner' ? 'dashboard' : 'explore');
    }
  }, [isLoggedIn, userRole]);

  const handleLoginSuccess = (token, role) => {
    localStorage.setItem('access_token', token);
    localStorage.setItem('user_role', role);
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUserRole(null);
    setView('login');
  };

  if (!isLoggedIn) {
    return (
      <div className="auth-page">
        <div className="auth-visual">
           <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: '800' }}>HostelOps</h1>
           <p style={{ fontSize: '1.25rem', opacity: 0.8, textAlign: 'center', maxWidth: '400px', lineHeight: '1.6' }}>
             The ultimate platform for modern hostel management and effortless discovery.
           </p>
           <div style={{ marginTop: '40px', display: 'flex', gap: '20px' }}>
              <div style={{ padding: '20px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '5px' }}>🏢</div>
                <div style={{ fontWeight: 'bold' }}>Owners</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>Manage with ease</div>
              </div>
              <div style={{ padding: '20px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '5px' }}>🤝</div>
                <div style={{ fontWeight: 'bold' }}>Tenants</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>Find your home</div>
              </div>
           </div>
        </div>
        <div className="auth-content">
          <nav className="auth-nav">
            <button 
              onClick={() => setView('login')} 
              className={`auth-nav-btn ${view === 'login' ? 'active' : 'inactive'}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => setView('register')}
              className={`auth-nav-btn ${view === 'register' ? 'active' : 'inactive'}`}
            >
              Get Started
            </button>
          </nav>
          
          <div style={{ width: '100%', maxWidth: '400px' }}>
            {view === 'login' ? <Login onLoginSuccess={handleLoginSuccess} /> : <Register />}
          </div>
        </div>
      </div>
    );
  }

  return (
    <Layout 
      userRole={userRole} 
      onLogout={handleLogout} 
      setView={setView} 
      currentView={view}
    >
      {view === 'dashboard' && <OwnerDashboard />}
      {view === 'reservations' && <div className="card"><h3>Reservations Management</h3><p>Coming Soon...</p></div>}
      {view === 'payments' && <div className="card"><h3>Payment Tracking</h3><p>Coming Soon...</p></div>}
      {view === 'reports' && <div className="card"><h3>Analytics & Reports</h3><p>Coming Soon...</p></div>}
      
      {view === 'explore' && <div className="card"><h3>Find Your Next Home</h3><p>Hostel discovery feature coming soon...</p></div>}
      {view === 'my-bookings' && <div className="card"><h3>My Active Bookings</h3><p>No active bookings found.</p></div>}
      {view === 'profile' && <div className="card"><h3>Account Settings</h3><p>User profile management coming soon...</p></div>}
    </Layout>
  )
}

export default App
