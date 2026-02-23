'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { usePathname } from 'next/navigation';

const SecurityLayer: React.FC = () => {
    const pathname = usePathname();
    const [isTampered, setIsTampered] = useState(false);
    const [isActive, setIsActive] = useState(false); // Default OFF
    const [userData, setUserData] = useState({ name: 'User', email: 'N/A', id: 'N/A', ip: '0.0.0.0' });
    const [watermarkTime, setWatermarkTime] = useState(''); // Initial empty to prevent hydration mismatch
    const [isMounted, setIsMounted] = useState(false);
    const lastFocusTime = React.useRef(Date.now());

    const isExemptPath = pathname?.startsWith('/admin') || pathname?.startsWith('/profile');

    // 1. Mount & Initialization
    useEffect(() => {
        setIsMounted(true);

        // Initial user data
        const user = JSON.parse(localStorage.getItem('efv_user') || '{}');
        setUserData(prev => ({
            ...prev,
            name: user.name || 'Anonymous',
            email: user.email || 'N/A',
            id: user._id || user.id || 'N/A'
        }));

        // Fetch IP strictly once
        const fetchIP = async () => {
            try {
                const res = await fetch('https://api.ipify.org?format=json');
                if (res.ok) {
                    const data = await res.json();
                    setUserData(prev => ({ ...prev, ip: data.ip }));
                }
            } catch (e) { }
        };
        fetchIP();

        // Always clear blur on mount
        document.body.classList.remove('security-blur', 'security-locked', 'security-locked-blank');

        const wmTimer = setInterval(() => {
            setWatermarkTime(new Date().toLocaleTimeString());
        }, 2000);

        return () => clearInterval(wmTimer);
    }, []);

    const triggerViolation = useCallback((reason: string) => {
        if (!isActive || isExemptPath) return;
        console.error(`🚨 SECURITY VIOLATION: ${reason}`);
        setIsTampered(true);
        document.body.classList.add('security-locked', 'security-locked-blank');

        document.querySelectorAll('video, audio').forEach(m => {
            try { (m as any).pause(); } catch (e) { }
        });
    }, [isActive, isExemptPath]);

    // 2. Security Event Listeners
    useEffect(() => {
        if (!isMounted) return;

        const handleEnable = () => {
            console.log("🛡️ REACT SECURITY: ENABLED");
            setIsActive(true);
        };
        const handleDisable = () => {
            console.log("🔓 REACT SECURITY: DISABLED");
            setIsActive(false);
            setIsTampered(false);
            document.body.classList.remove('security-locked', 'security-blur');
        };

        const handleVisibility = () => {
            if (!isActive || isExemptPath) return;
            if (document.visibilityState === 'hidden') {
                document.body.classList.add('security-blur');
            } else if (!isTampered) {
                document.body.classList.remove('security-blur');
            }
        };

        const handleBlur = () => {
            if (!isActive || isExemptPath) return;
            lastFocusTime.current = Date.now();
            document.body.classList.add('security-blur');
        };

        const handleFocus = () => {
            if (!isActive || isExemptPath) return;
            const now = Date.now();
            const gap = now - lastFocusTime.current;

            if (gap < 800 && gap > 100) {
                triggerViolation("Rapid Focus Loss/Return (Possible Snipping Tool)");
            }

            if (!isTampered) document.body.classList.remove('security-blur');
        };

        const handleContextMenu = (e: MouseEvent) => {
            if (!isActive) return;
            e.preventDefault();
            triggerViolation("Right Click Attempted");
        };

        const handleCopy = (e: ClipboardEvent) => {
            if (!isActive) return;
            e.preventDefault();
            triggerViolation("Copy attempt");
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isActive) return;
            const isInspect = (e.key === 'F12') ||
                (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
                (e.ctrlKey && e.key === 'u');
            const isPrint = (e.ctrlKey && e.key === 'p');
            const isPrintScreen = (e.key === 'PrintScreen');
            const isAltPrintScreen = (e.altKey && e.key === 'PrintScreen');
            const isWinSnippet = (e.metaKey && e.shiftKey && (e.key === 'S' || e.key === 'R' || e.key === 's' || e.key === 'r'));

            if (isInspect) { e.preventDefault(); triggerViolation("Inspection Tools Detected"); }
            if (isPrint) { e.preventDefault(); triggerViolation("Print Shortcut Detected"); }
            if (isPrintScreen || isAltPrintScreen || isWinSnippet) {
                e.preventDefault();
                document.body.classList.add('security-blur');
                triggerViolation(`Screen Capture Shortcut Detected (${e.key})`);
            }
        };

        window.addEventListener('efv-enable-security', handleEnable);
        window.addEventListener('efv-disable-security', handleDisable);
        window.addEventListener('visibilitychange', handleVisibility);
        window.addEventListener('blur', handleBlur);
        window.addEventListener('focus', handleFocus);
        window.addEventListener('contextmenu', handleContextMenu);
        document.addEventListener('copy', handleCopy);
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('efv-enable-security', handleEnable);
            window.removeEventListener('efv-disable-security', handleDisable);
            window.removeEventListener('visibilitychange', handleVisibility);
            window.removeEventListener('blur', handleBlur);
            window.removeEventListener('focus', handleFocus);
            window.removeEventListener('contextmenu', handleContextMenu);
            document.removeEventListener('copy', handleCopy);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isMounted, isActive, isExemptPath, isTampered, triggerViolation]);

    // Watermark grid
    const renderWatermarks = () => {
        const watermarks = [];
        const partialIP = userData.ip.split('.').slice(0, 3).join('.') + '.*';
        const text = `${userData.name} | ${userData.email} | ${watermarkTime} | IP: ${partialIP}`;

        for (let i = 0; i < 40; i++) {
            watermarks.push(
                <div key={i} className="watermark-item" style={{
                    top: `${Math.floor(i / 5) * 15}%`,
                    left: `${(i % 5) * 20}%`
                }}>
                    {text}
                </div>
            );
        }
        return watermarks;
    };

    if (!isMounted) return null;

    return (
        <>
            {isActive && (
                <div id="security-watermark-container">
                    {renderWatermarks()}
                </div>
            )}

            <div id="security-shield" style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                background: 'black',
                zIndex: 999997,
                display: 'none',
                opacity: 0,
                pointerEvents: 'none'
            }}></div>

            <div id="security-overlay">
                <div className="security-lock-icon" style={{ fontSize: '5rem', marginBottom: '1.5rem' }}>
                    ⚠️
                </div>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Security Policy Violation</h1>
                <p style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
                    Unauthorized screen capture, recording, or inspection is strictly prohibited.
                    Your activity has been logged.
                </p>
                <div className="security-meta" style={{
                    background: 'rgba(255,255,255,0.1)',
                    padding: '1.5rem',
                    borderRadius: '10px',
                    fontFamily: 'monospace'
                }}>
                    User ID: {userData.id}<br />
                    Timestamp: {watermarkTime || 'Initializing...'}
                </div>
                <button
                    onClick={() => window.location.reload()}
                    style={{
                        marginTop: '2rem',
                        padding: '12px 30px',
                        background: 'transparent',
                        border: '2px solid #ff4d4d',
                        color: '#ff4d4d',
                        borderRadius: '30px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    RESTORE SESSION
                </button>
            </div>

            {/* Force remove blur for Admin and Profile layouts */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .admin-wrapper, .auth-dash-wrapper, .admin-main, .profile-wrapper, .admin-sidebar, .sidebar {
                    filter: none !important;
                    opacity: 1 !important;
                    pointer-events: auto !important;
                }
                body.security-blur .admin-wrapper, 
                body.security-blur .profile-wrapper,
                body.security-blur .auth-dash-wrapper {
                    filter: none !important;
                    opacity: 1 !important;
                }
            `}} />
        </>
    );
};

export default SecurityLayer;
