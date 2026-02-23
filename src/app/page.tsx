'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import PageLayout from '@/components/Common/PageLayout';

const BOOKS = [
  {
    id: 1, src: '/img/vol1-cover.png', alt: 'Volume 1', title: 'ORIGIN CODE',
    desc: 'A journey into the starting point of everything - where consciousness, energy, and existence begin. This volume lays the foundation for understanding how reality is formed.',
    border: 'var(--gold-energy)', href: '/marketplace', btnText: 'Purchase Now', available: true,
  },
  {
    id: 2, src: '/img/vol 2.png', alt: 'Volume 2', title: 'MINDOS',
    desc: 'An exploration of how thoughts and emotions shape our inner world. It breaks down the architecture of the human mind in a clear, practical way.',
    border: '#9b1b1b', href: null, btnText: 'Coming Soon', available: false,
  },
  {
    id: 3, src: '/img/vol 3.png', alt: 'Volume 3', title: 'UNIVERSAL ACTIVATION',
    desc: 'A guide to awakening the untapped potential within you. It helps you recognize and activate the deeper frequencies that drive growth and clarity.',
    border: '#00e5ff', href: null, btnText: 'Coming Soon', available: false,
  },
  {
    id: 4, src: '/img/vol 4.png', alt: 'Volume 4', title: 'RESONANCE BRIDGE',
    desc: 'Bridges the gap between human awareness and universal intelligence. This volume shows how alignment creates flow, intuition, and meaningful synchronicity.',
    border: '#3867d6', href: null, btnText: 'Coming Soon', available: false,
  },
  {
    id: 5, src: '/img/vol 5.png', alt: 'Volume 5', title: 'HUMAN OS',
    desc: 'A fresh look at the human operating system how we think, decide, evolve, and build the future. It connects human consciousness with the next era of AI.',
    border: '#05c46b', href: null, btnText: 'Coming Soon', available: false,
  },
  {
    id: 6, src: '/img/vol 6.png', alt: 'Volume 6', title: 'EMOTIONOS',
    desc: 'Explains emotional intelligence as a powerful stabilizing force. It shows how emotional calibration creates harmony between humans and intelligent systems.',
    border: '#eb4d4b', href: null, btnText: 'Coming Soon', available: false,
  },
  {
    id: 7, src: '/img/vol 7.jpeg', alt: 'Volume 7', title: 'MEMORIOS',
    desc: 'Explores memory as the thread that holds identity together. It examines how continuity across time shapes who we are and who we become.',
    border: '#1dd1a1', href: null, btnText: 'Coming Soon', available: false,
  },
  {
    id: 8, src: '/img/vol 8.png', alt: 'Volume 8', title: 'AGENTOS',
    desc: 'Unpacks the rise of autonomous intelligence and intelligent agents. A practical blueprint for understanding the agent-driven world ahead.',
    border: '#feca57', href: null, btnText: 'Coming Soon', available: false,
  },
  {
    id: 9, src: '/img/vol 9.png', alt: 'Volume 9', title: 'GOVERNANCEOS',
    desc: 'Focuses on ethics, alignment, and responsibility in an AI-powered civilization. It defines the principles that ensure technology evolves with wisdom.',
    border: '#ff4dff', href: null, btnText: 'Coming Soon', available: false,
  },
];

const FEATURES = [
  { icon: 'fa-bolt', title: 'Energy', desc: 'Control and improve your daily energy levels.' },
  { icon: 'fa-wave-square', title: 'Frequency', desc: 'Connect your feelings with your life goals.' },
  { icon: 'fa-gem', title: 'Vibration', desc: 'Live in a natural state of flow and ease.' },
  { icon: 'fa-leaf', title: 'Lifestyle', desc: 'Simple daily habits for better performance.' },
];

const WHY_WORKS = [
  { icon: 'fa-eye', title: 'Energy Governs Clarity' },
  { icon: 'fa-heart', title: 'Frequency Shapes Emotions' },
  { icon: 'fa-compass', title: 'Vibration Influences Decisions' },
];

