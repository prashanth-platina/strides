import { useState } from 'react';
import { useAssessment } from '../context/AssessmentContext';
import { MainLayout } from '../components/layout/MainLayout';
import { motion } from 'framer-motion';

export function WelcomeScreen() {
    const { dispatch } = useAssessment();
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [error, setError] = useState('');

    const handleStart = () => {
        if (!formData.name.trim() || !formData.email.trim()) {
            setError('Please enter your details to proceed.');
            return;
        }
        dispatch({ type: 'SET_USER_DETAILS', payload: formData });
        dispatch({ type: 'START_ROUND_1' });
    };

    return (
        <MainLayout>
            <div style={{ textAlign: 'center' }}>
                <motion.h1
                    className="text-gradient"
                    style={{ fontSize: '3rem', marginBottom: '1rem' }}
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                >
                    Tech Assessment
                </motion.h1>

                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: '1.6' }}>
                    Prove your skills in Computer Science fundamentals and debugging logic.<br />
                    Two rounds stand between you and glory.
                </p>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    style={{
                        maxWidth: '400px',
                        margin: '0 auto 2rem',
                        background: 'rgba(255,255,255,0.03)',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.1)'
                    }}
                >
                    <div style={{ marginBottom: '1rem', textAlign: 'left' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#cbd5e1' }}>Full Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                borderRadius: '8px',
                                border: '1px solid rgba(255,255,255,0.2)',
                                background: 'rgba(0,0,0,0.2)',
                                color: 'white',
                                outline: 'none'
                            }}
                        />
                    </div>
                    <div style={{ marginBottom: '1rem', textAlign: 'left' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#cbd5e1' }}>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                borderRadius: '8px',
                                border: '1px solid rgba(255,255,255,0.2)',
                                background: 'rgba(0,0,0,0.2)',
                                color: 'white',
                                outline: 'none'
                            }}
                        />
                    </div>
                    {error && <p style={{ color: 'var(--error)', fontSize: '0.9rem', marginBottom: '1rem' }}>{error}</p>}

                    <button
                        className="btn-primary"
                        style={{ width: '100%', fontSize: '1.1rem', padding: '0.8rem' }}
                        onClick={handleStart}
                    >
                        Start Challenge
                    </button>
                </motion.div>

                <div style={{ display: 'grid', gap: '1rem', maxWidth: '400px', margin: '0 auto 2.5rem', textAlign: 'left' }}>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px' }}>
                        <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Round 1: CS Fundamentals</h3>
                        <p style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>10 MCQs • 8 Minutes • Min 6/10 to pass</p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px' }}>
                        <h3 style={{ color: 'var(--success)', marginBottom: '0.5rem' }}>Round 2: Bug Hunter</h3>
                        <p style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>2 Challenges • 6 Minutes • Fix the code</p>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
