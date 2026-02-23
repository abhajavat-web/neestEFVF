'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import PageLayout from '@/components/Common/PageLayout';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function LoginPage() {
    const router = useRouter();
    const [tab, setTab] = useState<'login' | 'signup' | 'forgot'>('login');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // ✅ Already-logged-in user state
    const [loggedInUser, setLoggedInUser] = useState<{ name: string; email: string; role: string } | null>(null);

    // Login State
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // Signup State
    const [signupName, setSignupName] = useState('');
    const [signupEmail, setSignupEmail] = useState('');
    const [signupPassword, setSignupPassword] = useState('');
    const [signupConfirm, setSignupConfirm] = useState('');

    // Forgot Password State
    const [forgotEmail, setForgotEmail] = useState('');
    const [forgotStep, setForgotStep] = useState(1);
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmNewPassword, setConfirmNewPassword] = useState('');
    const [resetToken, setResetToken] = useState('');

    useEffect(() => {
        // ✅ Show user card if already logged in — DON'T redirect, show on same page
        const token = localStorage.getItem('efv_token');
        const userData = localStorage.getItem('efv_user');
        if (token && userData) {
            setLoggedInUser(JSON.parse(userData));
        }
    }, []);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await fetch(`${API_BASE}/api/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: loginEmail, password: loginPassword }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Login failed');

            const user = { _id: data._id, name: data.name, email: data.email, role: data.role };
            localStorage.setItem('efv_token', data.token);
            localStorage.setItem('efv_user', JSON.stringify(user));
            window.dispatchEvent(new Event('efv_auth_change'));

            // ✅ Show logged-in card on same page
            setLoggedInUser({ name: data.name, email: data.email, role: data.role });
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        if (signupPassword !== signupConfirm) { setError('Passwords do not match'); return; }
        setLoading(true);
        setError('');
        try {
            const res = await fetch(`${API_BASE}/api/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: signupName, email: signupEmail, password: signupPassword }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Signup failed');

            const user = { _id: data._id, name: data.name, email: data.email, role: 'user' };
            localStorage.setItem('efv_token', data.token);
            localStorage.setItem('efv_user', JSON.stringify(user));
            window.dispatchEvent(new Event('efv_auth_change'));

            // ✅ Show logged-in card on same page
            setLoggedInUser({ name: data.name, email: data.email, role: 'user' });
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleForgotEmail = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await fetch(`${API_BASE}/api/auth/forgot-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: forgotEmail }),
            });
            if (!res.ok) throw new Error('Failed to send OTP');
            setForgotStep(2);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await fetch(`${API_BASE}/api/auth/verify-reset-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: forgotEmail, otp }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Verification failed');
            setResetToken(data.resetToken);
            setForgotStep(3);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newPassword !== confirmNewPassword) { setError('Passwords do not match'); return; }
        setLoading(true);
        setError('');
        try {
            const res = await fetch(`${API_BASE}/api/auth/reset-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ resetToken, newPassword }),
            });
            if (!res.ok) throw new Error('Password reset failed');
            setSuccess('Password updated! Login with your new password.');
            setTab('login');
            setForgotStep(1);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('efv_token');
        localStorage.removeItem('efv_user');
        window.dispatchEvent(new Event('efv_auth_change'));
        setLoggedInUser(null);
    };

    const isAdmin = loggedInUser?.role === 'admin' || loggedInUser?.email === 'admin@uwo24.com';

    return (
        <PageLayout page="auth">
            <style>{`
        .auth-container { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 120px 20px 60px; }
        .auth-premium-card {
          width: 100%; max-width: 460px; border-radius: 28px; padding: 52px 44px 44px; position: relative; overflow: hidden;
          background: linear-gradient(160deg, rgba(18, 24, 34, 0.98) 0%, rgba(10, 13, 20, 0.98) 100%);
          border: 1px solid rgba(255, 211, 105, 0.22);
          box-shadow: 0 32px 64px rgba(0,0,0,0.6);
          animation: authFadeIn 0.45s ease-out;
        }
        @keyframes authFadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .auth-premium-tabs { display: flex; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 5px; margin-bottom: 32px; }
        .auth-tab-item { flex: 1; text-align: center; cursor: pointer; font-weight: 600; font-size: 12px; letter-spacing: 1.2px; text-transform: uppercase; color: rgba(255,255,255,0.4); padding: 10px 0; border-radius: 10px; transition: 0.3s; }
        .auth-tab-item.active { background: linear-gradient(135deg, rgba(255,211,105,0.18) 0%, rgba(255,211,105,0.08) 100%); color: #FFD369; border: 1px solid rgba(255,211,105,0.2); }
        .input-group { display: flex; flex-direction: column; gap: 7px; margin-bottom: 18px; }
        .auth-label { font-size: 11px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: rgba(255,255,255,0.45); padding-left: 2px; }
        .input-wrapper { position: relative; }
        .auth-input { width: 100%; height: 52px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.09); border-radius: 14px; padding: 0 46px; color: #fff; font-size: 15px; outline: none; transition: 0.3s; box-sizing: border-box; }
        .auth-input:focus { border-color: #FFD369; background: rgba(255,211,105,0.05); }
        .input-icon { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: rgba(255,255,255,0.25); font-size: 1rem; pointer-events: none; }
        .auth-btn { width: 100%; height: 52px; border: none; border-radius: 16px; font-weight: 700; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; color: #0a0d14; background: #FFD369; cursor: pointer; transition: 0.3s; box-shadow: 0 6px 24px rgba(255,211,105,0.25); display: flex; align-items: center; justify-content: center; gap: 10px; }
        .auth-btn:hover { transform: translateY(-3px); box-shadow: 0 14px 32px rgba(255,211,105,0.4); }
        .auth-btn:disabled { opacity: 0.5; cursor: default; transform: none; }
        .auth-btn-outline { width: 100%; height: 52px; border: 1px solid rgba(255,255,255,0.15); border-radius: 16px; font-weight: 700; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,255,255,0.7); background: transparent; cursor: pointer; transition: 0.3s; display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 12px; }
        .auth-btn-outline:hover { border-color: rgba(255,100,100,0.4); color: #ff6b6b; }
        .error-message { color: #ff5a5a; font-size: 12px; margin-bottom: 15px; text-align: center; font-weight: 600; }
        .success-message { color: #2ecc71; font-size: 12px; margin-bottom: 15px; text-align: center; font-weight: 600; }
        .forgot-link { color: #FFD369; text-decoration: none; font-size: 13px; font-weight: 600; cursor: pointer; }
        .fp-step-indicator { display: flex; justify-content: center; gap: 8px; margin-bottom: 25px; }
        .fp-step-dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.1); transition: 0.4s; }
        .fp-step-dot.active { width: 25px; border-radius: 4px; background: #FFD369; }

        /* ✅ Logged-in card */
        .logged-in-card { text-align: center; }
        .logged-in-avatar { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #FFD369, #f0a500); color: #000; font-size: 2rem; font-weight: 800; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; box-shadow: 0 0 30px rgba(255,211,105,0.4); }
        .logged-in-badge { display: inline-block; padding: 5px 16px; border-radius: 20px; font-size: 0.7rem; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 20px; }
        .badge-admin { background: rgba(255,211,105,0.15); color: #FFD369; border: 1px solid rgba(255,211,105,0.3); }
        .badge-user { background: rgba(255,255,255,0.07); color: rgba(255,255,255,0.6); border: 1px solid rgba(255,255,255,0.1); }
        .dashboard-btn { width: 100%; height: 52px; border: none; border-radius: 16px; font-weight: 700; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; color: #0a0d14; background: #FFD369; cursor: pointer; transition: 0.3s; display: flex; align-items: center; justify-content: center; gap: 10px; text-decoration: none; box-shadow: 0 6px 24px rgba(255,211,105,0.25); }
        .dashboard-btn:hover { transform: translateY(-3px); box-shadow: 0 14px 32px rgba(255,211,105,0.4); }
      `}</style>

            <div className="auth-container">
                <div className="auth-premium-card">
                    <h2 style={{ textAlign: 'center', fontFamily: 'Cinzel, serif', color: '#FFD369', letterSpacing: '3px', marginBottom: '32px' }}>
                        {loggedInUser ? `Welcome Back` : tab === 'forgot' ? 'Reset Password' : 'EFV™ Account'}
                    </h2>

                    {/* ✅ LOGGED IN VIEW — shows on same page after login */}
                    {loggedInUser ? (
                        <div className="logged-in-card">
                            <div className="logged-in-avatar">
                                {loggedInUser.name.charAt(0).toUpperCase()}
                            </div>

                            <h3 style={{ fontFamily: 'Cinzel, serif', marginBottom: '6px' }}>{loggedInUser.name}</h3>
                            <p style={{ opacity: 0.5, fontSize: '0.85rem', marginBottom: '12px' }}>{loggedInUser.email}</p>

                            <span className={`logged-in-badge ${isAdmin ? 'badge-admin' : 'badge-user'}`}>
                                {isAdmin ? '⚡ Administrator' : '👤 Member'}
                            </span>

                            <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <Link
                                    href={isAdmin ? '/admin' : '/profile'}
                                    className="dashboard-btn"
                                >
                                    <i className={`fas ${isAdmin ? 'fa-shield-alt' : 'fa-th-large'}`}></i>
                                    {isAdmin ? 'Go to Admin Dashboard' : 'Go to Dashboard'}
                                </Link>

                                <button className="auth-btn-outline" onClick={handleLogout}>
                                    <i className="fas fa-sign-out-alt"></i>
                                    Logout
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* TABS */}
                            {tab !== 'forgot' && (
                                <div className="auth-premium-tabs">
                                    <div className={`auth-tab-item ${tab === 'login' ? 'active' : ''}`} onClick={() => { setTab('login'); setError(''); }}>Login</div>
                                    <div className={`auth-tab-item ${tab === 'signup' ? 'active' : ''}`} onClick={() => { setTab('signup'); setError(''); }}>Sign Up</div>
                                </div>
                            )}

                            {error && <div className="error-message"><i className="fas fa-exclamation-circle" style={{ marginRight: 6 }}></i>{error}</div>}
                            {success && <div className="success-message"><i className="fas fa-check-circle" style={{ marginRight: 6 }}></i>{success}</div>}

                            {/* LOGIN */}
                            {tab === 'login' && (
                                <form onSubmit={handleLogin}>
                                    <div className="input-group">
                                        <label className="auth-label">Email Address</label>
                                        <div className="input-wrapper">
                                            <input type="email" className="auth-input" placeholder="Enter your email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required />
                                            <i className="fas fa-envelope input-icon"></i>
                                        </div>
                                    </div>
                                    <div className="input-group">
                                        <label className="auth-label">Password</label>
                                        <div className="input-wrapper">
                                            <input type={showPassword ? 'text' : 'password'} className="auth-input" placeholder="••••••••" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} required />
                                            <i className="fas fa-lock input-icon"></i>
                                            <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', opacity: 0.45 }} onClick={() => setShowPassword(!showPassword)}></i>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '24px' }}>
                                        <span className="forgot-link" onClick={() => { setTab('forgot'); setError(''); }}>Forgot Password?</span>
                                    </div>
                                    <button type="submit" className="auth-btn" disabled={loading}>
                                        {loading ? <i className="fas fa-circle-notch fa-spin"></i> : <><i className="fas fa-sign-in-alt"></i> Login Now</>}
                                    </button>
                                </form>
                            )}

                            {/* SIGNUP */}
                            {tab === 'signup' && (
                                <form onSubmit={handleSignup}>
                                    <div className="input-group">
                                        <label className="auth-label">Full Name</label>
                                        <div className="input-wrapper">
                                            <input type="text" className="auth-input" placeholder="Your Full Name" value={signupName} onChange={(e) => setSignupName(e.target.value)} required />
                                            <i className="fas fa-user input-icon"></i>
                                        </div>
                                    </div>
                                    <div className="input-group">
                                        <label className="auth-label">Email Address</label>
                                        <div className="input-wrapper">
                                            <input type="email" className="auth-input" placeholder="john@example.com" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} required />
                                            <i className="fas fa-envelope input-icon"></i>
                                        </div>
                                    </div>
                                    <div className="input-group">
                                        <label className="auth-label">Password</label>
                                        <div className="input-wrapper">
                                            <input type="password" className="auth-input" placeholder="Min. 8 characters" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} required minLength={8} />
                                            <i className="fas fa-lock input-icon"></i>
                                        </div>
                                    </div>
                                    <div className="input-group">
                                        <label className="auth-label">Confirm Password</label>
                                        <div className="input-wrapper">
                                            <input type="password" className="auth-input" placeholder="••••••••" value={signupConfirm} onChange={(e) => setSignupConfirm(e.target.value)} required />
                                            <i className="fas fa-check-circle input-icon"></i>
                                        </div>
                                    </div>
                                    <button type="submit" className="auth-btn" disabled={loading} style={{ marginTop: '10px' }}>
                                        {loading ? <i className="fas fa-circle-notch fa-spin"></i> : <><i className="fas fa-user-plus"></i> Create Account</>}
                                    </button>
                                </form>
                            )}

                            {/* FORGOT PASSWORD */}
                            {tab === 'forgot' && (
                                <div>
                                    <div style={{ marginBottom: '20px' }}>
                                        <span className="forgot-link" onClick={() => { setTab('login'); setForgotStep(1); setError(''); }}>
                                            <i className="fas fa-arrow-left" style={{ marginRight: 6 }}></i> Back to Login
                                        </span>
                                    </div>
                                    <div className="fp-step-indicator">
                                        <div className={`fp-step-dot ${forgotStep === 1 ? 'active' : ''}`}></div>
                                        <div className={`fp-step-dot ${forgotStep === 2 ? 'active' : ''}`}></div>
                                        <div className={`fp-step-dot ${forgotStep === 3 ? 'active' : ''}`}></div>
                                    </div>
                                    {forgotStep === 1 && (
                                        <form onSubmit={handleForgotEmail}>
                                            <p style={{ textAlign: 'center', marginBottom: '20px', opacity: 0.7, fontSize: '0.9rem' }}>Enter your email to receive OTP.</p>
                                            <div className="input-group">
                                                <label className="auth-label">Email Address</label>
                                                <div className="input-wrapper">
                                                    <input type="email" className="auth-input" placeholder="Enter your email" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} required />
                                                    <i className="fas fa-envelope input-icon"></i>
                                                </div>
                                            </div>
                                            <button type="submit" className="auth-btn" disabled={loading}>
                                                {loading ? <i className="fas fa-circle-notch fa-spin"></i> : 'Send OTP'}
                                            </button>
                                        </form>
                                    )}
                                    {forgotStep === 2 && (
                                        <form onSubmit={handleVerifyOtp}>
                                            <p style={{ textAlign: 'center', marginBottom: '20px', opacity: 0.7, fontSize: '0.9rem' }}>Enter the 6-digit code sent to your email.</p>
                                            <div className="input-group">
                                                <label className="auth-label">Verification Code</label>
                                                <div className="input-wrapper">
                                                    <input type="text" className="auth-input" placeholder="123456" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value)} required style={{ letterSpacing: '8px', textAlign: 'center', fontSize: '1.4rem' }} />
                                                    <i className="fas fa-shield-alt input-icon"></i>
                                                </div>
                                            </div>
                                            <button type="submit" className="auth-btn" disabled={loading}>
                                                {loading ? <i className="fas fa-circle-notch fa-spin"></i> : 'Verify Code'}
                                            </button>
                                        </form>
                                    )}
                                    {forgotStep === 3 && (
                                        <form onSubmit={handleResetPassword}>
                                            <div className="input-group">
                                                <label className="auth-label">New Password</label>
                                                <div className="input-wrapper">
                                                    <input type="password" className="auth-input" placeholder="••••••••" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
                                                    <i className="fas fa-lock input-icon"></i>
                                                </div>
                                            </div>
                                            <div className="input-group">
                                                <label className="auth-label">Confirm New Password</label>
                                                <div className="input-wrapper">
                                                    <input type="password" className="auth-input" placeholder="••••••••" value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} required />
                                                    <i className="fas fa-check-circle input-icon"></i>
                                                </div>
                                            </div>
                                            <button type="submit" className="auth-btn" disabled={loading}>
                                                {loading ? <i className="fas fa-circle-notch fa-spin"></i> : 'Reset Password'}
                                            </button>
                                        </form>
                                    )}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </PageLayout>
    );
}
