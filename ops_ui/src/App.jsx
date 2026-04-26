import React, { useState } from 'react'
import Register from './Register'
import Login from './Login'
import './App.css'

function App() {
  const [view, setView] = useState('login'); // 'login' or 'register'

  return (
    <div className="App">
      <nav style={{ padding: '20px', textAlign: 'center', backgroundColor: '#f8f9fa', borderBottom: '1px solid #eee' }}>
        <button 
          onClick={() => setView('login')} 
          style={{ marginRight: '10px', padding: '8px 16px', cursor: 'pointer', backgroundColor: view === 'login' ? '#0984e3' : '#fff', color: view === 'login' ? '#fff' : '#333', border: '1px solid #0984e3', borderRadius: '4px' }}
        >
          Login
        </button>
        <button 
          onClick={() => setView('register')}
          style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: view === 'register' ? '#0984e3' : '#fff', color: view === 'register' ? '#fff' : '#333', border: '1px solid #0984e3', borderRadius: '4px' }}
        >
          Register
        </button>
      </nav>

      <main>
        {view === 'login' ? <Login /> : <Register />}
      </main>
    </div>
  )
}

export default App
