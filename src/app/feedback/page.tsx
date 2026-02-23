'use client';

import { useEffect } from 'react';
import PageLayout from '@/components/Common/PageLayout';

const TESTIMONIALS = [
    { text: 'Mind-blowing book! It helped me a lot by building a new perspective on my personality.', author: 'Rohit S.' },
    { text: 'This book gave me the whole different perspective of seeing the world. Great for those seeking peace.', author: 'Ananya M.' },
    { text: 'Truly life changing. Content quality is top-notch and it helped me improve my daily habits.', author: 'Nikhil B.' },
];

const BLOGS = [
    {
        img: '/img/feedback/feedback-2.jpg', alt: 'Reality Responds to Resonance', category: 'Mindset',
        title: 'Reality Responds to Resonance',
        excerpt: 'Life does not respond to effort alone. It responds to resonance. Change your inner state, and your outer structure reorganizes. EFV™ is not about controlling life — it is about aligning with its deeper laws.',
    },
    {
        img: '/img/feedback/feedback-6.jpg', alt: 'You Are Both Observer and Creator', category: 'Future',
        title: 'You Are Both Observer and Creator',
        excerpt: 'You are not just living life — you are interpreting it. When you observe your patterns, you gain distance. When you gain distance, you gain choice. EFV™ bridges the space between awareness and creation.',
    },
    {
        img: '/img/feedback/feedback-4.jpg', alt: 'The Power of Internal Coherence', category: 'Energy',
        title: 'The Power of Internal Coherence',
        excerpt: 'When intention aligns with feeling, power multiplies. Internal coherence creates clarity. Clarity creates direction. Direction creates momentum. The work is not external — the work is energetic alignment.',
    },
];

const Stars = () => (
    <div className="stars">
        {[1, 2, 3, 4, 5].map((i) => <i key={i} className="fas fa-star" style={{ color: 'var(--gold-energy)' }} />)}
    </div>
);

export default function FeedbackPage() {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('active')),
            { threshold: 0.1 }
        );
        document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <PageLayout page="preview">
            {/* Hero + Testimonials */}
            <section className="section" style={{ paddingTop: '150px', paddingBottom: '40px', position: 'relative', overflow: 'hidden' }}>
                <div className="container">
                    <div className="reveal" style={{ marginBottom: '50px', textAlign: 'center' }}>
                        <h1 className="gradient-wipe glow-pulse-text" style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', marginBottom: '5px', textAlign: 'center', lineHeight: 1.2 }}>
                            A First Look
                        </h1>
                        <p style={{ color: 'rgba(248,249,250,0.7)', fontSize: '1rem', marginBottom: '40px' }}>
                            Live in the Frequency of Evolution. Experience human transformation.
                        </p>
                        <h2 className="slide-blur-in" style={{ fontSize: '1.5rem', textAlign: 'center' }}>
                            What People <span className="gold-text">Are Saying</span>
                        </h2>
                    </div>

                    {/* Marquee testimonials */}
                    <div className="horizontal-marquee-wrapper reveal">
                        <div className="horizontal-testimonial-track">
                            {[...TESTIMONIALS, ...TESTIMONIALS].map(({ text, author }, i) => (
                                <div key={i} className="glass-panel testimonial-card" style={{ padding: '25px' }}>
                                    <Stars />
                                    <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#fff', fontStyle: 'italic' }}>
                                        &quot;{text}&quot;
                                    </p>
                                    <h4 style={{ marginTop: '15px', color: 'gold', fontSize: '0.9rem' }}>{author}</h4>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Blog / Insights */}
            <section id="blogs" className="section" style={{ paddingTop: 0 }}>
                <div className="container">
                    <div className="text-center reveal" style={{ marginBottom: '60px' }}>
                        <h2 className="slide-blur-in">
                            Latest <span className="gold-text">Insights</span>
                        </h2>
                        <p>Explore the depths of evolution, frequency, and vibration.</p>
                    </div>

                    <div className="grid-3 blog-grid">
                        {BLOGS.map(({ img, alt, category, title, excerpt }) => (
                            <div key={title} className="glass-panel blog-card bold-card reveal">
                                <div className="blog-image-wrapper">
                                    <img src={img} alt={alt} className="blog-image" />
                                    <span className="blog-category">{category}</span>
                                </div>
                                <div className="blog-content">
                                    <h3 className="blog-title">{title}</h3>
                                    <p className="blog-excerpt">{excerpt}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
