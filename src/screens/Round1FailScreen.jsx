import { useAssessment } from '../context/AssessmentContext';
import { MainLayout } from '../components/layout/MainLayout';
import { motion } from 'framer-motion';

export function Round1FailScreen() {
    const { state, dispatch } = useAssessment();

    return (
        <MainLayout>
            <div style={{ textAlign: 'center' }}>
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring" }}
                >
                    <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>
                        Mission Failed
                    </h1>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>😕</div>

                    <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                        You scored <span style={{ color: 'var(--error)', fontWeight: 'bold' }}>{state.r1Score}/10</span>.
                    </p>

                    <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>
                        A minimum of 6 marks is required to proceed to the next round.<br />
                        Better luck next time!
                    </p>

                    <button
                        className="btn-primary"
                        onClick={() => dispatch({ type: 'ItIsBetterToReset' })} // Reset handled by reducer default logic or refresh
                        style={{ background: '#475569' }}
                    >
                        Try Again
                    </button>
                </motion.div>
            </div>
        </MainLayout>
    );
}
