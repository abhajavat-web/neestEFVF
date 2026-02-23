'use client';

import { useState, useEffect } from 'react';
import PageLayout from '@/components/Common/PageLayout';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<{ type: 'success' | 'error' | null; msg: string }>({ type: null, msg: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('active')),
            { threshold: 0.1 }
        );
        document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: null, msg: '' });

        try {
            const res = await fetch(`${API_BASE}/api/contacts`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form, purpose: 'EFV Website Contact Form' }),
            });

            if (res.ok) {
                setStatus({ type: 'success', msg: 'Success! Your resonance has been received by the ecosystem.' });
                setForm({ name: '', email: '', message: '' });
            } else {
                throw new Error('Transmission failed');
            }
        } catch {
            setStatus({ type: 'error', msg: 'Transmission Interrupted. Please check your connection.' });
        } finally {
            setLoading(false);
            setTimeout(() => setStatus({ type: null, msg: '' }), 5000);
        }
    };

    return (
        <PageLayout page="contact">
            <style>{`
        .contact-form-container { max-width: 600px; margin: 0 auto; }
        .form-group { margin-bottom: 25px; }
        .form-group label { display: block; margin-bottom: 10px; color: var(--gold-energy); font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; }
        .form-group input, .form-group textarea {
          width: 100%; padding: 15px;
          background: rgba(255, 211, 105, 0.05);
          border: 1px solid rgba(255, 211, 105, 0.2);
          border-radius: 10px; color: white;
          font-family: inherit; transition: var(--transition);
        }
        .form-group input:focus, .form-group textarea:focus {
          outline: none; border-color: var(--gold-energy);
          background: rgba(255, 211, 105, 0.1);
          box-shadow: 0 0 15px rgba(255, 211, 105, 0.2);
        }
      `}</style>

            {/* Header */}
            <header className="section text-center" style={{ paddingTop: '200px', paddingBottom: '30px', position: 'relative', overflow: 'hidden' }}>
                <div className="signal-container">
                    <div className="signal-wave" />
                    <div className="signal-wave" />
                    <div className="signal-wave" />
                </div>
                <div className="container reveal active">
                    <h1 className="gradient-wipe glow-pulse-text" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', textAlign: 'center' }}>
                        GET IN TOUCH
                    </h1>
                    <p className="delay-1" style={{ color: 'rgba(248, 249, 250, 0.9)', fontSize: '1.1rem', marginTop: '25px', textAlign: 'center' }}>
                        We&apos;re here to help. Send us a message anytime.
                    </p>
                </div>
            </header>

            {/* Contact Form */}
            <section className="section" style={{ paddingTop: 0 }}>
                <div className="container">
                    <div className="contact-form-container reveal magnetic">
                        <div className="glass-panel">
                            <form onSubmit={handleSubmit}>
                                <div className="form-group" style={{ marginBottom: '25px' }}>
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Enter your name"
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    />
                                </div>
                                <div className="form-group" style={{ marginBottom: '25px' }}>
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="example@email.com"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    />
                                </div>
                                <div className="form-group" style={{ marginBottom: '35px' }}>
                                    <label>Your Message</label>
                                    <textarea
                                        rows={5}
                                        required
                                        placeholder="How can we help you?"
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    />
                                </div>
                                <button type="submit" className="btn btn-gold magnetic" style={{ width: '100%' }} disabled={loading}>
                                    {loading ? 'Transmitting...' : 'Send Message'}
                                </button>

                                {status.type && (
                                    <div
                                        style={{
                                            marginTop: '20px',
                                            padding: '15px',
                                            borderRadius: '10px',
                                            textAlign: 'center',
                                            background: status.type === 'success' ? 'rgba(46, 213, 115, 0.1)' : 'rgba(255, 71, 87, 0.1)',
                                            color: status.type === 'success' ? '#2ed573' : '#ff4757',
                                            border: `1px solid ${status.type === 'success' ? '#2ed573' : '#ff4757'}`,
                                        }}
                                    >
                                        {status.msg}
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
