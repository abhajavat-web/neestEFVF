'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PageLayout from '@/components/Common/PageLayout';
import { addToCart } from '@/components/Common/CartPanel';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

interface Product {
    _id: string;
    title: string;
    subtitle: string;
    type: 'HARDCOVER' | 'PAPERBACK' | 'AUDIOBOOK' | 'EBOOK';
    price: number;
    thumbnail: string;
    category: string;
    description: string;
    language: string;
    volume: string;
}

const STATIC_PRODUCTS: Product[] = [
    // Volume 1 Hindi
    { _id: 'efv_v1_hardcover', title: 'EFV™ VOL 1: ORIGIN CODE™', subtitle: 'Hardcover Edition', type: 'HARDCOVER', price: 599, thumbnail: '/img/vol1-cover.png', category: 'Physical', description: 'Learn the secrets of Energy and Alignment. Premium hardcover book.', language: 'Hindi', volume: '1' },
    { _id: 'efv_v1_paperback', title: 'EFV™ VOL 1: ORIGIN CODE™', subtitle: 'Paperback Edition', type: 'PAPERBACK', price: 399, thumbnail: '/img/vol1-cover.png', category: 'Physical', description: 'Learn the secrets of Energy and Alignment. Easy-to-carry paperback book.', language: 'Hindi', volume: '1' },
    { _id: 'efv_v1_audiobook', title: 'EFV™ VOL 1: ORIGIN CODE™', subtitle: 'Audiobook Edition', type: 'AUDIOBOOK', price: 199, thumbnail: '/img/vol1-cover.png', category: 'Digital', description: 'Listen and learn on the go. High-quality audio version.', language: 'Hindi', volume: '1' },
    { _id: 'efv_v1_ebook', title: 'EFV™ VOL 1: ORIGIN CODE™', subtitle: 'E-Book Edition', type: 'EBOOK', price: 149, thumbnail: '/img/vol1-cover.png', category: 'Digital', description: 'Read anytime, anywhere on your digital devices.', language: 'Hindi', volume: '1' },
    // Volume 1 English
    { _id: 'efv_v1_hardcover_en', title: 'EFV™ VOL 1: THE ORIGIN CODE™', subtitle: 'Hardcover Edition', type: 'HARDCOVER', price: 499, thumbnail: '/img/english_v1.jpeg', category: 'Physical', description: 'Learn the secrets of Energy and Alignment. Premium hardcover book.', language: 'English', volume: '1' },
    { _id: 'efv_v1_paperback_en', title: 'EFV™ VOL 1: THE ORIGIN CODE™', subtitle: 'Paperback Edition', type: 'PAPERBACK', price: 298, thumbnail: '/img/english_v1.jpeg', category: 'Physical', description: 'Learn the secrets of Energy and Alignment. Easy-to-carry paperback book.', language: 'English', volume: '1' },
    { _id: 'efv_v1_audiobook_en', title: 'EFV™ VOL 1: THE ORIGIN CODE™', subtitle: 'Audiobook Edition', type: 'AUDIOBOOK', price: 199, thumbnail: '/img/english_v1.jpeg', category: 'Digital', description: 'Listen and learn on the go. High-quality audio version.', language: 'English', volume: '1' },
    { _id: 'efv_v1_ebook_en', title: 'EFV™ VOL 1: THE ORIGIN CODE™', subtitle: 'E-Book Edition', type: 'EBOOK', price: 149, thumbnail: '/img/english_v1.jpeg', category: 'Digital', description: 'Read anytime, anywhere on your digital devices.', language: 'English', volume: '1' },
    // Volume 2 Hindi
    { _id: 'efv_v2_hardcover', title: 'EFV™ VOL 2: MINDOS™', subtitle: 'Hardcover Edition', type: 'HARDCOVER', price: 649, thumbnail: '/img/vol 2.png', category: 'Physical', description: 'An exploration of how thoughts and emotions shape our inner world.', language: 'Hindi', volume: '2' },
    { _id: 'efv_v2_paperback', title: 'EFV™ VOL 2: MINDOS™', subtitle: 'Paperback Edition', type: 'PAPERBACK', price: 449, thumbnail: '/img/vol 2.png', category: 'Physical', description: 'Decoding Thought, Emotion & The Architecture Of The Human Mind.', language: 'Hindi', volume: '2' },
    { _id: 'efv_v2_audiobook', title: 'EFV™ VOL 2: MINDOS™', subtitle: 'Audiobook Edition', type: 'AUDIOBOOK', price: 249, thumbnail: '/img/vol 2.png', category: 'Digital', description: 'The audiobook version of Volume 2. Decode the mind while on the go.', language: 'Hindi', volume: '2' },
    { _id: 'efv_v2_ebook', title: 'EFV™ VOL 2: MINDOS™', subtitle: 'E-Book Edition', type: 'EBOOK', price: 199, thumbnail: '/img/vol 2.png', category: 'Digital', description: 'The complete digital version of Volume 2. Accessible on all devices.', language: 'Hindi', volume: '2' },
    // Volume 2 English
    { _id: 'efv_v2_hardcover_en', title: 'EFV™ VOL 2: MINDOS™', subtitle: 'Hardcover Edition', type: 'HARDCOVER', price: 699, thumbnail: '/img/vol 2.png', category: 'Physical', description: 'The English hardcover edition of Volume 2. Explore the architecture of the human mind.', language: 'English', volume: '2' },
    { _id: 'efv_v2_paperback_en', title: 'EFV™ VOL 2: MINDOS™', subtitle: 'Paperback Edition', type: 'PAPERBACK', price: 499, thumbnail: '/img/vol 2.png', category: 'Physical', description: 'The English paperback edition. Decoding Thought, Emotion & The Architecture Of The Human Mind.', language: 'English', volume: '2' },
    { _id: 'efv_v2_audiobook_en', title: 'EFV™ VOL 2: MINDOS™', subtitle: 'Audiobook Edition', type: 'AUDIOBOOK', price: 299, thumbnail: '/img/vol 2.png', category: 'Digital', description: 'The English audio experience of Volume 2. Decode the architecture of the human mind on the go.', language: 'English', volume: '2' },
    { _id: 'efv_v2_ebook_en', title: 'EFV™ VOL 2: MINDOS™', subtitle: 'E-Book Edition', type: 'EBOOK', price: 249, thumbnail: '/img/vol 2.png', category: 'Digital', description: 'The complete English digital version of Volume 2. Accessible on all your devices.', language: 'English', volume: '2' },
];

