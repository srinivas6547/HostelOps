import React from 'react';

const Layout = ({ children, userRole, onLogout, setView, currentView }) => {
    const isOwner = userRole === 'owner';

    const menuItems = isOwner ? [
        { id: 'dashboard', label: 'My Hostels', icon: '🏠' },
        { id: 'reservations', label: 'Reservations', icon: '📋' },
        { id: 'payments', label: 'Payments', icon: '💰' },
        { id: 'reports', label: 'Reports', icon: '📊' },
    ] : [
        { id: 'explore', label: 'Find Hostels', icon: '🔍' },
        { id: 'my-bookings', label: 'My Bookings', icon: '🛏️' },
        { id: 'profile', label: 'My Profile', icon: '👤' },
    ];

    return (
        <div style={containerStyle}>
            {/* Sidebar */}
            <aside style={sidebarStyle}>
                <div style={logoStyle}>
                    <h2 style={{ color: '#fff', margin: 0, fontSize: '1.5rem', letterSpacing: '-0.5px' }}>
                        Hostel<span style={{ color: '#818cf8' }}>Ops</span>
                    </h2>
                </div>
                
                <nav style={{ marginTop: '30px', flex: 1 }}>
                    {menuItems.map(item => (
                        <div 
                            key={item.id}
                            onClick={() => setView(item.id)}
                            style={{
                                ...navItemStyle,
                                backgroundColor: currentView === item.id ? 'rgba(255,255,255,0.1)' : 'transparent',
                                color: currentView === item.id ? '#fff' : '#94a3b8',
                                borderLeft: currentView === item.id ? '4px solid #818cf8' : '4px solid transparent'
                            }}
                        >
                            <span style={{ marginRight: '12px', opacity: currentView === item.id ? 1 : 0.7 }}>{item.icon}</span>
                            {item.label}
                        </div>
                    ))}
                </nav>

                <div style={logoutContainer}>
                    <button onClick={onLogout} style={logoutButtonStyle}>
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div style={mainAreaStyle}>
                {/* Top Header */}
                <header style={headerStyle}>
                    <div style={{ fontWeight: '700', color: '#1e293b', fontSize: '1.1rem' }}>
                        {menuItems.find(i => i.id === currentView)?.label || 'Overview'}
                    </div>
                    <div style={userBadgeStyle}>
                        <div style={{ textAlign: 'right', marginRight: '12px' }}>
                            <div style={{ fontWeight: '700', color: '#1e293b', fontSize: '0.9rem' }}>{userRole === 'owner' ? 'Administrator' : 'Tenant User'}</div>
                            <div style={{ color: '#64748b', fontSize: '0.75rem' }}>{userRole === 'owner' ? 'Property Owner' : 'Verified Member'}</div>
                        </div>
                        <div style={avatarStyle}>{userRole?.[0]?.toUpperCase()}</div>
                    </div>
                </header>

                {/* Content */}
                <main style={contentStyle}>
                    {children}
                </main>
            </div>
        </div>
    );
};

// Styles
const containerStyle = { display: 'flex', height: '100vh', backgroundColor: '#f1f5f9', fontFamily: "'Inter', sans-serif" };
const sidebarStyle = { width: '260px', backgroundColor: '#1e293b', display: 'flex', flexDirection: 'column', padding: '20px 0' };
const logoStyle = { padding: '0 25px', marginBottom: '10px' };
const navItemStyle = { padding: '12px 25px', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'all 0.2s', fontWeight: '600', fontSize: '0.9rem' };
const logoutContainer = { padding: '20px 25px', borderTop: '1px solid rgba(255,255,255,0.1)' };
const logoutButtonStyle = { width: '100%', padding: '10px', backgroundColor: 'transparent', color: '#fca5a5', border: '1px solid #fca5a5', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' };
const mainAreaStyle = { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' };
const headerStyle = { height: '70px', backgroundColor: '#fff', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', flexShrink: 0 };
const userBadgeStyle = { display: 'flex', alignItems: 'center' };
const avatarStyle = { width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#4f46e5', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.1rem' };
const contentStyle = { flex: 1, padding: '40px', overflowY: 'auto' };

export default Layout;
