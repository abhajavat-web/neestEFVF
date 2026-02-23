'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import PageLayout from '@/components/Common/PageLayout';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

interface TimelineEvent {
    status: string;
    note: string;
    timestamp: string;
}

function TrackingContent() {
    const searchParams = useSearchParams();
    const [orderId, setOrderId] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [timeline, setTimeline] = useState<TimelineEvent[]>([]);

    useEffect(() => {
        const idParam = searchParams.get('id');
        if (idParam) {
            setOrderId(idParam);
            trackOrder(idParam);
        }
    }, [searchParams]);

    const trackOrder = async (id: string) => {
        setLoading(true);
        setError('');
        setTimeline([]);
        try {
            const res = await fetch(`${API_BASE}/api/orders/track/${id}`);
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Order not found');
            setTimeline([...data.timeline].reverse());
        } catch (e: any) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (orderId.trim()) trackOrder(orderId.trim());
    };

    return (
        <PageLayout page="tracking">
            <style>{`
        .tracking-wrapper { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 100px 20px 60px; }
        .tracking-box { background: rgba(16,20,24,0.85); border: 1px solid rgba(255,211,105,0.2); border-radius: 20px; padding: 50px 40px; text-align: center; backdrop-filter: blur(20px); max-width: 750px; width: 100%; box-shadow: 0 30px 80px rgba(0,0,0,0.5); }
        .tracking-input { width: 60%; padding: 14px 20px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,211,105,0.3); border-radius: 8px; color: #fff; font-size: 1rem; outline: none; margin-right: 10px; transition: 0.3s; }
        .tracking-input:focus { border-color: #FFD369; }
        .timeline { margin-top: 50px; position: relative; text-align: left; padding-left: 20px; }
        .timeline::before { content: ''; position: absolute; left: 29px; top: 0; bottom: 0; width: 2px; background: rgba(255,211,105,0.25); }
        .timeline-item { position: relative; margin-bottom: 35px; padding-left: 60px; animation: fadeSlideIn 0.4s ease both; }
        .timeline-item:nth-child(1) { animation-delay: 0.05s; }
        .timeline-item:nth-child(2) { animation-delay: 0.1s; }
        .timeline-item:nth-child(3) { animation-delay: 0.15s; }
        .timeline-item:nth-child(4) { animation-delay: 0.2s; }
        @keyframes fadeSlideIn { from { opacity: 0; transform: translateX(-15px); } to { opacity: 1; transform: translateX(0); } }
        .timeline-dot { position: absolute; left: 20px; top: 4px; width: 20px; height: 20px; background: #0f172a; border: 2px solid #FFD369; border-radius: 50%; z-index: 2; transition: 0.3s; }
        .timeline-item.active .timeline-dot { background: #FFD369; box-shadow: 0 0 15px rgba(255,211,105,0.7); }
        .timeline-date { font-size: 0.78rem; color: #aaa; margin-bottom: 4px; }
        .timeline-status { font-size: 1.15rem; font-weight: 700; color: #fff; }
        .timeline-item.active .timeline-status { color: #FFD369; }
        .timeline-note { font-size: 0.88rem; color: #ccc; margin-top: 4px; }
        @media (max-width: 600px) { .tracking-input { width: 100%; margin-right: 0; margin-bottom: 10px; } }
      `}</style>

            <div className="tracking-wrapper">
                <div className="tracking-box reveal active">
                    <h1 style={{ fontFamily: 'Cinzel, serif', color: '#FFD369', marginBottom: '15px', fontSize: '1.8rem' }}>
                        Track Your Package
                    </h1>
                    <p style={{ marginBottom: '30px', opacity: 0.75 }}>
                        Enter your Order ID to see real-time status updates.
                    </p>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px' }}>
                        <input
                            type="text"
                            className="tracking-input"
                            placeholder="e.g. EFV-1234567890"
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                            required
                        />
                        <button type="submit" className="btn btn-gold" disabled={loading}>
                            {loading ? <i className="fas fa-circle-notch fa-spin"></i> : 'Track'}
                        </button>
                    </form>

                    {error && (
                        <div style={{ marginTop: '25px', color: '#ff6b6b', fontWeight: 600 }}>
                            <i className="fas fa-exclamation-triangle" style={{ marginRight: '8px' }}></i>
                            {error}
                        </div>
                    )}

                    {timeline.length > 0 && (
                        <div className="timeline">
                            {timeline.map((event, idx) => (
                                <div key={idx} className={`timeline-item ${idx === 0 ? 'active' : ''}`}>
                                    <div className="timeline-dot" />
                                    <div className="timeline-date">{new Date(event.timestamp).toLocaleString()}</div>
                                    <div className="timeline-status">{event.status}</div>
                                    <div className="timeline-note">{event.note}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </PageLayout>
    );
}

export default function TrackingPage() {
    return (
        <Suspense fallback={<div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>}>
            <TrackingContent />
        </Suspense>
    );
}
