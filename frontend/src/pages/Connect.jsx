import React from 'react';
import { Linkedin, Github, Mail } from 'lucide-react';

const Connect = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--background-color)' }}>
            <div className="page-content container" style={{ padding: '100px 20px', flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                <div style={{ textAlign: 'center', maxWidth: '700px', marginBottom: '80px' }}>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '24px', fontWeight: 'bold' }}>
                        Let's <span className="gradient-text">Connect</span>
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                        Reach out via any of these platforms. I'm always open to discussing new projects, creative ideas or opportunities!
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '40px',
                    width: '100%',
                    maxWidth: '1000px'
                }}>
                    {/* LinkedIn */}
                    <a
                        href="https://www.linkedin.com/in/hemanth-babu-tallapaneni-21917b22a"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-card"
                        style={{
                            padding: '50px 30px',
                            textAlign: 'center',
                            textDecoration: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            transition: 'transform 0.3s ease, border-color 0.3s ease'
                        }}
                        onMouseOver={e => {
                            e.currentTarget.style.transform = 'translateY(-10px)';
                            e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.5)';
                        }}
                        onMouseOut={e => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.borderColor = 'var(--glass-border)';
                        }}
                    >
                        <div style={{
                            background: 'rgba(255,255,255,0.05)',
                            borderRadius: '16px',
                            padding: '24px',
                            display: 'inline-flex',
                            marginBottom: '24px'
                        }}>
                            <Linkedin size={40} color="var(--text-primary)" />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--text-primary)' }}>LinkedIn</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '24px' }}>
                            Connect with me professionally.
                        </p>
                        <div style={{ width: '40px', height: '2px', background: 'var(--accent-emerald)', margin: '0 auto' }}></div>
                    </a>

                    {/* GitHub */}
                    <a
                        href="https://github.com/HemanthBabuTallapaneni"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-card"
                        style={{
                            padding: '50px 30px',
                            textAlign: 'center',
                            textDecoration: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            transition: 'transform 0.3s ease, border-color 0.3s ease'
                        }}
                        onMouseOver={e => {
                            e.currentTarget.style.transform = 'translateY(-10px)';
                            e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.5)';
                        }}
                        onMouseOut={e => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.borderColor = 'var(--glass-border)';
                        }}
                    >
                        <div style={{
                            background: 'rgba(255,255,255,0.05)',
                            borderRadius: '16px',
                            padding: '24px',
                            display: 'inline-flex',
                            marginBottom: '24px'
                        }}>
                            <Github size={40} color="var(--text-primary)" />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--text-primary)' }}>GitHub</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '24px' }}>
                            Check out my open-source projects.
                        </p>
                        <div style={{ width: '40px', height: '2px', background: 'var(--accent-emerald)', margin: '0 auto' }}></div>
                    </a>

                    {/* Email */}
                    <a
                        href="mailto:tallapanenihemanthbabu@gmail.com"
                        className="glass-card"
                        style={{
                            padding: '50px 30px',
                            textAlign: 'center',
                            textDecoration: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            transition: 'transform 0.3s ease, border-color 0.3s ease'
                        }}
                        onMouseOver={e => {
                            e.currentTarget.style.transform = 'translateY(-10px)';
                            e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.5)';
                        }}
                        onMouseOut={e => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.borderColor = 'var(--glass-border)';
                        }}
                    >
                        <div style={{
                            background: 'rgba(255,255,255,0.05)',
                            borderRadius: '16px',
                            padding: '24px',
                            display: 'inline-flex',
                            marginBottom: '24px'
                        }}>
                            <Mail size={40} color="var(--text-primary)" />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--text-primary)', letterSpacing: '4px' }}>M A I L</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '24px' }}>
                            Send me an email directly.
                        </p>
                        <div style={{ width: '40px', height: '2px', background: 'var(--accent-emerald)', margin: '0 auto' }}></div>
                    </a>
                </div>

            </div>
        </div>
    );
};

export default Connect;