const TYPE_ICONS: Record<string, string> = {
    HARDCOVER: 'fa-book',
    PAPERBACK: 'fa-book-open',
    AUDIOBOOK: 'fa-headphones',
    EBOOK: 'fa-tablet-alt',
};

function ProductCard({ product, onBuy, onCart }: { product: Product; onBuy: (p: Product) => void; onCart: (p: Product) => void }) {
    return (
        <div className="glass-panel product-card shine-box magnetic" style={{ textAlign: 'center', animation: 'fadeIn 0.8s ease forwards' }}>
            <div style={{ position: 'relative', marginBottom: '15px' }}>
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    loading="lazy"
                    style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '12px', display: 'block' }}
                />
                <span style={{
                    position: 'absolute', top: '10px', right: '10px',
                    background: 'rgba(0,0,0,0.8)', padding: '4px 10px',
                    borderRadius: '20px', fontSize: '0.65rem', fontWeight: 700,
                    color: 'var(--gold-energy)', border: '1px solid rgba(255,211,105,0.3)',
                    textTransform: 'uppercase', letterSpacing: '1px',
                }}>{product.language}</span>
            </div>

            <i className={`fas ${TYPE_ICONS[product.type] || 'fa-book'} gold-text`} style={{ fontSize: '1.2rem', marginBottom: '8px' }} />
            <h3 style={{ fontSize: '0.95rem', fontWeight: 800, lineHeight: 1.3, margin: '8px 0 4px' }}>{product.title}</h3>
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,211,105,0.7)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>
                {product.subtitle}
            </p>
            <p style={{ fontSize: '0.8rem', opacity: 0.7, lineHeight: 1.5, margin: '0 0 15px' }}>{product.description}</p>
            <span className="price" style={{ display: 'block', fontSize: '1.5rem', color: 'var(--gold-energy)', fontWeight: 700, margin: '16px 0' }}>
                ₹{product.price}
            </span>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <button
                    className="btn btn-gold magnetic"
                    style={{ flex: 1, padding: '10px 8px', fontSize: '0.75rem', borderRadius: '8px' }}
                    onClick={() => onBuy(product)}
                >
                    Buy Now
                </button>
                <button
                    className="btn btn-outline"
                    style={{ flex: 1, padding: '10px 8px', fontSize: '0.75rem', borderRadius: '8px' }}
                    onClick={() => onCart(product)}
                >
                    <i className="fas fa-shopping-cart" style={{ marginRight: '6px' }} />
                    Cart
                </button>
            </div>
        </div>
    );
}