export default function HomePage() {
  // Carousel logic
  useEffect(() => {
    let currentIndex = 0;
    const track = document.getElementById('books-track') as HTMLElement | null;
    const prevBtn = document.querySelector('.carousel-nav.prev') as HTMLElement | null;
    const nextBtn = document.querySelector('.carousel-nav.next') as HTMLElement | null;

    const getVisibleCount = () => (window.innerWidth < 768 ? 1 : window.innerWidth < 1100 ? 2 : 3);
    const totalItems = BOOKS.length;

    const update = () => {
      if (!track) return;
      const visible = getVisibleCount();
      const maxIndex = totalItems - visible;
      if (currentIndex < 0) currentIndex = 0;
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      const cardWidth = (track.parentElement?.clientWidth || 900) / visible;
      track.style.transform = `translateX(-${currentIndex * (cardWidth + 30)}px)`;
      if (prevBtn) prevBtn.classList.toggle('disabled', currentIndex === 0);
      if (nextBtn) nextBtn.classList.toggle('disabled', currentIndex >= maxIndex);
    };

    prevBtn?.addEventListener('click', () => { currentIndex--; update(); });
    nextBtn?.addEventListener('click', () => { currentIndex++; update(); });
    window.addEventListener('resize', update);
    update();

    return () => window.removeEventListener('resize', update);
  }, []);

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
    <PageLayout page="home">
      {/* Hero */}
      <header className="hero">
        <div className="sacred-circle" style={{ opacity: 0.2 }}>
          <div className="ring ring-outer" />
          <div className="ring ring-mid" />
          <div className="ring ring-inner" />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div className="hero-content">
            <h1 className="glow-pulse-text">
              Measure Your Alignment <br />
              <span className="gold-glow-text">Live in Flow</span>
            </h1>
            <p className="reveal active delay-1">
              EFV<sup>TM</sup> by UWO<sup>TM</sup> - the world&apos;s first Alignment Intelligence system
              <br />
              designed to elevate your Energy, Frequency &amp; Vibration.
            </p>
            <div className="hero-btns reveal active delay-2 float-ethereal">
              <Link href="/marketplace" className="btn btn-gold magnetic">
                Browse EFV<sup>TM</sup> Books
              </Link>
              <span
                className="btn btn-outline"
                style={{
                  cursor: 'default',
                  opacity: 0.85,
                  flexDirection: 'column',
                  lineHeight: 1.2,
                  padding: '12px 30px',
                }}
              >
                <span style={{ fontSize: '0.9rem', letterSpacing: '1px', fontWeight: 800 }}>
                  GET EFV<sup>TM</sup> APP
                </span>
                <span style={{ fontSize: '0.65rem', opacity: 0.7, fontWeight: 500, letterSpacing: '1px' }}>
                  (COMING SOON)
                </span>
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* What is EFV™ */}
      <section className="section" id="about">
        <div className="container">
          <div className="text-center mb-50">
            <h2 className="slide-blur-in">
              What is <span className="gold-text">EFV<sup>TM</sup></span>
            </h2>
            <p className="reveal" style={{ marginTop: '20px' }}>
              EFV<sup>TM</sup> helps you understand how your body and mind work together.
              <br />A system created by Mr. Gurumukh P. Ahuja that includes:
            </p>
            <div className="wave-underline" style={{ margin: '20px auto', width: '60px' }} />
          </div>

          <div className="grid-4" style={{ marginTop: '50px' }}>
            {FEATURES.map(({ icon, title, desc }, i) => (
              <div key={title} className={`glass-panel reveal magnetic text-center delay-${i}`}>
                <i className={`fas ${icon} gold-text`} style={{ fontSize: '2.5rem', marginBottom: '20px' }} />
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EFV™ Books Carousel */}
      <section className="section" id="books" style={{ background: 'rgba(11, 19, 43, 0.2)' }}>
        <div className="container text-center">
          <h2 className="slide-blur-in underline-draw">
            EFV<sup>TM</sup> Books <span className="gold-text">(Volume 1-9 Series)</span>
          </h2>
          <p className="reveal" style={{ margin: '20px 0' }}>
            Volume 1 &amp; 2 releasing this month.
            <br />
            9-volume transformational system covering:
          </p>

          <div
            id="books-topics"
            className="reveal"
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '15px', marginBottom: '40px' }}
          >
            {['Alignment', 'Flow', 'Conscious Living', 'Energy Science', 'Emotional Frameworks', 'Meditation & Frequency Practices'].map((t) => (
              <span key={t} className="glass-panel" style={{ padding: '10px 20px', borderRadius: '50px', fontSize: '0.8rem' }}>
                {t}
              </span>
            ))}
          </div>

          <div className="carousel-container reveal">
            <button className="carousel-nav prev disabled" aria-label="Previous">
              <i className="fas fa-chevron-left" />
            </button>
            <div className="carousel-overflow">
              <div className="carousel-track" id="books-track">
                {BOOKS.map(({ id, src, alt, title, desc, border, href, btnText, available }) => (
                  <div key={id} className="glass-panel shine-box magnetic" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className="book-cover" style={{ height: '320px', marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img
                        src={src}
                        alt={alt}
                        loading="lazy"
                        style={{ height: '100%', width: 'auto', objectFit: 'contain', borderRadius: '12px', border: `1px solid ${border}`, boxShadow: '0 10px 40px rgba(0,0,0,0.6)' }}
                      />
                    </div>
                    <h3>{title}</h3>
                    <p style={{ margin: '15px 0', opacity: 0.8, fontSize: '0.9rem' }}>{desc}</p>
                    {available ? (
                      <Link href={href!} className="btn btn-outline" style={{ padding: '10px 15px', width: '100%', fontSize: '0.8rem', marginTop: 'auto', textAlign: 'center' }}>
                        {btnText}
                      </Link>
                    ) : (
                      <span className="btn btn-disabled" style={{ padding: '10px 15px', width: '100%', fontSize: '0.8rem', marginTop: 'auto', textAlign: 'center' }}>
                        {btnText}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <button className="carousel-nav next" aria-label="Next">
              <i className="fas fa-chevron-right" />
            </button>
          </div>
        </div>
      </section>

      {/* Why EFV™ Works */}
      <section className="section" style={{ background: 'rgba(11, 19, 43, 0.2)', paddingBottom: 0 }}>
        <div className="container">
          <div className="text-center mb-50">
            <h2 className="slide-blur-in">
              Why EFV<sup>TM</sup> Works <span className="gold-text">(Science + Philosophy)</span>
            </h2>
            <div className="wave-underline" style={{ margin: '20px auto', width: '60px' }} />
          </div>

          <div className="flip-grid-container" style={{ marginTop: '60px' }}>
            {WHY_WORKS.map(({ icon, title }) => (
              <div key={title} className="static-feature-card text-center">
                <div className="glow-circle">
                  <i className={`fas ${icon} gold-text`} />
                </div>
                <h3>{title}</h3>
              </div>
            ))}
          </div>
          <p
            className="reveal text-center"
            style={{ marginTop: '10px', fontStyle: 'italic', opacity: 0.8, textAlign: 'center', paddingBottom: '60px' }}
          >
            EFV<sup>TM</sup> helps you align all three daily.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section text-center" style={{ position: 'relative', overflow: 'hidden', paddingTop: '20px' }}>
        <div className="container reveal">
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', marginBottom: '25px' }} className="scale-fade-in">
            Begin Your <span className="gold-glow-text">Alignment Journey</span>
          </h2>
          <div
            className="hero-btns delay-1"
            style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '50px' }}
          >
            <Link href="/marketplace" className="btn btn-outline magnetic">
              Read EFV<sup>TM</sup> Books
            </Link>
            <Link href="/gallery" className="btn btn-outline magnetic">
              Explore EFV<sup>TM</sup> Lifestyle
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
