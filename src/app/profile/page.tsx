'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PageLayout from '@/components/Common/PageLayout';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

interface User {
    _id: string;
    name: string;
    email: string;
    role: string;
}

export default function ProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [loading, setLoading] = useState(true);

    // Data States
    const [orders, setOrders] = useState<any[]>([]);
    const [library, setLibrary] = useState<any[]>([]);
    const [profileData, setProfileData] = useState<any>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('efv_user');
        const token = localStorage.getItem('efv_token');

        if (!storedUser || !token) {
            router.push('/login');
            return;
        }

        const userData = JSON.parse(storedUser);
        setUser(userData);
        fetchDashboardData(token);
    }, [router]);

    const fetchDashboardData = async (token: string) => {
        setLoading(true);
        try {
            const [ordersRes, libraryRes, profileRes] = await Promise.all([
                fetch(`${API_BASE}/api/orders/my-orders`, { headers: { Authorization: `Bearer ${token}` } }),
                fetch(`${API_BASE}/api/library/my-library`, { headers: { Authorization: `Bearer ${token}` } }),
                fetch(`${API_BASE}/api/users/profile`, { headers: { Authorization: `Bearer ${token}` } }),
            ]);

            if (ordersRes.ok) setOrders(await ordersRes.json());
            if (libraryRes.ok) setLibrary(await libraryRes.json());
            if (profileRes.ok) setProfileData(await profileRes.json());
        } catch (err) {
            console.error('Failed to fetch dashboard data', err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('efv_token');
        localStorage.removeItem('efv_user');
        window.dispatchEvent(new Event('efv_auth_change'));
        router.push('/');
    };

    if (!user) return null;

    return (
        <PageLayout page="profile">
            <style>{`
        .profile-wrapper { display: flex; min-height: 100vh; padding-top: 100px; gap: 30px; }
        .sidebar { width: 280px; flex-shrink: 0; background: rgba(255,255,255,0.02); border-right: 1px solid rgba(255,255,255,0.05); padding: 30px; }
        .main-content { flex: 1; padding: 30px 40px 60px 0; }
        .nav-item { display: flex; align-items: center; gap: 15px; padding: 15px 20px; border-radius: 12px; color: rgba(255,255,255,0.6); cursor: pointer; transition: 0.3s; margin-bottom: 5px; font-weight: 500; }
        .nav-item:hover { background: rgba(255,255,255,0.05); color: white; }
        .nav-item.active { background: rgba(255,211,105,0.1); color: #FFD369; border: 1px solid rgba(255,211,105,0.2); }
        .user-profile-sm { display: flex; align-items: center; gap: 15px; padding: 20px; background: rgba(255,255,255,0.03); border-radius: 16px; margin-bottom: 30px; border: 1px solid rgba(255,255,255,0.05); }
        .avatar { width: 48px; height: 48px; border-radius: 50%; background: #FFD369; color: #000; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.2rem; }
        .status-badge { padding: 4px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; }
        .status-paid { background: rgba(16, 185, 129, 0.2); color: #34d399; }
        .status-processing { background: rgba(245, 158, 11, 0.2); color: #fbbf24; }
        .library-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
        .lib-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 15px; padding: 15px; text-align: center; transition: 0.3s; }
        .lib-card:hover { transform: translateY(-5px); border-color: #FFD369; }
        .lib-card img { width: 100%; height: 260px; object-fit: cover; border-radius: 10px; margin-bottom: 12px; }
        @media (max-width: 992px) { .profile-wrapper { flex-direction: column; padding-right: 20px; } .sidebar { width: 100%; border-right: none; border-bottom: 1px solid rgba(255,255,255,0.05); padding: 20px; } .main-content { padding: 20px; } }
      `}</style>

            <div className="container">
                <div className="profile-wrapper">
                    {/* Sidebar */}
                    <aside className="sidebar">
                        <div className="user-profile-sm">
                            <div className="avatar">{user.name.charAt(0)}</div>
                            <div>
                                <h4 style={{ margin: 0 }}>{user.name}</h4>
                                <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.6 }}>{user.role === 'admin' ? 'Administrator' : 'Standard Member'}</p>
                            </div>
                        </div>

                        <nav>
                            <div className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
                                <i className="fas fa-th-large"></i> Dashboard
                            </div>
                            <div className={`nav-item ${activeTab === 'library' ? 'active' : ''}`} onClick={() => setActiveTab('library')}>
                                <i className="fas fa-book"></i> My Library
                            </div>
                            <div className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
                                <i className="fas fa-shopping-bag"></i> Orders
                            </div>
                            <div className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
                                <i className="fas fa-cog"></i> Settings
                            </div>
                            <div className="nav-item" onClick={handleLogout} style={{ marginTop: '20px', color: '#ff5a5a' }}>
                                <i className="fas fa-sign-out-alt"></i> Logout
                            </div>
                        </nav>
                    </aside>

                    {/* Main Content */}
                    <main className="main-content">
                        {activeTab === 'dashboard' && (
                            <div className="reveal active">
                                <h2 className="gradient-text" style={{ marginBottom: '30px' }}>Dashboard</h2>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                                    <div className="glass-panel" style={{ padding: '25px' }}>
                                        <h5 style={{ opacity: 0.6, margin: '0 0 10px' }}>Total Purchases</h5>
                                        <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#FFD369' }}>{orders.length}</div>
                                    </div>
                                    <div className="glass-panel" style={{ padding: '25px' }}>
                                        <h5 style={{ opacity: 0.6, margin: '0 0 10px' }}>Library Items</h5>
                                        <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#FFD369' }}>{library.length}</div>
                                    </div>
                                </div>

                                <div className="glass-panel" style={{ marginTop: '30px', padding: '30px' }}>
                                    <h3 style={{ marginBottom: '20px' }}>Recent Activites</h3>
                                    {library.length > 0 ? (
                                        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                            <img src={library[0].thumbnail} style={{ width: '80px', borderRadius: '10px' }} alt="Latest" />
                                            <div>
                                                <h4 style={{ margin: '0 0 5px' }}>{library[0].title}</h4>
                                                <p style={{ margin: 0, opacity: 0.6 }}>Added to your library</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <p style={{ opacity: 0.5 }}>No recent activities found.</p>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'library' && (
                            <div className="reveal active">
                                <h2 className="gradient-text" style={{ marginBottom: '30px' }}>Digital Library</h2>
                                {library.length === 0 ? (
                                    <div style={{ textAlign: 'center', padding: '80px 0', opacity: 0.5 }}>
                                        <i className="fas fa-book-open" style={{ fontSize: '3rem', marginBottom: '20px' }}></i>
                                        <p>Your library is empty. Visit the marketplace to add items.</p>
                                    </div>
                                ) : (
                                    <div className="library-grid">
                                        {library.map((item) => (
                                            <div key={item._id} className="lib-card">
                                                <img src={item.thumbnail} alt={item.title} />
                                                <h4 style={{ fontSize: '0.95rem', margin: '10px 0 5px' }}>{item.title}</h4>
                                                <p style={{ fontSize: '0.75rem', opacity: 0.6, textTransform: 'uppercase' }}>{item.type}</p>
                                                <button className="btn btn-gold small" style={{ width: '100%', marginTop: '10px' }}>
                                                    {item.type.includes('AUDIO') ? 'Listen' : 'Read Now'}
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'orders' && (
                            <div className="reveal active">
                                <h2 className="gradient-text" style={{ marginBottom: '30px' }}>Order History</h2>
                                {orders.length === 0 ? (
                                    <p style={{ opacity: 0.5 }}>You haven't placed any orders yet.</p>
                                ) : (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                        {orders.map((order) => (
                                            <div key={order._id} className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <div>
                                                    <h4 style={{ margin: '0 0 5px', color: '#FFD369' }}>#{order.orderId}</h4>
                                                    <p style={{ margin: '0 0 5px', fontSize: '0.9rem' }}>{new Date(order.createdAt).toLocaleDateString()}</p>
                                                    <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.7 }}>{order.items.map((i: any) => i.title).join(', ')}</p>
                                                </div>
                                                <div style={{ textAlign: 'right' }}>
                                                    <div style={{ fontWeight: 800, fontSize: '1.2rem', marginBottom: '8px' }}>₹{order.totalAmount}</div>
                                                    <span className={`status-badge status-${order.status.toLowerCase()}`}>{order.status}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'settings' && (
                            <div className="reveal active">
                                <h2 className="gradient-text" style={{ marginBottom: '30px' }}>Account Settings</h2>
                                <div className="glass-panel" style={{ padding: '30px', maxWidth: '600px' }}>
                                    <div className="input-group">
                                        <label className="auth-label">Full Name</label>
                                        <input type="text" className="auth-input" defaultValue={user.name} />
                                    </div>
                                    <div className="input-group">
                                        <label className="auth-label">Email Address</label>
                                        <input type="email" className="auth-input" defaultValue={user.email} disabled />
                                    </div>
                                    <button className="btn btn-gold" style={{ marginTop: '20px' }}>Update Profile</button>
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </PageLayout>
    );
}
