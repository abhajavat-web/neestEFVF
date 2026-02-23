'use client';

import PageLayout from '@/components/Common/PageLayout';

export default function TermsPage() {
    return (
        <PageLayout page="terms">
            <style>{`
        .tc-hero {
          padding: 140px 0 60px;
          text-align: center;
          position: relative;
        }
        .tc-hero::after {
          content: '';
          display: block;
          width: 120px;
          height: 3px;
          background: var(--gold-energy);
          margin: 24px auto 0;
          border-radius: 2px;
          box-shadow: 0 0 18px var(--gold-energy);
        }
        .tc-hero h1 {
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          letter-spacing: 0.08em;
          margin-bottom: 12px;
        }
        .tc-hero .tc-updated {
          font-size: 0.95rem;
          opacity: 0.6;
          font-style: italic;
          letter-spacing: 0.04em;
        }
        .tc-wrapper { padding-bottom: 100px; }
        .tc-card-outer {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 28px;
          padding: 60px 56px;
          max-width: 900px;
          margin: 0 auto;
          backdrop-filter: blur(20px);
          box-shadow: 0 8px 60px rgba(0, 0, 0, 0.4);
        }
        .tc-intro {
          font-size: 1.05rem;
          color: rgba(255, 255, 255, 0.82);
          line-height: 1.85;
          margin-bottom: 48px;
          padding-bottom: 32px;
          border-bottom: 1px solid rgba(255, 211, 105, 0.12);
        }
        .tc-section { padding: 36px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
        .tc-section:last-child { border-bottom: none; }
        .tc-section-heading { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
        .tc-num {
          width: 36px; height: 36px; min-width: 36px; border-radius: 50%;
          background: linear-gradient(135deg, rgba(255, 211, 105, 0.2), rgba(255, 211, 105, 0.05));
          border: 1px solid rgba(255, 211, 105, 0.35);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Cinzel', serif; font-size: 0.85rem; font-weight: 700; color: var(--gold-energy);
        }
        .tc-section-heading h2 {
          font-family: 'Cinzel', serif; font-size: 1.2rem; font-weight: 700;
          color: var(--gold-energy); letter-spacing: 0.04em; margin: 0;
        }
        .tc-section p, .tc-section ul { color: rgba(255, 255, 255, 0.82); font-size: 1rem; line-height: 1.85; margin: 0; padding-left: 50px; }
        .tc-section ul { list-style: none; }
        .tc-section ul li { position: relative; padding-left: 22px; margin-bottom: 10px; }
        .tc-section ul li::before { content: '•'; color: var(--gold-energy); position: absolute; left: 0; font-size: 1.1rem; }
        @media (max-width: 768px) {
          .tc-card-outer { padding: 36px 24px; border-radius: 20px; }
          .tc-section p, .tc-section ul { padding-left: 0; }
        }
      `}</style>

            <div className="tc-hero">
                <div className="container">
                    <h1 className="gradient-text">TERMS & CONDITIONS</h1>
                    <p className="tc-updated">Last Updated: February 2026</p>
                </div>
            </div>

            <section className="tc-wrapper">
                <div className="container">
                    <div className="tc-card-outer reveal active">
                        <p className="tc-intro">
                            Welcome to EFV™. By using our website and purchasing the <strong>"EFV™"</strong> (Energy·Frequency·Vibration) materials, you agree to the following terms:
                        </p>

                        <div className="tc-section">
                            <div className="tc-section-heading">
                                <div className="tc-num">01</div>
                                <h2>Intellectual Property</h2>
                            </div>
                            <p>All content, including the EFV™ series, logos, and illustrations, are the exclusive intellectual property of UWO™. Unauthorized reproduction is prohibited.</p>
                        </div>

                        <div className="tc-section">
                            <div className="tc-section-heading">
                                <div className="tc-num">02</div>
                                <h2>Products & Pricing</h2>
                            </div>
                            <p>We offer both physical and digital editions. Prices are subject to change. Digital products provide immediate access upon successful payment.</p>
                        </div>

                        <div className="tc-section">
                            <div className="tc-section-heading">
                                <div className="tc-num">03</div>
                                <h2>Refund Policy</h2>
                            </div>
                            <p>Given the nature of digital assets, all digital sales are final. Physical orders may be eligible for return if defective upon arrival.</p>
                        </div>

                        <div className="tc-section">
                            <div className="tc-section-heading">
                                <div className="tc-num">04</div>
                                <h2>Limitation of Liability</h2>
                            </div>
                            <p>EFV™ is a framework for awareness and lifestyle alignment. It is not a substitute for professional medical or mental health advice.</p>
                        </div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
