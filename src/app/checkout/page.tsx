'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    thumbnail?: string;
    subtitle?: string;
}

export default function CheckoutPage() {
    const router = useRouter();
    const [items, setItems] = useState<CartItem[]>([]);
    const [user, setUser] = useState<any>(null);
    const [placing, setPlacing] = useState(false);
    const [toast, setToast] = useState('');

    // Shipping form state
    const [form, setForm] = useState({
        name: '', phone: '', email: '',
        street: '', area: '', city: '',
        state: '', pincode: '', country: 'India',
    });

    useEffect(() => {
        const storedUser = localStorage.getItem('efv_user');
        const token = localStorage.getItem('efv_token');
        if (!storedUser || !token) {
            router.push('/login');
            return;
        }
        const u = JSON.parse(storedUser);
        setUser(u);
        setForm((f) => ({ ...f, name: u.name || '', email: u.email || '' }));

        // Load checkout items — direct or cart
        const direct = localStorage.getItem('directCheckout');
        const cart = JSON.parse(localStorage.getItem('efv_cart') || '[]');
        let checkoutItems: CartItem[] = [];
        if (direct) {
            const parsed = JSON.parse(direct);
            checkoutItems = Array.isArray(parsed) ? parsed : [parsed];
        } else {
            checkoutItems = cart;
        }

        if (checkoutItems.length === 0) {
            router.push('/marketplace');
            return;
        }
        setItems(checkoutItems);
    }, [router]);

    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);

    const showToast = (msg: string) => {
        setToast(msg);
        setTimeout(() => setToast(''), 3000);
    };

    const handlePlaceOrder = async () => {
        // Validate phone & pincode
        if (!/^\d{10}$/.test(form.phone)) { alert('Enter a valid 10-digit mobile number.'); return; }
        if (!/^\d{6}$/.test(form.pincode)) { alert('Enter a valid 6-digit pincode.'); return; }

        const token = localStorage.getItem('efv_token');
        setPlacing(true);
        showToast('Initializing secure payment...');

        try {
            // Create Razorpay order on backend
            const rzpRes = await fetch(`${API_BASE}/api/orders/razorpay`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: subtotal }),
            });
            const rzpData = await rzpRes.json();
            if (!rzpRes.ok) throw new Error(rzpData.message || 'Payment init failed');

            const options: any = {
                key: 'rzp_live_SBFlInxBiRfOGd',
                amount: rzpData.amount,
                currency: rzpData.currency || 'INR',
                name: 'EFV™ Energy Frequency Vibration',
                description: `Order — ${items.map((i) => i.name).join(', ')}`,
                order_id: rzpData.id,
                handler: async (resp: any) => {
                    showToast('Verifying payment...');
                    await verifyPayment(resp, token!);
                },
                prefill: { name: form.name, email: form.email, contact: form.phone },
                theme: { color: '#FFD369' },
                modal: { ondismiss: () => setPlacing(false) },
            };

            const Razorpay = (window as any).Razorpay;
            if (!Razorpay) { alert('Razorpay SDK not loaded. Please refresh.'); setPlacing(false); return; }
            const rzp = new Razorpay(options);
            rzp.open();
        } catch (e: any) {
            alert('Payment Error: ' + e.message);
            setPlacing(false);
        }
    };

    const verifyPayment = async (rzpResp: any, token: string) => {
        try {
            const res = await fetch(`${API_BASE}/api/orders/verify`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    razorpay_order_id: rzpResp.razorpay_order_id,
                    razorpay_payment_id: rzpResp.razorpay_payment_id,
                    razorpay_signature: rzpResp.razorpay_signature,
                    customer: {
                        name: form.name,
                        email: form.email,
                        address: `${form.street}, ${form.area}, ${form.city}, ${form.pincode}`,
                    },
                    items: items.map((i) => ({ productId: i.id, quantity: i.quantity })),
                }),
            });

            const verification = await res.json();
            if (res.ok) {
                // Clear cart / direct checkout
                if (!localStorage.getItem('directCheckout')) localStorage.removeItem('efv_cart');
                localStorage.removeItem('directCheckout');
                showToast('✅ Payment Successful!');
                setTimeout(() => router.push('/profile'), 1500);
            } else {
                throw new Error(verification.message || 'Verification failed');
            }
        } catch (e: any) {
            alert('Verification Error: ' + e.message);
            setPlacing(false);
        }
    };

    if (!user || items.length === 0) return null;

    return (
        <>
            {/* Load Razorpay SDK */}
            <script src="https://checkout.razorpay.com/v1/checkout.js" async />

            <style>{`
        body { padding-top: 0 !important; }
        .checkout-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; background: rgba(10,10,11,0.97); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255,211,105,0.1); padding: 0 40px; height: 70px; display: flex; align-items: center; justify-content: space-between; }
        .checkout-nav .logo { display: flex; align-items: center; gap: 8px; text-decoration: none; font-family: 'Cinzel', serif; font-size: 1.1rem; color: #FFD369; }
        .checkout-nav .logo img { height: 36px; }
        .back-to-market { color: #FFD369; text-decoration: none; font-family: 'Cinzel', serif; font-weight: 700; font-size: 0.85rem; display: flex; align-items: center; gap: 8px; text-shadow: 0 0 10px rgba(255,211,105,0.4); transition: 0.3s; }
        .back-to-market:hover { opacity: 0.75; }
        .checkout-wrapper { max-width: 1200px; margin: 100px auto 60px; padding: 0 20px; display: grid; grid-template-columns: 1.5fr 1fr; gap: 40px; }
        @media (max-width: 992px) { .checkout-wrapper { grid-template-columns: 1fr; } }
        .checkout-card { background: rgba(255,255,255,0.03); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 40px; }
        .section-title { font-family: 'Cinzel', serif; color: #FFD369; font-size: 1.4rem; margin-bottom: 25px; }
        .address-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .form-group { display: flex; flex-direction: column; gap: 8px; }
        .form-group.full { grid-column: span 2; }
        .form-label { font-size: 0.85rem; font-weight: 600; opacity: 0.75; }
        .form-input { background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.08); color: #fff; padding: 12px 15px; border-radius: 8px; font-size: 0.95rem; outline: none; transition: 0.3s; width: 100%; box-sizing: border-box; }
        .form-input:focus { border-color: #FFD369; }
        .form-select { background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.08); color: #fff; padding: 12px 15px; border-radius: 8px; font-size: 0.95rem; outline: none; width: 100%; box-sizing: border-box; }
        .checkout-item { display: flex; gap: 20px; padding: 20px 0; border-bottom: 1px solid rgba(255,255,255,0.08); }
        .checkout-item:last-child { border-bottom: none; }
        .item-img { width: 80px; height: 110px; object-fit: cover; border-radius: 8px; border: 1px solid #FFD369; flex-shrink: 0; }
        .item-info { flex: 1; }
        .item-title { font-size: 1rem; font-weight: 600; margin-bottom: 5px; }
        .item-meta { font-size: 0.85rem; opacity: 0.6; margin-bottom: 8px; }
        .item-price { color: #FFD369; font-weight: 700; }
        .summary-row { display: flex; justify-content: space-between; padding: 12px 0; font-size: 1rem; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .summary-row.grand { border-top: 1px solid #FFD369; border-bottom: none; margin-top: 10px; font-size: 1.5rem; color: #FFD369; font-weight: 800; font-family: 'Cinzel', serif; }
        .btn-place-order { background: #FFD369; color: #000; border: none; padding: 18px; border-radius: 10px; font-size: 1.1rem; font-weight: 800; font-family: 'Cinzel', serif; cursor: pointer; width: 100%; margin-top: 30px; transition: 0.3s; display: flex; align-items: center; justify-content: center; gap: 12px; }
        .btn-place-order:hover:not(:disabled) { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(255,211,105,0.3); }
        .btn-place-order:disabled { opacity: 0.5; cursor: not-allowed; }
        .checkout-toast { position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%) translateY(120px); background: #FFD369; color: #000; padding: 15px 30px; border-radius: 50px; font-weight: 700; z-index: 99999; transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); box-shadow: 0 10px 30px rgba(0,0,0,0.4); white-space: nowrap; }
        .checkout-toast.show { transform: translateX(-50%) translateY(0); }
        @media (max-width: 600px) { .address-grid { grid-template-columns: 1fr; } .form-group.full { grid-column: span 1; } }
      `}</style>

            {/* Minimal Checkout Nav */}
            <nav className="checkout-nav">
                <Link href="/" className="logo">
                    <img src="/img/AISA.svg" alt="EFV" />
                    <span>EFV<sup>TM</sup></span>
                </Link>
                <Link href="/marketplace" className="back-to-market">
                    <i className="fas fa-arrow-left"></i> GO TO MARKETPLACE
                </Link>
            </nav>

            <div className="checkout-wrapper">
                {/* Left — Shipping Form */}
                <div className="checkout-card">
                    <Link href="/marketplace" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                        <i className="fas fa-arrow-left"></i> Back to Shopping
                    </Link>
                    <h2 className="section-title">Shipping Details</h2>

                    <div className="address-grid">
                        <div className="form-group full">
                            <label className="form-label">Full Name</label>
                            <input className="form-input" type="text" placeholder="Gurumukh P Ahuja" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Mobile Number</label>
                            <input className="form-input" type="tel" placeholder="10-digit number" maxLength={10} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input className="form-input" type="email" placeholder="email@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                        </div>
                        <div className="form-group full">
                            <label className="form-label">House / Flat / Street</label>
                            <input className="form-input" type="text" placeholder="Bunglow No, Street Name" value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} required />
                        </div>
                        <div className="form-group full">
                            <label className="form-label">Area / Landmark</label>
                            <input className="form-input" type="text" placeholder="Near Meta Center, Opposite..." value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">City</label>
                            <input className="form-input" type="text" placeholder="e.g. Mumbai" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">State</label>
                            <input className="form-input" type="text" placeholder="e.g. Maharashtra" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Pincode</label>
                            <input className="form-input" type="text" placeholder="6-digit code" maxLength={6} value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Country</label>
                            <select className="form-select" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>
                                <option value="India">India</option>
                                <option value="USA">USA</option>
                                <option value="UK">UK</option>
                                <option value="Canada">Canada</option>
                                <option value="UAE">UAE</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Right — Order Summary */}
                <div className="checkout-card">
                    <h2 className="section-title">Order Summary</h2>

                    <div>
                        {items.map((item, idx) => (
                            <div key={idx} className="checkout-item">
                                <img
                                    src={item.thumbnail || '/img/vol1-cover.png'}
                                    alt={item.name}
                                    className="item-img"
                                    onError={(e) => { (e.target as HTMLImageElement).src = '/img/vol1-cover.png'; }}
                                />
                                <div className="item-info">
                                    <div className="item-title">{item.name}</div>
                                    <div className="item-meta">{item.subtitle || ''} {item.quantity > 1 ? `| Qty: ${item.quantity}` : ''}</div>
                                    <div className="item-price">₹{item.price}</div>
                                </div>
                                <div style={{ fontWeight: 700, alignSelf: 'center' }}>₹{(item.price * item.quantity).toFixed(2)}</div>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: '20px' }}>
                        <div className="summary-row"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
                        <div className="summary-row"><span>Shipping</span><span style={{ color: '#10b981' }}>FREE</span></div>
                        <div className="summary-row grand"><span>Total</span><span>₹{subtotal.toFixed(2)}</span></div>
                    </div>

                    <button
                        className="btn-place-order"
                        disabled={placing}
                        onClick={handlePlaceOrder}
                    >
                        {placing ? <><i className="fas fa-spinner fa-spin"></i> Processing...</> : <>PLACE ORDER <i className="fas fa-arrow-right"></i></>}
                    </button>
                    <p style={{ fontSize: '0.78rem', textAlign: 'center', marginTop: '15px', opacity: 0.4 }}>
                        Secure payment via Razorpay · SSL encrypted
                    </p>
                </div>
            </div>

            {/* Toast */}
            <div className={`checkout-toast ${toast ? 'show' : ''}`}>{toast}</div>
        </>
    );
}
