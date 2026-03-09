import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Target, CheckCircle } from 'lucide-react';

const Welcome = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <div className="page-content container" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

                <div style={{ textAlign: 'center', maxWidth: '800px', margin: '40px auto 80px' }}>
                    <div style={{
                        display: 'inline-block',
                        padding: '6px 16px',
                        background: 'rgba(212, 175, 55, 0.1)',
                        border: '1px solid rgba(212, 175, 55, 0.3)',
                        borderRadius: '20px',
                        color: 'var(--accent-gold)',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        letterSpacing: '1px',
                        marginBottom: '24px'
                    }}>
                        WHY PATHTOPRO
                    </div>

                    <h1 style={{ fontSize: '3.5rem', marginBottom: '24px', lineHeight: '1.2' }}>
                        Everything you need <br />to <span className="gradient-text">level up</span>
                    </h1>

                    <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '40px' }}>
                        Built around how engineers actually learn — structured, progressive, and focused.
                    </p>

                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                        <Link to="/signup" className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '1.1rem' }}>Get Started</Link>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', margin: '0 0 80px', width: '100%' }}>
                    <div className="glass-card" style={{ padding: '40px' }}>
                        <Layers size={40} color="var(--accent-emerald)" style={{ marginBottom: '24px' }} />
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Structured Courses</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                            Step-by-step learning paths designed by industry professionals to build real skills.
                        </p>
                    </div>

                    <div className="glass-card" style={{ padding: '40px' }}>
                        <CheckCircle size={40} color="var(--accent-gold)" style={{ marginBottom: '24px' }} />
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Track Progress</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                            Always know where you are. Resume exactly where you stopped across any device.
                        </p>
                    </div>

                    <div className="glass-card" style={{ padding: '40px' }}>
                        <Target size={40} color="var(--accent-ruby)" style={{ marginBottom: '24px' }} />
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Focused Learning</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                            Unlock lessons progressively to maintain focus without being overwhelmed.
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer style={{
                borderTop: '1px solid var(--glass-border)',
                padding: '40px 0',
                background: 'rgba(0,0,0,0.3)',
                backdropFilter: 'blur(10px)'
            }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        © 2026 PathToPro. All rights reserved.
                    </div>
                    <div style={{ display: 'flex', gap: '24px' }}>
                        <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'var(--text-primary)'} onMouseOut={e => e.target.style.color = 'var(--text-secondary)'}>Terms of Service</Link>
                        <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'var(--text-primary)'} onMouseOut={e => e.target.style.color = 'var(--text-secondary)'}>Privacy Policy</Link>
                        <Link to="/connect" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'var(--text-primary)'} onMouseOut={e => e.target.style.color = 'var(--text-secondary)'}>Contact Us</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Welcome;
