import React, { useState } from 'react';
import axios from 'axios';

const Login = ({ onLoginSuccess }) => {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/users/login/', formData);
            const { access, refresh, role } = response.data;
            localStorage.setItem('access_token', access);
            localStorage.setItem('refresh_token', refresh);
            localStorage.setItem('user_role', role);
            if (onLoginSuccess) onLoginSuccess(access, role);
        } catch (error) {
            setMessage('Invalid email or password. Please try again.');
        }
        setLoading(false);
    };

    return (
        <div className="auth-card">
            <h2 className="auth-title">Welcome Back</h2>
            <p className="auth-subtitle">Log in to manage your hostels or bookings</p>
            
            <form onSubmit={handleLogin}>
                <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input 
                        name="username" 
                        type="email" 
                        className="form-input"
                        placeholder="name@company.com"
                        value={formData.username} 
                        onChange={handleChange} 
                        required 
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Password</label>
                    <input 
                        name="password" 
                        type="password" 
                        className="form-input"
                        placeholder="••••••••"
                        value={formData.password} 
                        onChange={handleChange} 
                        required 
                    />
                </div>
                
                <button type="submit" disabled={loading} className="btn-primary">
                    {loading ? 'Signing in...' : 'Sign In'}
                </button>
            </form>

            {message && (
                <div style={{ 
                    marginTop: '20px', 
                    padding: '12px', 
                    textAlign: 'center', 
                    borderRadius: '8px', 
                    fontSize: '0.875rem',
                    backgroundColor: '#fef2f2', 
                    color: '#991b1b',
                    border: '1px solid #fee2e2'
                }}>
                    {message}
                </div>
            )}
        </div>
    );
};

export default Login;
