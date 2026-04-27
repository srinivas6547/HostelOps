import React, { useState, useEffect } from 'react';
import RoomManagement from './RoomManagement';

const OwnerDashboard = () => {
    const [hostels, setHostels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [selectedHostel, setSelectedHostel] = useState(null);
    
    // Form State
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        description: ''
    });

    useEffect(() => {
        fetchHostels();
    }, []);

    const fetchHostels = async () => {
        try {
            const token = localStorage.getItem('access_token');
            const response = await fetch('http://127.0.0.1:8000/api/hostels/my-hostels/', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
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
            fetchHostels(); // Refresh list
        } catch (err) {
            alert(err.message);
        }
    };

    if (loading) return <div className="p-4">Loading your properties...</div>;

    if (selectedHostel) {
        return <RoomManagement hostel={selectedHostel} onBack={() => { setSelectedHostel(null); fetchHostels(); }} />;
    }

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1>My Hostels</h1>
                <button 
                    onClick={() => setShowAddForm(!showAddForm)}
                    style={{ 
                        padding: '10px 20px', 
                        backgroundColor: '#00b894', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    {showAddForm ? 'Cancel' : '+ Add New Hostel'}
                </button>
            </div>

            {error && <div style={{ color: 'red', marginBottom: '20px' }}>{error}</div>}

            {showAddForm && (
                <div style={{ 
                    backgroundColor: '#fff', 
                    padding: '20px', 
                    borderRadius: '8px', 
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    marginBottom: '30px'
                }}>
                    <h3>Register New Hostel</h3>
                    <form onSubmit={handleCreateHostel}>
                        <div style={{ marginBottom: '15px' }}>
                            <label style={{ display: 'block', marginBottom: '5px' }}>Hostel Name</label>
                            <input 
                                type="text" 
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                                required 
                            />
                        </div>
                        <div style={{ marginBottom: '15px' }}>
                            <label style={{ display: 'block', marginBottom: '5px' }}>Address</label>
                            <textarea 
                                value={formData.address}
                                onChange={(e) => setFormData({...formData, address: e.target.value})}
                                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                                required 
                            />
                        </div>
                        <div style={{ marginBottom: '15px' }}>
                            <label style={{ display: 'block', marginBottom: '5px' }}>Description</label>
                            <textarea 
                                value={formData.description}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                            />
                        </div>
                        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#0984e3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                            Save Hostel
                        </button>
                    </form>
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {hostels.map(hostel => (
                    <div key={hostel.id} style={{ 
                        border: '1px solid #eee', 
                        borderRadius: '8px', 
                        padding: '15px',
                        backgroundColor: '#fff'
                    }}>
                        <h2 style={{ margin: '0 0 10px 0', color: '#2d3436' }}>{hostel.name}</h2>
                        <p style={{ color: '#636e72', fontSize: '0.9rem' }}>{hostel.address}</p>
                        <div style={{ marginTop: '15px', borderTop: '1px solid #eee', paddingTop: '10px' }}>
                            <p><strong>Rooms:</strong> {hostel.room_count}</p>
                            <button 
                                onClick={() => setSelectedHostel(hostel)}
                                style={{ 
                                    padding: '5px 12px', 
                                    backgroundColor: '#f1f2f6', 
                                    border: '1px solid #dfe4ea', 
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontSize: '0.8rem'
                                }}
                            >
                                Manage Rooms
                            </button>
                        </div>
                    </div>
                ))}
                {hostels.length === 0 && !showAddForm && <p>No hostels registered yet.</p>}
            </div>
        </div>
    );
};

export default OwnerDashboard;
