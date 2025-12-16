import { useAssessment } from '../context/AssessmentContext';
import { MainLayout } from '../components/layout/MainLayout';
import { Timer } from '../components/Timer';
import { challenges } from '../data/challenges';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export function Round2Screen() {
    const { state, dispatch } = useAssessment();
    const currentChallengeIndex = state.r2CurrentChallengeIndex;
    const challenge = challenges[currentChallengeIndex];

    // Local state for the code content to allow editing
    const [code, setCode] = useState(challenge?.initialCode || '');
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    // Reset local state when challenge changes
    useEffect(() => {
        if (challenge) {
            setCode(challenge.initialCode);
            setError(null);
            setSuccess(false);
        }
    }, [challenge]);

    // Handle completion of all challenges
    useEffect(() => {
        if (state.r2Solved.length === challenges.length) {
            setTimeout(() => {
                dispatch({ type: 'FINISH_ASSESSMENT' });
            }, 1500);
        }
    }, [state.r2Solved.length, dispatch]);

    const handleCheck = () => {
        setError(null);
        try {
            const isValid = challenge.validator(code);
            if (isValid) {
                setSuccess(true);
                confetti({
                    particleCount: 50,
                    spread: 50,
                    origin: { y: 0.7 }
                });

                setTimeout(() => {
                    dispatch({
                        type: 'R2_SOLVE_CHALLENGE',
                        payload: { id: challenge.id }
                    });
                }, 1000);
            } else {
                setError("That doesn't look quite right. Check the syntax/logic again.");
            }
        } catch (err) {
            setError("Error validating code.");
        }
    };

    if (!challenge || state.r2Solved.length === challenges.length) return null;

    return (
        <MainLayout className="max-w-[1000px]">
            {/* Override max-width for wider editor view if possible via style inject or just accept default maxWidth */}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.25rem' }}>Round 2: Bug Hunter</h2>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Challenge {currentChallengeIndex + 1} / {challenges.length}</span>
            </div>

            <Timer time={state.r2Timer} totalTime={360} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', height: '400px' }}>
                {/* Description Panel */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--primary)' }}>{challenge.title}</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                        {challenge.description}
                    </p>

                    <div style={{ marginTop: 'auto', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                        <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#94a3b8' }}>Hint</span>
                        <p style={{ fontSize: '0.95rem', marginTop: '0.5rem' }}>{challenge.hint}</p>
                    </div>
                </div>

                {/* Editor Panel */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{
                        flex: 1,
                        background: '#1e293b',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column'
                    }}>
                        <div style={{
                            background: '#0f172a',
                            padding: '0.5rem 1rem',
                            fontSize: '0.8rem',
                            color: '#94a3b8',
                            borderBottom: '1px solid rgba(255,255,255,0.1)'
                        }}>
                            main.js
                        </div>
                        <textarea
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            spellCheck="false"
                            style={{
                                flex: 1,
                                width: '100%',
                                background: 'transparent',
                                border: 'none',
                                color: '#e2e8f0',
                                padding: '1rem',
                                fontFamily: 'monospace',
                                fontSize: '0.9rem',
                                lineHeight: '1.5',
                                resize: 'none',
                                outline: 'none'
                            }}
                        />
                    </div>

                    <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ fontSize: '0.9rem', color: success ? 'var(--success)' : 'var(--error)' }}>
                            {success ? "Solved! Moving to next..." : error}
                        </div>
                        <button
                            className="btn-primary"
                            onClick={handleCheck}
                            disabled={success}
                        >
                            {success ? 'Fixed' : 'Run Code'}
                        </button>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
