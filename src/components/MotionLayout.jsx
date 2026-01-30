import { motion } from 'framer-motion'
import BackButton from './BackButton'

export default function MotionLayout({ title, children }) {
    return (
        <div className="page max-h-screen">
            <BackButton />
            <h1>{title}</h1>
            <div className="content"
                style={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    padding: '1rem',
                    gap: '1rem',
                    marginTop: '-10rem',
                }}>

                <motion.div
                    className="motion-content"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    {children}
                </motion.div>
            </div>
        </div>
    )
}
