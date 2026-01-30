import * as motion from "motion/react-client"
import MotionLayout from "../../components/MotionLayout"

export default function Gestures() {
    return (
        <MotionLayout title="Gestures Motion">
            <motion.div
                whileHover={{
                    scale: 1.2,
                    rotate: 5,
                    backgroundColor: "#2BB95D",
                    transition: { duration: 0.2 },
                    
                }}
                whileTap={{
                    scale: 0.8,
                    rotate: -5,
                    backgroundColor: "#F22E2E",
                }}
                transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 17,
                }}
                style={box}
            />
        </MotionLayout>
    )
}

/**
 * ==============   Styles   ================
 */

const box = {
    width: 100,
    height: 100,
    backgroundColor: "#9911ff",
    borderRadius: 5,
    overflow: "visible",
}
