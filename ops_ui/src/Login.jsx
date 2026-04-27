import React, { useState } from 'react';
import axios from 'axios';

const Login = ({ onLoginSuccess }) => {
    const [formData, setFormData] = useState({
        username: '', // This is the email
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
            setMessage('Login successful!');
            if (onLoginSuccess) onLoginSuccess(access, role);
        } catch (error) {
            setMessage('Invalid email or password.');
        }
        setLoading(false);
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '30px', border: '1px solid #ddd', borderRadius: '12px', fontFamily: 'Arial', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <h2 style={{ textAlign: 'center', color: '#333' }}>Login to HostelOps</h2>
            <form onSubmit={handleLogin}>
                <div style={{ marginBottom: '15px' }}>
                    <label>Email Address</label>
                    <input name="username" type="email" value={formData.username} onChange={handleChange} required style={inputStyle} />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label>Password</label>
                    <input name="password" type="password" value={formData.password} onChange={handleChange} required style={inputStyle} />
                </div>
                <button type="submit" disabled={loading} style={buttonStyle}>{loading ? 'Logging in...' : 'Login'}</button>
            </form>
            {message && <div style={{ marginTop: '20px', padding: '10px', textAlign: 'center', borderRadius: '6px', backgroundColor: message.includes('successful') ? '#d4edda' : '#f8d7da', color: message.includes('successful') ? '#155724' : '#721c24' }}>{message}</div>}
        </div>
    );
};

const inputStyle = { width: '100%', padding: '10px', marginTop: '6px', border: '1px solid #ccc', borderRadius: '6px', boxSizing: 'border-box' };
const buttonStyle = { width: '100%', padding: '12px', marginTop: '10px', backgroundColor: '#0984e3', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' };

export default Login;
