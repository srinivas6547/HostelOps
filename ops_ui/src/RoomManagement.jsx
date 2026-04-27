import React, { useState, useEffect } from 'react';

const RoomManagement = ({ hostel, onBack }) => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('list'); // 'list', 'add', 'bulk'
    
    // Preview state for bulk creation
    const [previewRooms, setPreviewRooms] = useState([]);
    const [bulkSettings, setBulkSettings] = useState({
        startNumber: '',
        count: 5,
        floor: 0,
        room_type: 'NON_AC',
        capacity: 2,
        price_per_bed: ''
    });

    useEffect(() => {
        fetchRooms();
    }, [hostel.id]);

    const fetchRooms = async () => {
        try {
            const token = localStorage.getItem('access_token');
            const response = await fetch(`http://127.0.0.1:8000/api/hostels/my-rooms/?hostel=${hostel.id}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            setRooms(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const generatePreview = () => {
        const newPreview = [];
        const start = parseInt(bulkSettings.startNumber);
        if (isNaN(start)) {
            alert("Please enter a valid starting room number");
            return;
        }

        for (let i = 0; i < bulkSettings.count; i++) {
            newPreview.push({
                room_number: (start + i).toString(),
                floor: bulkSettings.floor,
                room_type: bulkSettings.room_type,
                capacity: bulkSettings.capacity,
                price_per_bed: bulkSettings.price_per_bed,
                hostel: hostel.id
            });
        }
        setPreviewRooms(newPreview);
    };

    const updatePreviewRoom = (index, field, value) => {
        const updated = [...previewRooms];
        updated[index][field] = value;
        setPreviewRooms(updated);
    };

    const submitBulkRooms = async () => {
        if (previewRooms.length === 0) return;
        try {
            const token = localStorage.getItem('access_token');
            const response = await fetch('http://127.0.0.1:8000/api/hostels/my-rooms/bulk-create/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ rooms: previewRooms })
            });
            if (!response.ok) throw new Error('Failed to create rooms');
            
            setPreviewRooms([]);
            setViewMode('list');
            fetchRooms();
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
            <button onClick={onBack} style={{ marginBottom: '20px', cursor: 'pointer', background: 'none', border: 'none', color: '#0984e3', textDecoration: 'underline' }}>
                &larr; Back to Hostels
            </button>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Management: {hostel.name}</h2>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button 
                        onClick={() => setViewMode(viewMode === 'bulk' ? 'list' : 'bulk')}
                        style={{ padding: '8px 16px', backgroundColor: '#6c5ce7', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                    >
                        {viewMode === 'bulk' ? 'Cancel Bulk Add' : 'Bulk Add Rooms'}
                    </button>
                    <button 
                        onClick={() => setViewMode(viewMode === 'add' ? 'list' : 'add')}
                        style={{ padding: '8px 16px', backgroundColor: '#00b894', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                    >
                        {viewMode === 'add' ? 'Cancel' : '+ Add Single Room'}
                    </button>
                </div>
            </div>

            {viewMode === 'bulk' && (
                <div style={{ backgroundColor: '#f9f9f9', padding: '25px', borderRadius: '12px', marginBottom: '30px', border: '1px solid #ddd' }}>
                    <h3 style={{ marginTop: 0 }}>Step 1: Set Generation Pattern</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginBottom: '20px' }}>
                        <div>
                            <label style={labelStyle}>Start Room #</label>
                            <input type="number" placeholder="e.g. 201" value={bulkSettings.startNumber} onChange={e => setBulkSettings({...bulkSettings, startNumber: e.target.value})} style={inputStyle} />
                        </div>
                        <div>
                            <label style={labelStyle}>How many rooms?</label>
                            <input type="number" value={bulkSettings.count} onChange={e => setBulkSettings({...bulkSettings, count: e.target.value})} style={inputStyle} />
                        </div>
                        <div>
                            <label style={labelStyle}>Floor</label>
                            <input type="number" value={bulkSettings.floor} onChange={e => setBulkSettings({...bulkSettings, floor: e.target.value})} style={inputStyle} />
                        </div>
                        <div>
                            <label style={labelStyle}>Default Type</label>
                            <select value={bulkSettings.room_type} onChange={e => setBulkSettings({...bulkSettings, room_type: e.target.value})} style={inputStyle}>
                                <option value="NON_AC">Non-AC</option>
                                <option value="AC">AC</option>
                            </select>
                        </div>
                        <div>
                            <label style={labelStyle}>Beds per Room</label>
                            <input type="number" value={bulkSettings.capacity} onChange={e => setBulkSettings({...bulkSettings, capacity: e.target.value})} style={inputStyle} />
                        </div>
                        <div>
                            <label style={labelStyle}>Price per Bed</label>
                            <input type="number" value={bulkSettings.price_per_bed} onChange={e => setBulkSettings({...bulkSettings, price_per_bed: e.target.value})} style={inputStyle} />
                        </div>
                    </div>
                    <button onClick={generatePreview} style={{ padding: '10px 20px', backgroundColor: '#0984e3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                        Generate Preview List
                    </button>

                    {previewRooms.length > 0 && (
                        <div style={{ marginTop: '30px' }}>
                            <h3>Step 2: Review & Edit Rooms</h3>
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f1f2f6', textAlign: 'left' }}>
                                            <th style={thStyle}>Room #</th>
                                            <th style={thStyle}>Type</th>
                                            <th style={thStyle}>Beds</th>
                                            <th style={thStyle}>Price/Bed</th>
                                            <th style={thStyle}>Floor</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {previewRooms.map((room, idx) => (
                                            <tr key={idx} style={{ borderBottom: '1px solid #eee' }}>
                                                <td style={tdStyle}>
                                                    <input type="text" value={room.room_number} onChange={e => updatePreviewRoom(idx, 'room_number', e.target.value)} style={smallInput} />
                                                </td>
                                                <td style={tdStyle}>
                                                    <select value={room.room_type} onChange={e => updatePreviewRoom(idx, 'room_type', e.target.value)} style={smallInput}>
                                                        <option value="NON_AC">Non-AC</option>
                                                        <option value="AC">AC</option>
                                                    </select>
                                                </td>
                                                <td style={tdStyle}>
                                                    <input type="number" value={room.capacity} onChange={e => updatePreviewRoom(idx, 'capacity', e.target.value)} style={smallInput} />
                                                </td>
                                                <td style={tdStyle}>
                                                    <input type="number" value={room.price_per_bed} onChange={e => updatePreviewRoom(idx, 'price_per_bed', e.target.value)} style={smallInput} />
                                                </td>
                                                <td style={tdStyle}>
                                                    <input type="number" value={room.floor} onChange={e => updatePreviewRoom(idx, 'floor', e.target.value)} style={smallInput} />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div style={{ marginTop: '20px', textAlign: 'right' }}>
                                <button onClick={submitBulkRooms} style={{ padding: '12px 30px', backgroundColor: '#00b894', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                                    Create All {previewRooms.length} Rooms & Beds
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Existing Room List View */}
            {viewMode === 'list' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                    {rooms.filter(r => r.hostel === hostel.id).map(room => (
                        <div key={room.id} style={{ border: '1px solid #eee', padding: '15px', borderRadius: '12px', backgroundColor: 'white', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>Room {room.room_number}</h4>
                                <span style={{ padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', backgroundColor: room.room_type === 'AC' ? '#d1f2eb' : '#fdedec', color: room.room_type === 'AC' ? '#16a085' : '#c0392b', fontWeight: 'bold' }}>
                                    {room.room_type}
                                </span>
                            </div>
                            <p style={{ margin: '10px 0', color: '#2d3436', fontWeight: 'bold' }}>₹{room.price_per_bed} <small style={{ fontWeight: 'normal', color: '#636e72' }}>/ bed</small></p>
                            
                            <div style={{ marginTop: '15px' }}>
                                <div style={{ fontSize: '0.8rem', color: '#636e72', marginBottom: '8px' }}>Beds ({room.beds?.length}):</div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                    {room.beds && room.beds.map(bed => (
                                        <div key={bed.id} title={bed.status} style={{ 
                                            width: '24px', 
                                            height: '24px', 
                                            display: 'flex', 
                                            alignItems: 'center', 
                                            justifyContent: 'center',
                                            fontSize: '0.6rem', 
                                            borderRadius: '4px', 
                                            backgroundColor: bed.status === 'vacant' ? '#00b894' : '#fab1a0',
                                            color: 'white',
                                            cursor: 'help'
                                        }}>
                                            {bed.bed_number.split('-').pop()}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                    {rooms.filter(r => r.hostel === hostel.id).length === 0 && <p>No rooms found. Use "Bulk Add" to get started quickly!</p>}
                </div>
            )}
        </div>
    );
};

const inputStyle = { width: '100%', padding: '10px', marginTop: '5px', borderRadius: '6px', border: '1px solid #ddd', boxSizing: 'border-box' };
const smallInput = { width: '100%', padding: '6px', borderRadius: '4px', border: '1px solid #eee', boxSizing: 'border-box' };
const labelStyle = { display: 'block', fontSize: '0.85rem', color: '#636e72' };
const thStyle = { padding: '12px', borderBottom: '2px solid #eee' };
const tdStyle = { padding: '10px' };

export default RoomManagement;