export default function MarketplacePage() {
    const router = useRouter();
    const [filter, setFilter] = useState<'All' | 'Physical' | 'Digital'>('All');
    const [langFilter, setLangFilter] = useState<'All' | 'Hindi' | 'English'>('All');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [qty, setQty] = useState(1);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('active')),
            { threshold: 0.1 }
        );
        document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    // Lock body scroll when modal open
    useEffect(() => {
        if (selectedProduct) {
            document.body.classList.add('modal-open');
            setQty(1);
        } else {
            document.body.classList.remove('modal-open');
        }
        return () => document.body.classList.remove('modal-open');
    }, [selectedProduct]);

    const filtered = STATIC_PRODUCTS.filter((p) => {
        const catMatch = filter === 'All' || p.category === filter;
        const langMatch = langFilter === 'All' || p.language === langFilter;
        return catMatch && langMatch;
    });

    const handleBuyNow = (product: Product, quantity = 1) => {
        const token = localStorage.getItem('efv_token');
        if (!token) {
            localStorage.setItem('directCheckout', JSON.stringify([{ id: product._id, name: product.title, price: product.price, quantity, thumbnail: product.thumbnail, subtitle: product.subtitle }]));
            router.push('/login');
            return;
        }
        localStorage.setItem('directCheckout', JSON.stringify([{ id: product._id, name: product.title, price: product.price, quantity, thumbnail: product.thumbnail, subtitle: product.subtitle }]));
        setSelectedProduct(null);
        router.push('/checkout');
    };

    const handleAddToCart = (product: Product, quantity = 1) => {
        addToCart({ id: product._id, name: product.title, price: product.price, quantity, thumbnail: product.thumbnail, subtitle: product.subtitle, type: product.type });
        setSelectedProduct(null);
    };

    return (
        <PageLayout page="marketplace">
            <style>{`
        .product-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 30px; }
        @media (max-width: 1100px) { .product-grid { grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 600px) { .product-grid { grid-template-columns: 1fr; } }
        .filter-btn { padding: 8px 20px; border-radius: 50px; border: 1px solid rgba(255,211,105,0.3); background: transparent; color: rgba(255,255,255,0.7); cursor: pointer; transition: all 0.3s; font-size: 0.8rem; }
        .filter-btn.active, .filter-btn:hover { background: var(--gold-energy); color: #000; border-color: var(--gold-energy); font-weight: 700; }
        .product-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.85); backdrop-filter: blur(12px); z-index: 5000; display: flex; align-items: center; justify-content: center; padding: 20px; }
        .product-modal-card { background: #090e1a; border: 1px solid rgba(255,211,105,0.3); border-radius: 20px; padding: 40px; max-width: 500px; width: 100%; position: relative; box-shadow: 0 0 80px rgba(255,211,105,0.1); }
        .qty-control { display: flex; align-items: center; gap: 15px; justify-content: center; margin: 20px 0; }
        .qty-btn { width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--gold-energy); background: transparent; color: var(--gold-energy); font-size: 1.2rem; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
        .qty-btn:hover { background: var(--gold-energy); color: #000; }
      `}</style>

            {/* Header */}
            <header className="section text-center" style={{ paddingTop: '180px', paddingBottom: '40px', position: 'relative', overflow: 'hidden' }}>
                <div className="vortex-container">
                    <div className="vortex-ring" /><div className="vortex-ring" /><div className="vortex-ring" />
                </div>
                <div className="container reveal active">
                    <h1 className="gradient-wipe glow-pulse-text" style={{ fontSize: 'clamp(2.5rem,6vw,4.5rem)', marginBottom: '10px' }}>
                        EFV<sup>TM</sup> Shop
                    </h1>
                    <p className="delay-1" style={{ color: 'rgba(248,249,250,0.9)', fontSize: '1.1rem', marginTop: '20px' }}>
                        Everything you need to improve your energy and lifestyle.
                    </p>
                </div>
            </header>

            {/* Filters */}
            <section className="section" style={{ paddingTop: '20px' }}>
                <div className="container">
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '30px' }}>
                        {(['All', 'Physical', 'Digital'] as const).map((f) => (
                            <button key={f} className={`filter-btn${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
                        ))}
                        <span style={{ width: '20px' }} />
                        {(['All', 'Hindi', 'English'] as const).map((l) => (
                            <button key={l} className={`filter-btn${langFilter === l ? ' active' : ''}`} onClick={() => setLangFilter(l)}>{l}</button>
                        ))}
                    </div>

                    {filtered.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '80px 0', opacity: 0.5 }}>
                            <i className="fas fa-box-open" style={{ fontSize: '3rem', marginBottom: '20px' }} />
                            <p>No products match this filter.</p>
                        </div>
                    ) : (
                        <div className="product-grid" id="product-grid">
                            {filtered.map((p) => (
                                <ProductCard key={p._id} product={p} onBuy={(prod) => setSelectedProduct(prod)} onCart={(prod) => handleAddToCart(prod, 1)} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Product Detail Modal */}
            {selectedProduct && (
                <div className="product-modal-overlay" onClick={() => setSelectedProduct(null)}>
                    <div className="product-modal-card" onClick={(e) => e.stopPropagation()}>
                        <button
                            onClick={() => setSelectedProduct(null)}
                            style={{ position: 'absolute', top: '15px', right: '20px', background: 'none', border: 'none', color: 'var(--gold-energy)', fontSize: '1.8rem', cursor: 'pointer' }}
                        >&times;</button>

                        <img src={selectedProduct.thumbnail} alt={selectedProduct.title}
                            style={{ width: '100%', maxHeight: '200px', objectFit: 'contain', borderRadius: '12px', marginBottom: '20px' }} />
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '5px' }}>{selectedProduct.title}</h2>
                        <p style={{ color: 'rgba(255,211,105,0.7)', fontSize: '0.8rem', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            {selectedProduct.subtitle} — {selectedProduct.language}
                        </p>
                        <p style={{ opacity: 0.8, fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '15px' }}>{selectedProduct.description}</p>

                        <div className="qty-control">
                            <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                            <span style={{ fontSize: '1.2rem', fontWeight: 700, minWidth: '40px', textAlign: 'center' }}>{qty}</span>
                            <button className="qty-btn" onClick={() => setQty(qty + 1)}>+</button>
                        </div>

                        <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--gold-energy)', textAlign: 'center', marginBottom: '20px' }}>
                            ₹{selectedProduct.price * qty}
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn btn-gold magnetic" style={{ flex: 1 }} onClick={() => handleBuyNow(selectedProduct, qty)}>
                                Buy Now
                            </button>
                            <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => handleAddToCart(selectedProduct, qty)}>
                                <i className="fas fa-shopping-cart" style={{ marginRight: '8px' }} />
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </PageLayout>
    );
}
