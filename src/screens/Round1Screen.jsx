import { useAssessment } from '../context/AssessmentContext';
import { MainLayout } from '../components/layout/MainLayout';
import { Timer } from '../components/Timer';
import { questions } from '../data/questions';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export function Round1Screen() {
    const { state, dispatch } = useAssessment();
    const [currentQIndex, setCurrentQIndex] = useState(0);

    const currentQuestion = questions[currentQIndex];
    const totalQuestions = questions.length;

    const handleNext = () => {
        if (currentQIndex < totalQuestions - 1) {
            setCurrentQIndex(prev => prev + 1);
        }
    };

    const handlePrev = () => {
        if (currentQIndex > 0) {
            setCurrentQIndex(prev => prev - 1);
        }
    };

    const handleSubmit = () => {
        if (window.confirm("Are you sure you want to submit? You cannot change your answers after this.")) {
            dispatch({ type: 'SUBMIT_ROUND_1' });
        }
    };

    const handleSelect = (optionIndex) => {
        dispatch({
            type: 'R1_SELECT_ANSWER',
            payload: { questionId: currentQuestion.id, optionIndex }
        });
    };

    const isLast = currentQIndex === totalQuestions - 1;
    const answeredCount = Object.keys(state.r1Answers).length;
    const isAnswered = state.r1Answers[currentQuestion.id] !== undefined;

    return (
        <MainLayout>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.25rem' }}>Round 1: Fundamentals</h2>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{currentQIndex + 1} / {totalQuestions}</span>
            </div>

            <Timer time={state.r1Timer} totalTime={480} />

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentQuestion.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                >
                    <div style={{ minHeight: '300px' }}>
                        <h3 style={{ fontSize: '1.4rem', marginBottom: '2rem', lineHeight: '1.4' }}>
                            {currentQuestion.question}
                        </h3>

                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {currentQuestion.options.map((opt, idx) => {
                                const isSelected = state.r1Answers[currentQuestion.id] === idx;
                                return (
                                    <button
                                        key={idx}
                                        onClick={() => handleSelect(idx)}
                                        className="glass-panel"
                                        style={{
                                            padding: '1rem',
                                            textAlign: 'left',
                                            cursor: 'pointer',
                                            border: isSelected ? '1px solid var(--primary)' : '1px solid rgba(255,255,255,0.1)',
                                            background: isSelected ? 'rgba(139, 92, 246, 0.2)' : 'rgba(30, 41, 59, 0.5)',
                                            color: isSelected ? 'white' : 'var(--text-muted)',
                                            transition: 'all 0.2s ease',
                                            display: 'flex',
                                            alignItems: 'center'
                                        }}
                                    >
                                        <div style={{
                                            width: '24px', height: '24px', borderRadius: '50%', border: '2px solid currentColor',
                                            marginRight: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            flexShrink: 0
                                        }}>
                                            {isSelected && <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'currentColor' }} />}
                                        </div>
                                        {opt}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem' }}>
                <button
                    className="btn-secondary"
                    onClick={handlePrev}
                    disabled={currentQIndex === 0}
                    style={{ opacity: currentQIndex === 0 ? 0.3 : 1, pointerEvents: currentQIndex === 0 ? 'none' : 'auto' }}
                >
                    Previous
                </button>

                {isLast ? (
                    <button
                        className="btn-primary"
                        onClick={handleSubmit}
                        style={{ background: 'var(--success)' }}
                    >
                        Submit Round ({answeredCount}/{totalQuestions})
                    </button>
                ) : (
                    <button
                        className="btn-primary"
                        onClick={handleNext}
                    >
                        Next Question
                    </button>
                )}
            </div>
        </MainLayout>
    );
}
