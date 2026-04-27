import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
    const [step, setStep] = useState(1); 
    const [formData, setFormData] = useState({
        email: '',
        role: 'tenant',
        otp: '',
        password: '',
        first_name: '',
        last_name: '',
        phone_number: ''
    });
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRequestOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/users/request-otp/', {
                email: formData.email,
                role: formData.role
            });
            setMessage(response.data.message);
            setStep(2);
        } catch (error) {
            setMessage(error.response?.data?.email?.[0] || 'Something went wrong');
        }
        setLoading(false);
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/users/verify-otp/', {
                email: formData.email,
                otp: formData.otp
            });
            setMessage(response.data.message);
            setStep(3);
        } catch (error) {
            setMessage(error.response?.data?.error || 'Invalid OTP');
        }
        setLoading(false);
    };

    const handleRegisterFinal = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/users/register-final/', {
                email: formData.email,
                password: formData.password,
                first_name: formData.first_name,
                last_name: formData.last_name,
                phone_number: formData.phone_number
            });
            setMessage('Registration complete! You can now log in.');
        } catch (error) {
            setMessage('Registration failed. Please check details.');
        }
        setLoading(false);
    };

    return (
        <div className="auth-card">
            <h2 className="auth-title">
                {step === 1 ? 'Join HostelOps' : step === 2 ? 'Verify Email' : 'One last step'}
            </h2>
            <p className="auth-subtitle">
                {step === 1 ? 'Start managing or finding hostels today' : step === 2 ? `We sent a code to ${formData.email}` : 'Tell us a bit about yourself'}
            </p>
            
            {step === 1 && (
                <form onSubmit={handleRequestOTP}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input name="email" type="email" value={formData.email} onChange={handleChange} required className="form-input" placeholder="you@example.com" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">I am a:</label>
                        <select name="role" value={formData.role} onChange={handleChange} className="form-input">
                            <option value="tenant">Tenant (Looking for a room)</option>
                            <option value="owner">Owner (Managing a hostel)</option>
                        </select>
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary">{loading ? 'Sending Code...' : 'Create Account'}</button>
                </form>
            )}

            {step === 2 && (
                <form onSubmit={handleVerifyOTP}>
                    <div className="form-group">
                        <label className="form-label">Verification Code</label>
                        <input 
                            name="otp" 
                            type="text" 
                            value={formData.otp} 
                            onChange={handleChange} 
                            maxLength="6" 
                            placeholder="000000" 
                            required 
                            className="form-input"
                            style={{ textAlign: 'center', fontSize: '1.5rem', letterSpacing: '0.5rem', fontWeight: 'bold' }} 
                        />
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary" style={{ backgroundColor: '#10b981' }}>{loading ? 'Verifying...' : 'Verify Email'}</button>
                    <button type="button" onClick={() => setStep(1)} style={{ width: '100%', background: 'none', border: 'none', color: '#64748b', marginTop: '15px', cursor: 'pointer', fontSize: '0.875rem' }}>Use a different email</button>
                </form>
            )}

            {step === 3 && (
                <form onSubmit={handleRegisterFinal}>
                    <div style={{ display: 'flex', gap: '12px', marginBottom: '1.25rem' }}>
                        <div style={{ flex: 1 }}>
                            <label className="form-label">First Name</label>
                            <input name="first_name" type="text" value={formData.first_name} onChange={handleChange} required className="form-input" />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label className="form-label">Last Name</label>
                            <input name="last_name" type="text" value={formData.last_name} onChange={handleChange} required className="form-input" />
                        </div>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <input name="phone_number" type="text" value={formData.phone_number} onChange={handleChange} required className="form-input" placeholder="+1 (555) 000-0000" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Set Password</label>
                        <input name="password" type="password" value={formData.password} onChange={handleChange} required className="form-input" placeholder="Min. 8 characters" />
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary" style={{ marginTop: '10px' }}>{loading ? 'Creating Account...' : 'Complete Registration'}</button>
                </form>
            )}

            {message && (
                <div style={{ 
                    marginTop: '20px', 
                    padding: '12px', 
                    textAlign: 'center', 
                    borderRadius: '8px', 
                    fontSize: '0.875rem',
                    backgroundColor: message.includes('fail') ? '#fef2f2' : '#f0fdf4', 
                    color: message.includes('fail') ? '#991b1b' : '#166534',
                    border: `1px solid ${message.includes('fail') ? '#fee2e2' : '#dcfce7'}`
                }}>
                    {message}
                </div>
            )}
        </div>
    );
};

export default Register;
