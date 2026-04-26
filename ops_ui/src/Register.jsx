import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
    const [step, setStep] = useState(1); // 1: Request, 2: Verify, 3: Final Setup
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
            setMessage(response.data.message);
            // Redirect to Login page here
        } catch (error) {
            setMessage('Registration failed. Please check details.');
        }
        setLoading(false);
    };

    return (
        <div style={{ maxWidth: '450px', margin: '50px auto', padding: '30px', border: '1px solid #ddd', borderRadius: '12px', fontFamily: 'Arial', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <h2 style={{ textAlign: 'center', color: '#333' }}>
                {step === 1 ? 'Create Account' : step === 2 ? 'Verify Email' : 'Complete Profile'}
            </h2>
            
            {step === 1 && (
                <form onSubmit={handleRequestOTP}>
                    <div style={{ marginBottom: '15px' }}>
                        <label>Email Address</label>
                        <input name="email" type="email" value={formData.email} onChange={handleChange} required style={inputStyle} />
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                        <label>Register as:</label>
                        <select name="role" value={formData.role} onChange={handleChange} style={inputStyle}>
                            <option value="tenant">Tenant</option>
                            <option value="owner">Hostel Owner</option>
                        </select>
                    </div>
                    <button type="submit" disabled={loading} style={buttonStyle}>{loading ? 'Sending...' : 'Next'}</button>
                </form>
            )}

            {step === 2 && (
                <form onSubmit={handleVerifyOTP}>
                    <p style={{ textAlign: 'center' }}>Enter code sent to <b>{formData.email}</b></p>
                    <input name="otp" type="text" value={formData.otp} onChange={handleChange} maxLength="6" placeholder="123456" required style={{ ...inputStyle, textAlign: 'center', fontSize: '20px', letterSpacing: '5px' }} />
                    <button type="submit" disabled={loading} style={{ ...buttonStyle, backgroundColor: '#28a745' }}>{loading ? 'Verifying...' : 'Verify'}</button>
                    <button type="button" onClick={() => setStep(1)} style={secondaryButtonStyle}>Change Email</button>
                </form>
            )}

            {step === 3 && (
                <form onSubmit={handleRegisterFinal}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <div style={{ flex: 1 }}><label>First Name</label><input name="first_name" type="text" value={formData.first_name} onChange={handleChange} required style={inputStyle} /></div>
                        <div style={{ flex: 1 }}><label>Last Name</label><input name="last_name" type="text" value={formData.last_name} onChange={handleChange} required style={inputStyle} /></div>
                    </div>
                    <div style={{ marginTop: '15px' }}><label>Phone Number</label><input name="phone_number" type="text" value={formData.phone_number} onChange={handleChange} required style={inputStyle} /></div>
                    <div style={{ marginTop: '15px' }}><label>Password (min 8 chars)</label><input name="password" type="password" value={formData.password} onChange={handleChange} required style={inputStyle} /></div>
                    <button type="submit" disabled={loading} style={{ ...buttonStyle, marginTop: '20px', backgroundColor: '#6c5ce7' }}>{loading ? 'Finalizing...' : 'Register'}</button>
                </form>
            )}

            {message && <div style={{ marginTop: '20px', padding: '10px', textAlign: 'center', borderRadius: '6px', backgroundColor: message.includes('success') || message.includes('sent') || message.includes('complete') ? '#d4edda' : '#f8d7da', color: message.includes('success') || message.includes('sent') || message.includes('complete') ? '#155724' : '#721c24' }}>{message}</div>}
        </div>
    );
};

const inputStyle = { width: '100%', padding: '10px', marginTop: '6px', border: '1px solid #ccc', borderRadius: '6px', boxSizing: 'border-box' };
const buttonStyle = { width: '100%', padding: '12px', marginTop: '10px', backgroundColor: '#0984e3', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' };
const secondaryButtonStyle = { width: '100%', marginTop: '10px', padding: '10px', background: 'none', border: '1px solid #ccc', borderRadius: '6px', cursor: 'pointer' };

export default Register;
