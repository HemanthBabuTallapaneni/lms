import React from 'react';
import { BookOpen, Target, Users, Zap } from 'lucide-react';

const About = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--background-color)' }}>
            {/* Dark Hero Section */}
            <div style={{
                padding: '100px 20px',
                background: 'rgba(0,0,0,0.4)',
                textAlign: 'center',
                borderBottom: '1px solid var(--glass-border)'
            }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '24px', fontWeight: 'bold' }}>
                        About <span className="gradient-text">UpGrade</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                        UpGrade is a minimalist, premium learning platform dedicated to transforming aspiring developers into seasoned professionals through high-quality, practical coursework.
                    </p>
                </div>
            </div>

            {/* Core Values Section */}
            <div className="page-content container" style={{ padding: '80px 20px', flexGrow: 1 }}>
                <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '60px' }}>Our Core Values</h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                    gap: '40px',
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>
                    {/* Value 1 */}
                    <div className="glass-card" style={{ display: 'flex', gap: '24px', padding: '30px' }}>
                        <div style={{
                            background: 'rgba(255,255,255,0.05)',
                            borderRadius: '16px',
                            padding: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: 'fit-content'
                        }}>
                            <BookOpen size={32} color="var(--text-primary)" />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '12px' }}>Quality Education</h3>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                                Curated content designed purely for your success.
                            </p>
                        </div>
                    </div>

                    {/* Value 2 */}
                    <div className="glass-card" style={{ display: 'flex', gap: '24px', padding: '30px' }}>
                        <div style={{
                            background: 'rgba(255,255,255,0.05)',
                            borderRadius: '16px',
                            padding: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: 'fit-content'
                        }}>
                            <Target size={32} color="var(--text-primary)" />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '12px' }}>Practical Focus</h3>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                                Learn by building real-world projects, not just theory.
                            </p>
                        </div>
                    </div>

                    {/* Value 3 */}
                    <div className="glass-card" style={{ display: 'flex', gap: '24px', padding: '30px' }}>
                        <div style={{
                            background: 'rgba(255,255,255,0.05)',
                            borderRadius: '16px',
                            padding: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: 'fit-content'
                        }}>
                            <Users size={32} color="var(--text-primary)" />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '12px' }}>Community Driven</h3>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                                Join a network of motivated learners and developers.
                            </p>
                        </div>
                    </div>

                    {/* Value 4 */}
                    <div className="glass-card" style={{ display: 'flex', gap: '24px', padding: '30px' }}>
                        <div style={{
                            background: 'rgba(255,255,255,0.05)',
                            borderRadius: '16px',
                            padding: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: 'fit-content'
                        }}>
                            <Zap size={32} color="var(--text-primary)" />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '12px' }}>Fast-Paced</h3>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                                Optimized curriculums to get you job-ready faster.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
