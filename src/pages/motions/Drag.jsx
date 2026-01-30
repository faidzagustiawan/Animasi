import { motion } from 'framer-motion'
import MotionLayout from '../../components/MotionLayout'

export default function DragMotion() {
    return (
        <MotionLayout title="Drag Motion">
            <motion.div
                drag
                dragConstraints={{
                    top: -400,
                    left: -700,
                    right: 700,
                    bottom: 200,
                }}
                whileDrag={{ scale: 1.5, rotate: 1000, }}
                style={box}
            />
        </MotionLayout>
    )
}


const box = {
    width: 100,
    height: 100,
    backgroundColor: "#dd00ee",
    borderRadius: 10,
}
