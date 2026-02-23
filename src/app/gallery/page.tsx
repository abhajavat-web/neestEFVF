'use client';

import { useState, useEffect, useCallback } from 'react';
import PageLayout from '@/components/Common/PageLayout';

const GALLERY_ITEMS = [
    { src: '/img/feedback-new-2.jpg', alt: 'Golden foil detail', title: 'THE ORIGIN CODE', sub: 'Product Detail' },
    { src: '/img/gallery-new-2.jpg', alt: 'Holding EFV Canon', title: 'ENERGY ALIGNMENT', sub: 'Interaction' },
    { src: '/img/feedback/feedback-2.jpg', alt: 'EFV Canon in Environment', title: 'VIBRATION HARMONY', sub: 'Lifestyle' },
    { src: '/img/38 (1).svg', alt: 'Abstract calm aura', title: 'CALMING AURA', sub: 'Atmosphere' },
    { src: '/img/feedback/feedback-1.jpg', alt: 'Deep Study', title: 'DEEP STUDY', sub: 'Connection' },
    { src: '/img/feedback-new-1.jpg', alt: 'Book texture detail', title: 'PREMIUM FINISH', sub: 'Craftsmanship' },
    { src: '/img/39 (1).svg', alt: 'Cosmic resonance', title: 'COSMIC HARMONY', sub: 'Balance' },
    { src: '/img/collection-stack.jpg', alt: 'Collection stack', title: 'THE COLLECTION', sub: 'Composition' },
    { src: '/img/feedback/feedback-4.jpg', alt: 'Book in calm setting', title: 'ZEN SPACE', sub: 'Lifestyle' },
    { src: '/img/40 (1).svg', alt: 'Deep resonance', title: 'DEEP RESONANCE', sub: 'Energy' },
    { src: '/img/feedback-new-3.jpg', alt: 'Interior layout detail', title: 'INNER WISDOM', sub: 'Detail' },
    { src: '/img/feedback/feedback-5.jpg', alt: 'Artistic book layout', title: 'SYMMETRY', sub: 'Artistic' },
    { src: '/img/41 (1).svg', alt: 'Alignment field', title: 'WORLD HARMONY', sub: 'Alignment' },
    { src: '/img/42 (2).svg', alt: 'Universal Code', title: 'UNIVERSAL CODE', sub: 'Eternity' },
];

export default function GalleryPage() {
    const [lightbox, setLightbox] = useState<string | null>(null);

    const closeLightbox = useCallback(() => setLightbox(null), []);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') closeLightbox(); };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [closeLightbox]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('active')),
            { threshold: 0.1 }
        );
        document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <PageLayout page="gallery">
            <style>{`
        .gallery-container { columns: 3 280px; column-gap: 20px; width: 100%; padding: 15px 0; }
        .gallery-item { position: relative; break-inside: avoid; margin-bottom: 18px; border-radius: 16px; overflow: hidden; background: #050505; border: 1px solid rgba(255,211,105,0.1); cursor: pointer; transition: all 0.6s cubic-bezier(0.16,1,0.3,1); transform: translateZ(0); }
        .gallery-item img { width: 100%; display: block; height: auto; max-height: 350px; object-fit: cover; transition: transform 1.2s cubic-bezier(0.16,1,0.3,1); filter: brightness(0.9) contrast(1.1); }
        .gallery-item:hover { transform: translateY(-8px) scale(1.01); border-color: #FFD369; box-shadow: 0 20px 40px rgba(0,0,0,0.8), 0 0 30px rgba(255,211,105,0.3); z-index: 10; }
        .gallery-item:hover img { transform: scale(1.1); filter: brightness(1); }
        .gallery-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%); display: flex; flex-direction: column; justify-content: flex-end; padding: 30px; opacity: 0; transition: opacity 0.5s ease, transform 0.5s ease; transform: translateY(10px); }
        .gallery-item:hover .gallery-overlay { opacity: 1; transform: translateY(0); }
        .gallery-overlay h4 { font-family: 'Montserrat', sans-serif; color: #FFD369; font-size: 1rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 8px; }
        .gallery-overlay span { font-size: 0.75rem; color: rgba(255,211,105,0.6); letter-spacing: 1px; text-transform: uppercase; }
        .efv-lightbox { position: fixed; inset: 0; background: rgba(0,0,0,0.95); backdrop-filter: blur(15px); z-index: 10000; display: flex; align-items: center; justify-content: center; }
        .efv-lightbox img { max-width: 90%; max-height: 85vh; border-radius: 12px; border: 1px solid rgba(255,211,105,0.3); box-shadow: 0 0 100px rgba(255,211,105,0.1); }
        .efv-lightbox-close { position: absolute; top: 40px; right: 40px; color: #FFD369; font-size: 2.5rem; cursor: pointer; opacity: 0.8; transition: opacity 0.3s; }
        .efv-lightbox-close:hover { opacity: 1; }
        @media (max-width: 1200px) { .gallery-container { columns: 2 400px; } }
        @media (max-width: 768px) { .gallery-container { columns: 1; } }
      `}</style>

            {/* Header */}
            <header className="section text-center" style={{ paddingTop: '200px', paddingBottom: '40px', position: 'relative', overflow: 'hidden' }}>
                <div className="hex-grid-anim" />
                <div className="container reveal active">
                    <h1 className="gradient-wipe letter-expand" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
                        EFV<sup>TM</sup> World
                    </h1>
                    <p className="delay-1" style={{ color: 'rgba(248,249,250,0.8)', fontSize: '1.1rem', marginTop: '20px' }}>
                        See how Energy, Frequency, and Vibration make our world beautiful.
                    </p>
                </div>
            </header>

            {/* Gallery Grid */}
            <section className="section">
                <div className="container">
                    <div className="gallery-container">
                        {GALLERY_ITEMS.map(({ src, alt, title, sub }) => (
                            <div
                                key={src}
                                className="gallery-item reveal"
                                onClick={() => setLightbox(src)}
                            >
                                <img src={src} alt={alt} loading="lazy" />
                                <div className="gallery-overlay">
                                    <h4>{title}</h4>
                                    <span>{sub}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {lightbox && (
                <div className="efv-lightbox" onClick={closeLightbox}>
                    <span className="efv-lightbox-close" onClick={closeLightbox}>&times;</span>
                    <img src={lightbox} alt="Gallery item" onClick={(e) => e.stopPropagation()} />
                </div>
            )}
        </PageLayout>
    );
}
