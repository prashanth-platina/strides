import { MainLayout } from '../components/layout/MainLayout';
import { useAssessment } from '../context/AssessmentContext';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useEffect } from 'react';

export function FinalSuccessScreen() {
    const { state } = useAssessment();

    useEffect(() => {
        const duration = 3000;
        const end = Date.now() + duration;

        const frame = () => {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#8b5cf6', '#10b981']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#8b5cf6', '#10b981']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        };
        frame();
    }, []);

    return (
        <MainLayout>
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🏆</div>
                    <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
                        Assessment Complete!
                    </h1>

                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '500px', margin: '0 auto 3rem' }}>
                        Congratulations, you have successfully cleared both rounds.
                        <br />
                        Your technical proficiency has been verified.
                    </p>

                    <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginBottom: '3rem' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', minWidth: '150px' }}>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Round 1</div>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>{state.r1Score}/10</div>
                        </div>
                        <div className="glass-panel" style={{ padding: '1.5rem', minWidth: '150px' }}>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Round 2</div>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--success)' }}>Pass</div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <button
                            className="btn-primary"
                            onClick={() => {
                                const data = {
                                    name: state.userDetails.name,
                                    email: state.userDetails.email,
                                    r1Score: state.r1Score,
                                    r2Status: 'Passed',
                                    startTime: state.userDetails.startTime,
                                    endTime: state.userDetails.endTime,
                                    r1Answers: state.r1Answers,
                                    r2Solved: state.r2Solved
                                };
                                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                                const url = URL.createObjectURL(blob);
                                const a = document.createElement('a');
                                a.href = url;
                                a.download = `assessment_result_${state.userDetails.name.replace(/\s/g, '_')}.json`;
                                a.click();
                            }}
                        >
                            Download JSON Result
                        </button>

                        <button
                            className="btn-secondary"
                            onClick={() => {
                                const headers = ["Name", "Email", "R1_Score", "R2_Status", "Start_Time", "End_Time"];
                                const row = [
                                    `"${state.userDetails.name}"`,
                                    `"${state.userDetails.email}"`,
                                    state.r1Score,
                                    "Passed",
                                    `"${state.userDetails.startTime}"`,
                                    `"${state.userDetails.endTime}"`
                                ];
                                const csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n" + row.join(",");
                                const encodedUri = encodeURI(csvContent);
                                const a = document.createElement('a');
                                a.href = encodedUri;
                                a.download = `assessment_result_${state.userDetails.name.replace(/\s/g, '_')}.csv`;
                                a.click();
                            }}
                        >
                            Download CSV Report
                        </button>
                    </div>
                </motion.div>
            </div>
        </MainLayout>
    );
}
