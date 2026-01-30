import { motion } from "framer-motion"
import MotionLayout from '../../components/MotionLayout'

export default function EnterAnimation() {
    return (
        <MotionLayout title="Enter Animation">
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
            transition={{
                duration: 0.4,
                scale: { type: "spring", visualDuration: 0.4, bounce: 4 },
            }}
            style={ball}
        />
        </MotionLayout>
    )
}

const ball = {
    width: 100,
    height: 100,
    backgroundColor: "#5686F5",
    borderRadius: "50%",
}