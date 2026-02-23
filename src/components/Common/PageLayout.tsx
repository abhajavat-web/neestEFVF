'use client';

import Navbar from './Navbar';
import Footer from './Footer';
import ParticlesBackground from './ParticlesBackground';
import CartPanel from './CartPanel';

interface PageLayoutProps {
    children: React.ReactNode;
    /** data-page value — used by CSS & some JS for page-specific styles */
    page?: string;
}

export default function PageLayout({ children, page }: PageLayoutProps) {
    return (
        <div data-page={page || 'page'}>
            <ParticlesBackground />
            <Navbar />
            <CartPanel />
            <main>{children}</main>
            <Footer />
        </div>
    );
}

