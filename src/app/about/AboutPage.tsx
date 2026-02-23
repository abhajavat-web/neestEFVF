'use client';

import { useEffect } from 'react';
import PageLayout from '@/components/Common/PageLayout';

export default function AboutPage() {
    // Scroll reveal
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('active')),
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );
        document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <PageLayout page="about">
            <style>{`
        .timeline {
          position: relative;
          max-width: 800px;
          margin: 50px auto;
          padding: 40px 0;
        }
        .timeline::after {
          content: '';
          position: absolute;
          width: 2px;
          background: var(--gold-energy);
          top: 0; bottom: 0; left: 50%;
          margin-left: -1px;
          box-shadow: 0 0 10px var(--gold-energy);
        }
        .timeline-item {
          padding: 10px 40px;
          position: relative;
          width: 50%;
          transition: var(--transition);
        }
        .timeline-item.left { left: 0; text-align: center; }
        .timeline-item.right { left: 50%; text-align: center; }
        .timeline-item .glass-panel {
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          text-align: center; padding: 28px 24px; min-height: 130px;
        }
        .timeline-item .glass-panel h4 {
          font-size: 1rem; font-weight: 800;
          text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 10px;
        }
        .timeline-item .glass-panel p { font-size: 0.9rem; opacity: 0.8; margin-top: 0; line-height: 1.6; }
        .timeline-item::after {
          content: '';
          position: absolute;
          width: 20px; height: 20px;
          right: -10px;
          background: var(--gold-energy);
          border-radius: 50%;
          top: 50%; transform: translateY(-50%);
          z-index: 1;
          box-shadow: 0 0 15px var(--gold-energy);
        }
        .timeline-item.right::after { left: -10px; right: auto; }
        @media (max-width: 768px) {
          .timeline::after { left: 31px; }
          .timeline-item { width: 100%; padding-left: 70px; padding-right: 20px; }
          .timeline-item.left, .timeline-item.right { left: 0; text-align: center !important; }
          .timeline-item.left::after, .timeline-item.right::after { left: 21px; right: auto; top: 50%; transform: translateY(-50%); }
        }
      `}</style>

            {/* About Header */}
            <header className="section text-center" style={{ paddingTop: '120px', paddingBottom: '40px', position: 'relative', overflow: 'hidden' }}>
                <div className="lotus-container">
                    <div className="lotus-petal" />
                    <div className="lotus-petal" />
                    <div className="lotus-petal" />
                </div>
                <div className="container reveal active">
                    <h1 className="gradient-wipe letter-expand" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
                        About <span className="gold-text">EFV<sup>TM</sup></span>
                    </h1>
                    <p style={{ color: 'rgba(248, 249, 250, 0.8)', fontSize: '1.1rem', marginTop: '20px' }}>
                        Energy. Frequency. Vibration — the three forces that govern human potential.
                    </p>
                </div>
            </header>

            {/* About UWO & EFV */}
            <section className="section">
                <div className="container">
                    {/* Row 1: About UWO */}
                    <div className="grid-2 branding-section" style={{ alignItems: 'center', marginBottom: '80px' }}>
                        <div className="reveal branding-text" style={{ textAlign: 'left' }}>
                            <h2 className="gold-text slide-blur-in" style={{ textAlign: 'center' }}>
                                About UWO<sup>TM</sup>
                            </h2>
                            <div className="wave-underline" style={{ margin: '0 auto 20px auto' }} />
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'start', gap: '15px' }}>
                                    <i className="fas fa-globe gold-text" style={{ marginTop: '5px' }} />
                                    <span>
                                        <strong>Universal Wellness Organization :</strong> A next-generation human-transformation company
                                        building wellness, technology, and lifestyle solutions.
                                    </span>
                                </li>
                                <li style={{ marginBottom: '12px', display: 'flex', alignItems: 'start', gap: '15px' }}>
                                    <i className="fas fa-bullseye gold-text" style={{ marginTop: '5px' }} />
                                    <span>
                                        <strong>Our Mission:</strong> Providing tools and ecosystems to measure and elevate consciousness
                                        through Alignment Intelligence.
                                    </span>
                                </li>
                            </ul>
                        </div>
                        <div className="reveal branding-logo" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <img
                                src="/img/image.png"
                                alt="UWO Logo"
                                className="revolving-logo"
                                style={{ width: '350px', filter: 'drop-shadow(0 0 50px rgba(0, 212, 255, 0.4))', transform: 'scale(1.2)' }}
                                loading="lazy"
                            />
                        </div>
                    </div>

                    {/* Row 2: About EFV */}
                    <div className="grid-2 branding-section" style={{ alignItems: 'center' }}>
                        <div className="reveal branding-logo" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <img
                                src="/img/AISA.svg"
                                alt="EFV™ Logo"
                                className="revolving-logo"
                                style={{ width: '350px', filter: 'drop-shadow(0 0 50px rgba(255, 184, 0, 0.4))', transform: 'scale(1.2)' }}
                            />
                        </div>
                        <div className="reveal branding-text" style={{ textAlign: 'left', paddingLeft: '50px' }}>
                            <h2 className="gold-text slide-blur-in" style={{ textAlign: 'center' }}>
                                About EFV<sup>TM</sup>
                            </h2>
                            <div className="wave-underline" style={{ margin: '0 auto 20px auto' }} />
                            <p style={{ marginBottom: '15px' }}>
                                EFV<sup>TM</sup> (Energy Frequency Vibration) is the core philosophical and technological framework
                                designed by Mr. Gurumukh P. Ahuja. It decodes the fundamental forces that govern human potential:
                            </p>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {[
                                    { icon: 'fa-bolt', label: 'Energy', desc: 'Control your energy for better daily performance and health.' },
                                    { icon: 'fa-wave-square', label: 'Frequency', desc: "Connect your feelings with your life's goals." },
                                    { icon: 'fa-gem', label: 'Vibration', desc: 'Live in a state of flow and clear thinking.' },
                                ].map(({ icon, label, desc }) => (
                                    <li key={label} style={{ marginBottom: '12px', display: 'flex', alignItems: 'start', gap: '15px' }}>
                                        <i className={`fas ${icon} gold-text`} style={{ marginTop: '5px' }} />
                                        <span>
                                            <strong>{label}:</strong> {desc}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Founder Section */}
            <section className="section" style={{ background: 'rgba(11, 19, 43, 0.2)' }}>
                <div className="container text-center">
                    <h2 className="gold-text slide-blur-in" style={{ textAlign: 'center' }}>
                        About the Founder
                    </h2>
                    <div className="wave-underline" style={{ margin: '0 auto 20px auto' }} />
                    <div className="reveal" style={{ margin: '40px auto', maxWidth: '800px' }}>
                        <h3 style={{ marginBottom: '20px' }}>Mr. Gurumukh P. Ahuja</h3>
                        <p>
                            Founder and Author of EFV<sup>TM</sup>.<br />
                            Creator of the 9-Volume EFV<sup>TM</sup> Series and wellness system.
                        </p>
                    </div>

                    {/* Timeline */}
                    <div className="timeline">
                        {[
                            { side: 'left', title: 'The Vision', desc: 'The start of our books and the main system.', delay: '' },
                            { side: 'right', title: 'The Mission', desc: 'To measure and elevate human alignment through the Integration of Technology and Frequency.', delay: 'delay-1' },
                            { side: 'left', title: 'UWO™ Foundation', desc: 'Establishing the Universal Wellness Organization.', delay: 'delay-2' },
                            { side: 'right', title: 'Global Launch', desc: 'Bringing Alignment Intelligence to the world.', delay: 'delay-3' },
                        ].map(({ side, title, desc, delay }) => (
                            <div key={title} className={`timeline-item ${side} reveal magnetic ${delay}`}>
                                <div className="glass-panel shine-box">
                                    <h4 className="gold-text">{title}</h4>
                                    <p style={{ opacity: 0.8, marginTop: '10px' }}>{desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
