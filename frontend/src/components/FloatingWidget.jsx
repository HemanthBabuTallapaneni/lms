import React, { useState } from 'react';
import { Bot, X } from 'lucide-react';

const FloatingWidget = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div style={{
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '16px'
        }}>
            {/* The Popup iframe */}
            {isOpen && (
                <div style={{
                    width: '380px',
                    height: '600px',
                    maxHeight: '80vh',
                    background: 'var(--background-color)',
                    border: '1px solid var(--accent-emerald)',
                    borderRadius: '16px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    animation: 'slideUp 0.3s ease-out'
                }}>
                    <div style={{
                        padding: '12px 16px',
                        background: 'rgba(0,0,0,0.4)',
                        borderBottom: '1px solid var(--glass-border)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>AI Assistant</span>
                        <button
                            onClick={() => setIsOpen(false)}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                color: 'var(--text-secondary)',
                                display: 'flex'
                            }}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <gradio-app
                        src="https://HemanthBabu-Hemanth.hf.space"
                        hf_token={import.meta.env.VITE_HF_TOKEN}
                        theme_mode="dark"
                        style={{
                            flexGrow: 1,
                            border: 'none',
                            background: '#fff'
                        }}
                    ></gradio-app>
                </div>
            )}

            {/* The Floating Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--accent-emerald), #115533)',
                    color: '#fff',
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
                onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.4)';
                }}
                onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
                }}
            >
                {isOpen ? <X size={28} /> : <Bot size={28} />}
            </button>

            <style>
                {`
                    @keyframes slideUp {
                        from { opacity: 0; transform: translateY(20px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                `}
            </style>
        </div>
    );
};

export default FloatingWidget;
