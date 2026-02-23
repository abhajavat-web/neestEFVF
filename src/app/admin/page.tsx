'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PageLayout from '@/components/Common/PageLayout';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function AdminDashboard() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [activeTab, setActiveTab] = useState('stats');
    const [loading, setLoading] = useState(true);

    // Admin Data
    const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0, users: 0 });
    const [products, setProducts] = useState<any[]>([]);
    const [orders, setOrders] = useState<any[]>([]);
    const [users, setUsers] = useState<any[]>([]);

    useEffect(() => {
        const storedUser = localStorage.getItem('efv_user');
        const token = localStorage.getItem('efv_token');

        if (!storedUser || !token) {
            router.push('/login');
            return;
        }

        const userData = JSON.parse(storedUser);
        if (userData.role !== 'admin' && userData.email !== 'admin@uwo24.com') {
            router.push('/profile');
            return;
        }

        setUser(userData);
        fetchAdminData(token);
    }, [router]);

    const fetchAdminData = async (token: string) => {
        setLoading(true);
        try {
            const [prodRes, orderRes, userRes] = await Promise.all([
                fetch(`${API_BASE}/api/products`),
                fetch(`${API_BASE}/api/orders`, { headers: { Authorization: `Bearer ${token}` } }),
                fetch(`${API_BASE}/api/users`, { headers: { Authorization: `Bearer ${token}` } }),
            ]);

            const prods = await prodRes.json();
            const ords = await orderRes.json();
            const usrs = userRes.ok ? await userRes.json() : [];

            setProducts(prods);
            setOrders(ords);
            setUsers(usrs);

            const revenue = ords.reduce((sum: number, o: any) => {
                if (['Failed', 'Cancelled', 'Returned'].includes(o.status)) return sum;
                return sum + (o.totalAmount || 0);
            }, 0);

            setStats({
                products: prods.length,
                orders: ords.length,
                revenue,
                users: usrs.length
            });
        } catch (err) {
            console.error('Failed to fetch admin data', err);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateOrderStatus = async (orderId: string, status: string) => {
        const token = localStorage.getItem('efv_token');
        try {
            const res = await fetch(`${API_BASE}/api/orders/${orderId}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify({ status }),
            });
            if (res.ok) fetchAdminData(token!);
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const handleDeleteProduct = async (id: string) => {
        if (!confirm('Delete this product?')) return;
        const token = localStorage.getItem('efv_token');
        try {
            const res = await fetch(`${API_BASE}/api/products/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) fetchAdminData(token!);
        } catch (err) {
            alert('Delete failed');
        }
    };

    if (!user) return null;

    return (
        <PageLayout page="admin">
            <style>{`
        .admin-wrapper { display: flex; min-height: 100vh; padding-top: 100px; }
        .admin-sidebar { width: 260px; background: rgba(0,0,0,0.3); border-right: 1px solid rgba(255,255,255,0.05); padding: 30px; }
        .admin-main { flex: 1; padding: 40px; }
        .admin-nav-item { display: flex; align-items: center; gap: 12px; padding: 14px 18px; border-radius: 10px; color: rgba(255,255,255,0.6); cursor: pointer; transition: 0.3s; margin-bottom: 5px; }
        .admin-nav-item:hover { background: rgba(255,255,255,0.05); color: #fff; }
        .admin-nav-item.active { background: rgba(255,211,105,0.1); color: #FFD369; border: 1px solid rgba(255,211,105,0.2); }
        .stat-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 25px; }
        .admin-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        .admin-table th { text-align: left; padding: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); color: #FFD369; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1px; }
        .admin-table td { padding: 15px; border-bottom: 1px solid rgba(255,255,255,0.05); font-size: 0.9rem; }
        .status-pill { padding: 4px 10px; border-radius: 12px; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; }
        .badge-delivered { background: #065f46; color: #34d399; }
        .badge-processing { background: #92400e; color: #fbbf24; }
        .badge-shipped { background: #1e40af; color: #93c5fd; }
      `}</style>

            <div className="admin-wrapper">
                <aside className="admin-sidebar">
                    <div style={{ marginBottom: '30px', padding: '0 10px' }}>
                        <h3 style={{ fontFamily: 'Cinzel', color: '#FFD369', fontSize: '1.2rem' }}>Control Panel</h3>
                        <p style={{ fontSize: '0.75rem', opacity: 0.5 }}>EFV™ Management Level</p>
                    </div>
                    <nav>
                        <div className={`admin-nav-item ${activeTab === 'stats' ? 'active' : ''}`} onClick={() => setActiveTab('stats')}>
                            <i className="fas fa-chart-line"></i> Statistics
                        </div>
                        <div className={`admin-nav-item ${activeTab === 'products' ? 'active' : ''}`} onClick={() => setActiveTab('products')}>
                            <i className="fas fa-box"></i> Products
                        </div>
                        <div className={`admin-nav-item ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
                            <i className="fas fa-shopping-cart"></i> Orders
                        </div>
                        <div className={`admin-nav-item ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
                            <i className="fas fa-users"></i> Users
                        </div>
                        <div className="admin-nav-item" onClick={() => router.push('/profile')} style={{ marginTop: '20px' }}>
                            <i className="fas fa-user-circle"></i> Exit to Profile
                        </div>
                    </nav>
                </aside>

                <main className="admin-main">
                    {activeTab === 'stats' && (
                        <div>
                            <h2 className="gradient-text" style={{ marginBottom: '40px' }}>System Overview</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
                                <div className="stat-card">
                                    <h5 style={{ opacity: 0.5, margin: '0 0 10px' }}>Revenue</h5>
                                    <div style={{ fontSize: '2rem', fontWeight: 800, color: '#FFD369' }}>₹{stats.revenue.toLocaleString()}</div>
                                </div>
                                <div className="stat-card">
                                    <h5 style={{ opacity: 0.5, margin: '0 0 10px' }}>Total Orders</h5>
                                    <div style={{ fontSize: '2rem', fontWeight: 800 }}>{stats.orders}</div>
                                </div>
                                <div className="stat-card">
                                    <h5 style={{ opacity: 0.5, margin: '0 0 10px' }}>Active Products</h5>
                                    <div style={{ fontSize: '2rem', fontWeight: 800 }}>{stats.products}</div>
                                </div>
                                <div className="stat-card">
                                    <h5 style={{ opacity: 0.5, margin: '0 0 10px' }}>Current Users</h5>
                                    <div style={{ fontSize: '2rem', fontWeight: 800 }}>{stats.users}</div>
                                </div>
                            </div>

                            <div className="glass-panel" style={{ marginTop: '40px', padding: '30px' }}>
                                <h3 style={{ marginBottom: '20px' }}>Quick Actions</h3>
                                <div style={{ display: 'flex', gap: '15px' }}>
                                    <button className="btn btn-gold small" onClick={() => setActiveTab('products')}>Manage Inventory</button>
                                    <button className="btn btn-outline small" onClick={() => setActiveTab('orders')}>Pending Shipments</button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'products' && (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                                <h2 className="gradient-text">Manage Products</h2>
                                <button className="btn btn-gold small">+ Add New Book</button>
                            </div>
                            <div className="glass-panel" style={{ padding: '0 0 20px' }}>
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Thumbnail</th>
                                            <th>Title</th>
                                            <th>Type</th>
                                            <th>Price</th>
                                            <th>Language</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map((p) => (
                                            <tr key={p._id}>
                                                <td><img src={p.thumbnail} style={{ width: '40px', height: '55px', objectFit: 'cover', borderRadius: '4px' }} alt="" /></td>
                                                <td style={{ fontWeight: 600 }}>{p.title}</td>
                                                <td>{p.type}</td>
                                                <td style={{ color: '#FFD369', fontWeight: 700 }}>₹{p.price}</td>
                                                <td>{p.language || 'N/A'}</td>
                                                <td>
                                                    <div style={{ display: 'flex', gap: '10px' }}>
                                                        <button className="btn btn-outline small" style={{ padding: '5px 10px' }}><i className="fas fa-edit"></i></button>
                                                        <button className="btn btn-outline small" style={{ padding: '5px 10px', color: '#ff5a5a' }} onClick={() => handleDeleteProduct(p._id)} theme-color="danger"><i className="fas fa-trash"></i></button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'orders' && (
                        <div>
                            <h2 className="gradient-text" style={{ marginBottom: '30px' }}>Order Management</h2>
                            <div className="glass-panel" style={{ padding: '0' }}>
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Order ID</th>
                                            <th>Customer</th>
                                            <th>Amount</th>
                                            <th>Items</th>
                                            <th>Status</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orders.map((o) => (
                                            <tr key={o._id}>
                                                <td style={{ color: '#FFD369', fontWeight: 600 }}>#{o.orderId}</td>
                                                <td>{o.address?.fullName || 'N/A'}</td>
                                                <td style={{ fontWeight: 700 }}>₹{o.totalAmount}</td>
                                                <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{o.items.map((i: any) => i.title).join(', ')}</td>
                                                <td>
                                                    <span className={`status-pill badge-${o.status.toLowerCase()}`}>{o.status}</span>
                                                </td>
                                                <td>
                                                    <select
                                                        style={{ background: 'rgba(0,0,0,0.5)', color: '#fff', border: '1px solid #444', padding: '5px', borderRadius: '5px' }}
                                                        value={o.status}
                                                        onChange={(e) => handleUpdateOrderStatus(o._id, e.target.value)}
                                                    >
                                                        <option value="Processing">Processing</option>
                                                        <option value="Shipped">Shipped</option>
                                                        <option value="Delivered">Delivered</option>
                                                        <option value="Cancelled">Cancelled</option>
                                                    </select>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'users' && (
                        <div>
                            <h2 className="gradient-text" style={{ marginBottom: '30px' }}>Registered Users</h2>
                            <div className="glass-panel" style={{ padding: '0' }}>
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Joined</th>
                                            <th>Role</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map((u) => (
                                            <tr key={u._id}>
                                                <td style={{ fontWeight: 600 }}>{u.name}</td>
                                                <td>{u.email}</td>
                                                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                                                <td style={{ textTransform: 'capitalize' }}>{u.role}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </PageLayout>
    );
}
