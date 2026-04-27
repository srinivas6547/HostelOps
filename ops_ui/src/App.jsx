import React, { useState } from 'react'
import Register from './Register'
import Login from './Login'
import OwnerDashboard from './OwnerDashboard'
import './App.css'

function App() {
  const [view, setView] = useState('login'); // 'login', 'register', 'dashboard'

  // Callback to handle successful login
  const handleLoginSuccess = (token, userRole) => {
    localStorage.setItem('access_token', token);
    localStorage.setItem('user_role', userRole);
    setView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_role');
    setView('login');
  };

  const isLoggedIn = !!localStorage.getItem('access_token');

  return (
    <div className="App">
      <nav style={{ padding: '20px', textAlign: 'center', backgroundColor: '#f8f9fa', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'center', gap: '10px' }}>
        {!isLoggedIn ? (
          <>
            <button 
              onClick={() => setView('login')} 
              style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: view === 'login' ? '#0984e3' : '#fff', color: view === 'login' ? '#fff' : '#333', border: '1px solid #0984e3', borderRadius: '4px' }}
            >
              Login
            </button>
            <button 
              onClick={() => setView('register')}
              style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: view === 'register' ? '#0984e3' : '#fff', color: view === 'register' ? '#fff' : '#333', border: '1px solid #0984e3', borderRadius: '4px' }}
            >
              Register
            </button>
          </>
        ) : (
          <>
            <button 
              onClick={() => setView('dashboard')}
              style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: view === 'dashboard' ? '#0984e3' : '#fff', color: view === 'dashboard' ? '#fff' : '#333', border: '1px solid #0984e3', borderRadius: '4px' }}
            >
              Dashboard
            </button>
            <button 
              onClick={handleLogout}
              style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#fff', color: '#e17055', border: '1px solid #e17055', borderRadius: '4px' }}
            >
              Logout
            </button>
          </>
        )}
      </nav>

      <main>
        {view === 'login' && <Login onLoginSuccess={handleLoginSuccess} />}
        {view === 'register' && <Register />}
        {view === 'dashboard' && <OwnerDashboard />}
      </main>
    </div>
  )
}

export default App

