'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    thumbnail?: string;
    subtitle?: string;
    type?: string;
}

// ---------- Global Cart Events ----------
export const CART_EVENT = 'efv_cart_update';

export function getCart(): CartItem[] {
    if (typeof window === 'undefined') return [];
    try {
        return JSON.parse(localStorage.getItem('efv_cart') || '[]');
    } catch { return []; }
}

export function saveCart(items: CartItem[]) {
    localStorage.setItem('efv_cart', JSON.stringify(items));
    window.dispatchEvent(new Event(CART_EVENT));
}

export function addToCart(item: CartItem) {
    const cart = getCart();
    const existing = cart.findIndex((c) => c.id === item.id);
    if (existing !== -1) {
        cart[existing].quantity += item.quantity;
    } else {
        cart.push(item);
    }
    saveCart(cart);
    window.dispatchEvent(new CustomEvent('efv_cart_open'));
}

export function removeFromCart(id: string) {
    saveCart(getCart().filter((c) => c.id !== id));
}

// ---------- Cart Panel Component ----------
export default function CartPanel() {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [user, setUser] = useState<any>(null);

    const refreshCart = useCallback(() => {
        setCart(getCart());
        const u = localStorage.getItem('efv_user');
        setUser(u ? JSON.parse(u) : null);
    }, []);

    useEffect(() => {
        refreshCart();
        window.addEventListener(CART_EVENT, refreshCart);
        window.addEventListener('efv_auth_change', refreshCart);
        window.addEventListener('efv_cart_open', () => { setOpen(true); refreshCart(); });
        return () => {
            window.removeEventListener(CART_EVENT, refreshCart);
            window.removeEventListener('efv_auth_change', refreshCart);
        };
    }, [refreshCart]);

    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

    const updateQty = (id: string, delta: number) => {
        const updated = cart.map((c) =>
            c.id === id ? { ...c, quantity: Math.max(1, c.quantity + delta) } : c
        );
        saveCart(updated);
    };

    const handleCheckout = () => {
        if (!user) {
            alert('Please login to checkout.');
            setOpen(false);
            router.push('/login');
            return;
        }
        localStorage.removeItem('directCheckout');
        setOpen(false);
        router.push('/checkout');
    };

    return (
        <>
            <style>{`
        .cart-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.65); backdrop-filter: blur(4px); z-index: 9998; opacity: 0; pointer-events: none; transition: opacity 0.3s; }
        .cart-backdrop.open { opacity: 1; pointer-events: all; }
        #cart-panel { position: fixed; top: 0; right: -420px; width: 400px; max-width: 100vw; height: 100vh; background: linear-gradient(180deg, rgba(8,10,16,0.98) 0%, rgba(3,5,9,0.99) 100%); border-left: 1px solid rgba(255,211,105,0.15); z-index: 9999; display: flex; flex-direction: column; transition: right 0.35s cubic-bezier(0.4, 0, 0.2, 1); box-shadow: -20px 0 60px rgba(0,0,0,0.5); }
        #cart-panel.open { right: 0; }
        .cart-header { padding: 25px 25px 20px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(255,211,105,0.1); }
        .cart-header h3 { margin: 0; font-family:'Cinzel',serif; font-size: 1.1rem; }
        .close-cart { width: 34px; height: 34px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 1.1rem; transition: 0.2s; }
        .close-cart:hover { background: rgba(255,211,105,0.1); color: #FFD369; }
        .cart-items-list { flex: 1; overflow-y: auto; padding: 15px; scrollbar-width: thin; scrollbar-color: rgba(255,211,105,0.2) transparent; }
        .cart-item-row { display: flex; gap: 15px; padding: 15px 0; border-bottom: 1px solid rgba(255,255,255,0.05); align-items: center; }
        .cart-item-img { width: 60px; height: 85px; object-fit: cover; border-radius: 8px; border: 1px solid rgba(255,211,105,0.2); flex-shrink: 0; }
        .cart-item-info { flex: 1; }
        .cart-item-title { font-size: 0.9rem; font-weight: 600; margin-bottom: 3px; }
        .cart-item-price { color: #FFD369; font-weight: 700; font-size: 0.85rem; }
        .qty-controls { display: flex; align-items: center; gap: 10px; margin-top: 8px; }
        .qty-btn { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #fff; width: 26px; height: 26px; border-radius: 6px; cursor: pointer; font-size: 0.9rem; display: flex; align-items: center; justify-content: center; transition: 0.2s; }
        .qty-btn:hover { background: rgba(255,211,105,0.15); border-color: #FFD369; color: #FFD369; }
        .remove-btn { background: none; border: none; color: rgba(255,100,100,0.6); cursor: pointer; font-size: 0.8rem; margin-left: auto; padding: 4px; transition: 0.2s; }
        .remove-btn:hover { color: #ff6b6b; }
        .cart-footer { padding: 20px 25px; border-top: 1px solid rgba(255,211,105,0.1); }
        .cart-total-row { display: flex; justify-content: space-between; margin-bottom: 20px; font-size: 1rem; }
        .cart-total-row strong { color: #FFD369; font-size: 1.3rem; font-family: 'Cinzel', serif; }
        .cart-empty { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; opacity: 0.4; gap: 15px; }
        .cart-empty i { font-size: 3rem; }
        .cart-count-badge { position: absolute; top: -6px; right: -6px; background: #FFD369; color: #000; width: 18px; height: 18px; border-radius: 50%; font-size: 0.65rem; font-weight: 800; display: flex; align-items: center; justify-content: center; }
      `}</style>

            {/* Backdrop */}
            <div className={`cart-backdrop ${open ? 'open' : ''}`} onClick={() => setOpen(false)} />

            {/* Panel */}
            <div id="cart-panel" className={open ? 'open' : ''}>
                <div className="cart-header">
                    <h3>Your <span className="gold-text">Cart</span></h3>
                    <div className="close-cart" onClick={() => setOpen(false)}>×</div>
                </div>

                {cart.length === 0 ? (
                    <div className="cart-empty">
                        <i className="fas fa-shopping-bag"></i>
                        <p>Your cart is empty</p>
                        <Link href="/marketplace" className="btn btn-gold small" onClick={() => setOpen(false)} style={{ textDecoration: 'none' }}>
                            Browse Store
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="cart-items-list">
                            {cart.map((item) => (
                                <div key={item.id} className="cart-item-row">
                                    <img
                                        src={item.thumbnail || '/img/vol1-cover.png'}
                                        className="cart-item-img"
                                        alt={item.name}
                                        onError={(e) => { (e.target as HTMLImageElement).src = '/img/vol1-cover.png'; }}
                                    />
                                    <div className="cart-item-info">
                                        <div className="cart-item-title">{item.name}</div>
                                        {item.subtitle && <div style={{ fontSize: '0.75rem', opacity: 0.55 }}>{item.subtitle}</div>}
                                        <div className="cart-item-price">₹{item.price}</div>
                                        <div className="qty-controls">
                                            <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                                            <span style={{ fontWeight: 700, minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                            <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                                            <span style={{ fontSize: '0.85rem', opacity: 0.6 }}>= ₹{(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                    </div>
                                    <button className="remove-btn" onClick={() => removeFromCart(item.id)} title="Remove">
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="cart-footer">
                            <div className="cart-total-row">
                                <span>Total:</span>
                                <strong>₹{total.toFixed(2)}</strong>
                            </div>
                            {!user ? (
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <Link href="/login" className="btn btn-outline" style={{ flex: 1, textAlign: 'center', textDecoration: 'none', padding: '12px' }} onClick={() => setOpen(false)}>
                                        Login
                                    </Link>
                                    <Link href="/login" className="btn btn-gold" style={{ flex: 1, textAlign: 'center', textDecoration: 'none', padding: '12px' }} onClick={() => setOpen(false)}>
                                        Sign Up
                                    </Link>
                                </div>
                            ) : (
                                <button className="btn btn-gold" style={{ width: '100%', padding: '15px', fontSize: '1rem', fontFamily: 'Cinzel', fontWeight: 700 }} onClick={handleCheckout}>
                                    Checkout Now
                                </button>
                            )}
                        </div>
                    </>
                )}
            </div>
        </>
    );
}

// ---------- Cart Toggle Button (for Navbar) ----------
export function CartButton() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const update = () => setCount(getCart().reduce((s, i) => s + i.quantity, 0));
        update();
        window.addEventListener(CART_EVENT, update);
        return () => window.removeEventListener(CART_EVENT, update);
    }, []);

    return (
        <button
            onClick={() => window.dispatchEvent(new Event('efv_cart_open'))}
            style={{ position: 'relative', background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '1.1rem', padding: '8px', marginRight: '5px' }}
            aria-label="Cart"
        >
            <i className="fas fa-shopping-bag"></i>
            {count > 0 && <span className="cart-count-badge">{count}</span>}
        </button>
    );
}
