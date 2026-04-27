import React, { useState, useEffect } from 'react';
import RoomManagement from './RoomManagement';

const OwnerDashboard = () => {
    const [hostels, setHostels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [selectedHostel, setSelectedHostel] = useState(null);
    
    const [formData, setFormData] = useState({ name: '', address: '', description: '' });

    useEffect(() => {
        fetchHostels();
    }, []);

    const fetchHostels = async () => {
        try {
            const token = localStorage.getItem('access_token');
            const response = await fetch('http://127.0.0.1:8000/api/hostels/my-hostels/', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!response.ok) throw new Error('Failed to fetch hostels');
            const data = await response.json();
            setHostels(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateHostel = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('access_token');
            const response = await fetch('http://127.0.0.1:8000/api/hostels/my-hostels/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });
            if (!response.ok) throw new Error('Failed to create hostel');
            setShowAddForm(false);
            setFormData({ name: '', address: '', description: '' });
            fetchHostels();
        } catch (err) {
            alert(err.message);
        }
    };

    if (loading) return <div style={{ padding: '40px', color: '#64748b' }}>Loading your property empire...</div>;

    if (selectedHostel) {
        return <RoomManagement hostel={selectedHostel} onBack={() => { setSelectedHostel(null); fetchHostels(); }} />;
    }

    return (
        <div style={{ width: '100%' }}>
            {/* Header Section */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
                <div>
                    <h1 style={{ marginBottom: '8px' }}>Property Overview</h1>
                    <p style={{ color: '#64748b', margin: 0 }}>Manage your active hostels and monitor occupancy.</p>
                </div>
                <button onClick={() => setShowAddForm(true)} className="btn btn-primary">
                    <span style={{ fontSize: '1.2rem' }}>+</span> Add New Property
                </button>
            </div>

            {/* Stats Overview */}
            <div className="stat-grid">
                <div className="stat-card">
                    <span className="stat-label">Total Hostels</span>
                    <span className="stat-value">{hostels.length}</span>
                </div>
                <div className="stat-card">
                    <span className="stat-label">Total Rooms</span>
                    <span className="stat-value">{hostels.reduce((acc, h) => acc + (h.room_count || 0), 0)}</span>
                </div>
                <div className="stat-card">
                    <span className="stat-label">Monthly Revenue</span>
                    <span className="stat-value">₹ 0.00</span>
                </div>
            </div>

            {/* Property Grid */}
            <div className="property-grid">
                {hostels.map(hostel => (
                    <div key={hostel.id} className="property-card">
                        <div className="property-img-placeholder">🏢</div>
                        <div className="property-content">
                            <div className="badge badge-success" style={{ marginBottom: '12px' }}>Active</div>
                            <h3 className="property-title">{hostel.name}</h3>
                            <div className="property-address">
                                📍 {hostel.address}
                            </div>
                            <p style={{ fontSize: '0.85rem', color: '#64748b', lineClamp: 2, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                {hostel.description || 'No description provided.'}
                            </p>
                        </div>
                        <div className="property-footer">
                            <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#475569' }}>
                                {hostel.room_count} Rooms
                            </span>
                            <button onClick={() => setSelectedHostel(hostel)} className="btn btn-secondary">
                                Manage Property →
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {hostels.length === 0 && !showAddForm && (
                <div className="card" style={{ textAlign: 'center', padding: '60px', backgroundColor: 'transparent', borderStyle: 'dashed' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🏘️</div>
                    <h3>No Properties Found</h3>
                    <p style={{ color: '#64748b' }}>Start by adding your first hostel property to the platform.</p>
                    <button onClick={() => setShowAddForm(true)} className="btn btn-primary" style={{ marginTop: '20px' }}>
                        Add My First Property
                    </button>
                </div>
            )}

            {/* Add Hostel Modal */}
            {showAddForm && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2 style={{ marginTop: 0 }}>Register New Property</h2>
                        <p style={{ color: '#64748b', marginBottom: '24px' }}>Enter the details of your hostel building.</p>
                        <form onSubmit={handleCreateHostel}>
                            <div className="form-group">
                                <label className="form-label">Hostel Name</label>
                                <input 
                                    className="form-input"
                                    type="text" 
                                    placeholder="e.g. Royal Heights Gents Hostel"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Address</label>
                                <textarea 
                                    className="form-input"
                                    placeholder="Full physical address"
                                    style={{ height: '80px', resize: 'none' }}
                                    value={formData.address}
                                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description (Optional)</label>
                                <textarea 
                                    className="form-input"
                                    placeholder="Tell potential tenants about your hostel..."
                                    style={{ height: '80px', resize: 'none' }}
                                    value={formData.description}
                                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
                                <button type="button" onClick={() => setShowAddForm(false)} className="btn btn-secondary" style={{ flex: 1 }}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                                    Register Property
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OwnerDashboard;
