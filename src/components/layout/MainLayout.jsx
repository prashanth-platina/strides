import { motion } from 'framer-motion';

export function MainLayout({ children, className = '' }) {
    return (
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '1rem' }}>
            <motion.main
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`glass-panel ${className}`}
                style={{ width: '100%', maxWidth: '800px', padding: '2.5rem', position: 'relative', overflow: 'hidden' }}
            >
                {children}
            </motion.main>
        </div>
    );
}
