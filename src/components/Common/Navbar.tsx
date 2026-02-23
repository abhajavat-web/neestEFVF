'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CartButton } from './CartPanel';

const NAV_LINKS = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/marketplace', label: 'Marketplace' },
    { href: '/feedback', label: 'Feedback' },
    { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [user, setUser] = useState<{ name: string; email: string; role?: string } | null>(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Scroll handler
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Load user from localStorage
    useEffect(() => {
        const loadUser = () => {
            try {
                const token = localStorage.getItem('efv_token');
                const userData = localStorage.getItem('efv_user');
                if (token && userData) {
                    setUser(JSON.parse(userData));
                } else {
                    setUser(null);
                }
            } catch {
                setUser(null);
            }
        };
        loadUser();
        window.addEventListener('efv_auth_change', loadUser);
        return () => window.removeEventListener('efv_auth_change', loadUser);
    }, []);

    // Close dropdown on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    // Close mobile menu on route change
    useEffect(() => setMenuOpen(false), [pathname]);

    const handleLogout = () => {
        localStorage.removeItem('efv_token');
        localStorage.removeItem('efv_user');
        setUser(null);
        setDropdownOpen(false);
        window.dispatchEvent(new Event('efv_auth_change'));
        window.location.href = '/';
    };

    return (
        <nav className={scrolled ? 'scrolled' : ''}>
            <div className="container">
                {/* Logo */}
                <Link href="/" className="logo">
                    <img src="/img/AISA.svg" alt="EFV Logo" />
                    <span>
                        EFV<sup>TM</sup>
                    </span>
                </Link>

                {/* Nav Links */}
                <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
                    {NAV_LINKS.map(({ href, label }) => (
                        <li key={href}>
                            <Link
                                href={href}
                                className={pathname === href ? 'active gold-text' : ''}
                                onClick={() => setMenuOpen(false)}
                            >
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Nav Actions */}
                <div className="nav-actions">
                    <CartButton />
                    {user ? (
                        <div ref={dropdownRef} style={{ position: 'relative' }}>
                            <button
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                className="btn btn-gold nav-login-btn"
                                style={{
                                    padding: '10px 22px',
                                    fontSize: '0.8rem',
                                    borderRadius: '50px',
                                    marginRight: '10px',
                                    background: 'var(--gold-energy)',
                                    color: '#000',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontWeight: 700,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '7px',
                                }}
                            >
                                <i className={`fas ${(user.role === 'admin' || user.email === 'admin@uwo24.com') ? 'fa-shield-alt' : 'fa-user-circle'}`} />
                                {user.name?.split(' ')[0] || 'Account'} ▾
                            </button>

                            {dropdownOpen && (
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: 'calc(100% + 10px)',
                                        right: 0,
                                        background: 'rgba(3,5,9,0.98)',
                                        border: '1px solid rgba(255,211,105,0.3)',
                                        borderRadius: '14px',
                                        minWidth: '200px',
                                        zIndex: 9999,
                                        backdropFilter: 'blur(20px)',
                                        boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                                        overflow: 'hidden',
                                    }}
                                >
                                    {/* Role label */}
                                    <div style={{ padding: '10px 18px 8px', fontSize: '0.7rem', opacity: 0.4, letterSpacing: '1px', textTransform: 'uppercase', borderBottom: '1px solid rgba(255,211,105,0.08)' }}>
                                        {(user.role === 'admin' || user.email === 'admin@uwo24.com') ? '⚡ Administrator' : '👤 Member'}
                                    </div>

                                    {/* Dashboard */}
                                    <Link
                                        href={(user.role === 'admin' || user.email === 'admin@uwo24.com') ? '/admin' : '/profile'}
                                        onClick={() => setDropdownOpen(false)}
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: '10px',
                                            padding: '14px 18px',
                                            color: '#FFD369',
                                            fontSize: '0.88rem', fontWeight: 700,
                                            borderBottom: '1px solid rgba(255,211,105,0.08)',
                                            textDecoration: 'none',
                                        }}
                                    >
                                        <i className="fas fa-th-large" />
                                        Dashboard
                                    </Link>

                                    {/* Logout */}
                                    <button
                                        onClick={handleLogout}
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: '10px',
                                            width: '100%', textAlign: 'left',
                                            padding: '14px 18px',
                                            color: '#ff6b6b',
                                            fontSize: '0.88rem', fontWeight: 700,
                                            background: 'none', border: 'none', cursor: 'pointer',
                                        }}
                                    >
                                        <i className="fas fa-sign-out-alt" />
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link
                            href="/login"
                            className="btn btn-gold nav-login-btn"
                            style={{
                                padding: '10px 22px',
                                fontSize: '0.8rem',
                                borderRadius: '50px',
                                textDecoration: 'none',
                                color: 'var(--cosmic-black)',
                                marginRight: '10px',
                            }}
                        >
                            Login
                        </Link>
                    )}

                    {/* Hamburger */}
                    <button
                        className={`hamburger ${menuOpen ? 'active' : ''}`}
                        aria-label="Menu"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </div>
        </nav>
    );
}
