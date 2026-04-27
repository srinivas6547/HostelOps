import React, { useState, useEffect } from 'react';

const RoomManagement = ({ hostel, onBack }) => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('list'); // 'list', 'bulk'
    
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

    const [selectedFloor, setSelectedFloor] = useState(null);

    const roomsByFloor = rooms
        .filter(r => r.hostel === hostel.id)
        .reduce((acc, room) => {
            const floor = room.floor || 0;
            if (!acc[floor]) acc[floor] = [];
            acc[floor].push(room);
            return acc;
        }, {});

    const sortedFloors = Object.keys(roomsByFloor).sort((a, b) => a - b);

    return (
        <div style={{ width: '100%' }}>
            {/* Nav Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <button 
                        onClick={selectedFloor !== null ? () => setSelectedFloor(null) : onBack} 
                        className="btn btn-secondary" 
                        style={{ marginBottom: '16px', padding: '6px 12px' }}
                    >
                        ← {selectedFloor !== null ? 'Back to Floors' : 'Back to Properties'}
                    </button>
                    <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '1.5rem', opacity: 0.5 }}>🏢</span> {hostel.name}
                        {selectedFloor !== null && (
                            <>
                                <span style={{ color: '#cbd5e1', fontWeight: '300' }}>/</span>
                                <span style={{ color: '#4f46e5' }}>Floor {selectedFloor}</span>
                            </>
                        )}
                    </h1>
                    <p style={{ color: '#64748b', marginTop: '4px' }}>
                        {selectedFloor !== null 
                            ? `Managing ${roomsByFloor[selectedFloor]?.length} rooms on this floor` 
                            : 'Select a floor to manage its inventory'}
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button 
                        onClick={() => {
                            setViewMode(viewMode === 'bulk' ? 'list' : 'bulk');
                            setSelectedFloor(null);
                        }}
                        className={`btn ${viewMode === 'bulk' ? 'btn-secondary' : 'btn-primary'}`}
                    >
                        {viewMode === 'bulk' ? 'View Inventory' : '+ Bulk Add Rooms'}
                    </button>
                </div>
            </div>

            {/* Bulk Generation View */}
            {viewMode === 'bulk' && (
                <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '32px', backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                        <h3 style={{ margin: 0 }}>Smart Room Generator</h3>
                        <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '4px' }}>Define a pattern to automatically create multiple rooms and their beds.</p>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '20px', marginTop: '24px' }}>
                            <div className="form-group">
                                <label className="form-label">Starting Room #</label>
                                <input className="form-input" type="number" placeholder="e.g. 101" value={bulkSettings.startNumber} onChange={e => setBulkSettings({...bulkSettings, startNumber: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Room Count</label>
                                <input className="form-input" type="number" value={bulkSettings.count} onChange={e => setBulkSettings({...bulkSettings, count: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Floor</label>
                                <input className="form-input" type="number" value={bulkSettings.floor} onChange={e => setBulkSettings({...bulkSettings, floor: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Room Type</label>
                                <select className="form-input" value={bulkSettings.room_type} onChange={e => setBulkSettings({...bulkSettings, room_type: e.target.value})}>
                                    <option value="NON_AC">Non-AC</option>
                                    <option value="AC">AC</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Beds/Room</label>
                                <input className="form-input" type="number" value={bulkSettings.capacity} onChange={e => setBulkSettings({...bulkSettings, capacity: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Price/Bed</label>
                                <input className="form-input" type="number" placeholder="₹" value={bulkSettings.price_per_bed} onChange={e => setBulkSettings({...bulkSettings, price_per_bed: e.target.value})} />
                            </div>
                        </div>
                        <button onClick={generatePreview} className="btn btn-primary" style={{ marginTop: '10px' }}>
                            Generate Preview List
                        </button>
                    </div>

                    {previewRooms.length > 0 && (
                        <div style={{ padding: '32px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                <h3 style={{ margin: 0 }}>Review Generation List</h3>
                                <button onClick={submitBulkRooms} className="btn btn-primary" style={{ backgroundColor: '#10b981' }}>
                                    Confirm & Create {previewRooms.length} Rooms
                                </button>
                            </div>
                            <div className="bulk-table">
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr>
                                            <th>Room Number</th>
                                            <th>Type</th>
                                            <th>Beds</th>
                                            <th>Price</th>
                                            <th>Floor</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {previewRooms.map((room, idx) => (
                                            <tr key={idx}>
                                                <td><input className="form-input" style={{ padding: '6px' }} type="text" value={room.room_number} onChange={e => updatePreviewRoom(idx, 'room_number', e.target.value)} /></td>
                                                <td>
                                                    <select className="form-input" style={{ padding: '6px' }} value={room.room_type} onChange={e => updatePreviewRoom(idx, 'room_type', e.target.value)}>
                                                        <option value="NON_AC">Non-AC</option>
                                                        <option value="AC">AC</option>
                                                    </select>
                                                </td>
                                                <td><input className="form-input" style={{ padding: '6px' }} type="number" value={room.capacity} onChange={e => updatePreviewRoom(idx, 'capacity', e.target.value)} /></td>
                                                <td><input className="form-input" style={{ padding: '6px' }} type="number" value={room.price_per_bed} onChange={e => updatePreviewRoom(idx, 'price_per_bed', e.target.value)} /></td>
                                                <td><input className="form-input" style={{ padding: '6px' }} type="number" value={room.floor} onChange={e => updatePreviewRoom(idx, 'floor', e.target.value)} /></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Room List View - Navigational */}
            {viewMode === 'list' && (
                <>
                    {/* Floor Selection Grid */}
                    {selectedFloor === null && (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
                            {sortedFloors.map(floor => {
                                const floorRooms = roomsByFloor[floor];
                                const totalBeds = floorRooms.reduce((acc, r) => acc + (r.beds?.length || 0), 0);
                                const occupiedBeds = floorRooms.reduce((acc, r) => 
                                    acc + (r.beds?.filter(b => b.status === 'occupied').length || 0), 0);
                                const occupancyPercent = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;

                                return (
                                    <div 
                                        key={floor} 
                                        onClick={() => setSelectedFloor(floor)}
                                        className="property-card"
                                        style={{ cursor: 'pointer', padding: '32px' }}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div style={{ 
                                                width: '56px', 
                                                height: '56px', 
                                                borderRadius: '16px', 
                                                backgroundColor: '#4f46e5', 
                                                color: 'white', 
                                                display: 'flex', 
                                                alignItems: 'center', 
                                                justifyContent: 'center',
                                                fontWeight: '800',
                                                fontSize: '1.25rem'
                                            }}>
                                                {floor}
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#1e293b' }}>{floorRooms.length}</div>
                                                <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>Rooms</div>
                                            </div>
                                        </div>

                                        <div style={{ marginTop: '24px' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
                                                <span style={{ color: '#64748b', fontWeight: '600' }}>Floor Occupancy</span>
                                                <span style={{ color: '#1e293b', fontWeight: '700' }}>{occupancyPercent}%</span>
                                            </div>
                                            <div style={{ height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                                                <div style={{ width: `${occupancyPercent}%`, height: '100%', backgroundColor: occupancyPercent > 80 ? '#ef4444' : '#10b981' }}></div>
                                            </div>
                                            <div style={{ marginTop: '12px', fontSize: '0.8rem', color: '#94a3b8' }}>
                                                {occupiedBeds} of {totalBeds} beds occupied
                                            </div>
                                        </div>

                                        <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #f1f5f9', color: '#4f46e5', fontWeight: '700', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            Manage Rooms →
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* Specific Floor Room List */}
                    {selectedFloor !== null && (
                        <div style={{ backgroundColor: 'white', borderRadius: '24px', border: '1px solid #f1f5f9', padding: '32px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <h2 style={{ margin: 0 }}>Room Inventory</h2>
                                    <div style={{ display: 'flex', gap: '20px' }}>
                                        <div style={{ textAlign: 'center' }}>
                                            <div style={{ fontSize: '1.25rem', fontWeight: '800' }}>{roomsByFloor[selectedFloor]?.filter(r => r.room_type === 'AC').length}</div>
                                            <div style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase' }}>AC Rooms</div>
                                        </div>
                                        <div style={{ textAlign: 'center' }}>
                                            <div style={{ fontSize: '1.25rem', fontWeight: '800' }}>{roomsByFloor[selectedFloor]?.filter(r => r.room_type === 'NON_AC').length}</div>
                                            <div style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase' }}>Non-AC</div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', padding: '12px 20px', backgroundColor: '#f8fafc', borderRadius: '14px', border: '1px solid #f1f5f9' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', fontWeight: '700', color: '#64748b' }}>
                                        <div style={{ width: '14px', height: '14px', borderRadius: '4px', backgroundColor: '#d1fae5', border: '1px solid #a7f3d0' }}></div> VACANT
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', fontWeight: '700', color: '#64748b' }}>
                                        <div style={{ width: '14px', height: '14px', borderRadius: '4px', backgroundColor: '#fee2e2', border: '1px solid #fecaca' }}></div> OCCUPIED
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', fontWeight: '700', color: '#64748b' }}>
                                        <div style={{ width: '14px', height: '14px', borderRadius: '4px', backgroundColor: '#fef3c7', border: '1px solid #fde68a' }}></div> RESERVED
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', fontWeight: '700', color: '#64748b' }}>
                                        <div style={{ width: '14px', height: '14px', borderRadius: '4px', backgroundColor: '#f1f5f9', border: '1px solid #e2e8f0' }}></div> MAINTENANCE
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
                                {roomsByFloor[selectedFloor]?.map(room => (
                                    <div key={room.id} className="property-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div>
                                                <div style={{ fontWeight: '800', fontSize: '1.2rem', color: '#1e293b' }}>Room {room.room_number}</div>
                                                <div style={{ 
                                                    display: 'inline-block', 
                                                    marginTop: '6px', 
                                                    padding: '2px 10px', 
                                                    backgroundColor: room.room_type === 'AC' ? '#e0e7ff' : '#f1f5f9', 
                                                    color: room.room_type === 'AC' ? '#4338ca' : '#475569',
                                                    borderRadius: '8px',
                                                    fontSize: '0.75rem',
                                                    fontWeight: '700'
                                                }}>
                                                    {room.room_type}
                                                </div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ fontWeight: '800', color: '#0f172a' }}>₹{room.price_per_bed}</div>
                                                <div style={{ fontSize: '0.65rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: '600' }}>per bed</div>
                                            </div>
                                        </div>

                                        <div style={{ padding: '16px 0', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9' }}>
                                            <div style={{ fontSize: '0.7rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.025em' }}>
                                                Bed Allocation
                                            </div>
                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(44px, 1fr))', gap: '10px' }}>
                                                {room.beds?.map(bed => {
                                                    let statusClass = 'bed-vacant';
                                                    let statusSymbol = '○';
                                                    if (bed.status === 'occupied') { statusClass = 'bed-occupied'; statusSymbol = '●'; }
                                                    else if (bed.status === 'reserved') { statusClass = 'bed-reserved'; statusSymbol = '◈'; }
                                                    else if (bed.status === 'maintenance') { statusClass = 'bed-maintenance'; statusSymbol = '✖'; }
                                                    
                                                    return (
                                                        <div 
                                                            key={bed.id} 
                                                            className={`bed-chip ${statusClass}`}
                                                            style={{ 
                                                                width: '100%', 
                                                                aspectRatio: '1/1',
                                                                borderRadius: '10px',
                                                                fontSize: '0.65rem',
                                                                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                                                                flexDirection: 'column',
                                                                gap: '1px'
                                                            }}
                                                            title={`Bed ${bed.bed_number} - ${bed.status}`}
                                                        >
                                                            <span style={{ fontSize: '0.8rem', lineHeight: 1 }}>{statusSymbol}</span>
                                                            <span style={{ fontWeight: '800' }}>{bed.bed_number.split('-').pop()}</span>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: '#64748b' }}>
                                            <span>Capacity: <b>{room.capacity}</b></span>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: room.beds?.filter(b => b.status === 'vacant').length > 0 ? '#10b981' : '#ef4444' }}></div>
                                                <span style={{ 
                                                    color: room.beds?.filter(b => b.status === 'vacant').length > 0 ? '#10b981' : '#ef4444',
                                                    fontWeight: '700'
                                                }}>
                                                    {room.beds?.filter(b => b.status === 'vacant').length} Vacant
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {(sortedFloors.length === 0) && (
                        <div style={{ textAlign: 'center', padding: '100px 0' }}>
                            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🛏️</div>
                            <h2>Your Inventory is Empty</h2>
                            <p style={{ color: '#64748b', maxWidth: '400px', margin: '10px auto 30px' }}>
                                You haven't added any rooms to this property yet. Use the bulk generator to set up your rooms in seconds.
                            </p>
                            <button onClick={() => setViewMode('bulk')} className="btn btn-primary">
                                Launch Smart Generator
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default RoomManagement;
