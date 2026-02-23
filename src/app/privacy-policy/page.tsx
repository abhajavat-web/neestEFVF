'use client';

import PageLayout from '@/components/Common/PageLayout';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
    return (
        <PageLayout page="privacy">
            <style>{`
        body, html { height: 100%; margin: 0; }
        .modal-overlay {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 120px 20px 40px;
          z-index: 100;
          min-height: 100vh;
        }
        .privacy-card {
          max-width: 600px;
          width: 95%;
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(25px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 30px;
          padding: 60px 40px 40px;
          position: relative;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
          display: flex;
          flex-direction: column;
        }
        .card-content {
          overflow-y: auto;
          scrollbar-width: thin;
          scrollbar-color: var(--gold-energy) transparent;
          padding-right: 10px;
        }
        .card-content::-webkit-scrollbar { width: 4px; }
        .card-content::-webkit-scrollbar-thumb { background: var(--gold-energy); border-radius: 10px; }
        .close-btn {
          position: absolute;
          top: 25px;
          right: 25px;
          width: 40px;
          height: 40px;
          background: rgba(255, 211, 105, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold-energy);
          cursor: pointer;
          transition: 0.3s ease;
          text-decoration: none;
        }
        .close-btn:hover {
          background: var(--gold-energy);
          color: #000;
          transform: rotate(90deg);
        }
        .policy-title {
          font-family: 'Cinzel', serif;
          color: var(--gold-energy);
          font-size: 1.8rem;
          margin-bottom: 30px;
          text-align: center;
        }
      `}</style>

            <div className="modal-overlay">
                <div className="privacy-card reveal active">
                    <Link href="/" className="close-btn" aria-label="Close">
                        <i className="fas fa-times"></i>
                    </Link>

                    <h2 className="policy-title">
                        <i className="fas fa-shield-alt" style={{ marginRight: '15px' }}></i>
                        Privacy Policy
                    </h2>

                    <div className="card-content">
                        <p style={{ textAlign: 'center', marginBottom: '25px', fontWeight: 600 }}>
                            Protecting your frequency and your data.
                        </p>

                        <p>At EFV™, we prioritize your privacy. We only collect the name and email you provide to keep you updated on our ecosystem.</p>

                        <div style={{ margin: '15px 0' }}>
                            <p>Your data is encrypted, never shared with third parties, and used solely to enhance your Alignment Intelligence experience within the UWO™ framework.</p>
                        </div>

                        <p style={{ marginTop: '30px', opacity: 0.6, fontSize: '0.85rem', textAlign: 'center' }}>
                            Last Updated: February 2026<br />
                            For data requests, contact us through the official support channel.
                        </p>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}
