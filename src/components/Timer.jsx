import { motion } from 'framer-motion';

export function Timer({ time, totalTime }) {
    const progress = (time / totalTime) * 100;

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const isWarning = time < 60; // Less than 1 min
    const isCritical = time < 10; // Less than 10 sec

    return (
        <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '600' }}>
                <span style={{ color: 'var(--text-muted)' }}>Time Remaining</span>
                <span style={{ color: isCritical ? 'var(--error)' : isWarning ? '#fbbf24' : 'var(--text-main)' }}>
                    {formatTime(time)}
                </span>
            </div>
            <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                <motion.div
                    style={{
                        height: '100%',
                        background: isCritical ? 'var(--error)' : isWarning ? '#fbbf24' : 'var(--primary)'
                    }}
                    initial={{ width: '100%' }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, ease: 'linear' }}
                />
            </div>
        </div>
    );
}
