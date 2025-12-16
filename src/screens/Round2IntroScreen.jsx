import { useAssessment } from '../context/AssessmentContext';
import { MainLayout } from '../components/layout/MainLayout';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useEffect } from 'react';

export function Round2IntroScreen() {
    const { state, dispatch } = useAssessment();

    useEffect(() => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    }, []);

    return (
        <MainLayout>
            <div style={{ textAlign: 'center' }}>
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                >
                    <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                        Round 1 Cleared!
                    </h1>

                    <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                        You scored <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>{state.r1Score}/10</span>.
                        <br />Excellent work.
                    </p>

                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '2rem', borderRadius: '16px', margin: '2rem 0', textAlign: 'left' }}>
                        <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Phase 2: Bug Hunter</h3>
                        <ul style={{ listStyle: 'none', color: 'var(--text-muted)', display: 'grid', gap: '0.5rem' }}>
                            <li>🐞 You will be presented with 2 code snippets.</li>
                            <li>🔍 Each contains a bug (syntax or logic).</li>
                            <li>⚡ You have 6 minutes total.</li>
                            <li>✅ Fix the code to pass.</li>
                        </ul>
                    </div>

                    <button
                        className="btn-primary"
                        style={{ fontSize: '1.2rem', padding: '1rem 3rem' }}
                        onClick={() => dispatch({ type: 'START_ROUND_2' })}
                    >
                        Enter Round 2
                    </button>
                </motion.div>
            </div>
        </MainLayout>
    );
}
