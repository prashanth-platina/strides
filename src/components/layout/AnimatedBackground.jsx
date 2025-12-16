import { motion } from 'framer-motion';

export function AnimatedBackground() {
    // Generate random floating orbs
    const orbs = [...Array(5)].map((_, i) => ({
        id: i,
        size: Math.random() * 300 + 100,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 20 + 10,
        delay: Math.random() * 5
    }));

    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden', zIndex: -1, pointerEvents: 'none' }}>
            {orbs.map((orb) => (
                <motion.div
                    key={orb.id}
                    style={{
                        position: 'absolute',
                        width: orb.size,
                        height: orb.size,
                        borderRadius: '50%',
                        background: `radial-gradient(circle, ${orb.id % 2 === 0 ? 'rgba(139, 92, 246, 0.15)' : 'rgba(16, 185, 129, 0.1)'} 0%, transparent 70%)`,
                        top: `${orb.y}%`,
                        left: `${orb.x}%`,
                        filter: 'blur(40px)',
                    }}
                    animate={{
                        x: [0, Math.random() * 100 - 50, 0],
                        y: [0, Math.random() * 100 - 50, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: orb.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: orb.delay
                    }}
                />
            ))}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to bottom, rgba(15, 23, 42, 0.5), rgba(15, 23, 42, 0.8))',
                backdropFilter: 'blur(20px)'
            }} />
        </div>
    );
}
