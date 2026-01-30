"use client"

import { frame, motion, useSpring } from "motion/react"
import { useEffect, useRef } from "react"
import MotionLayout from '../../components/MotionLayout'

export default function FollowPointer() {
    const ref = useRef(null)
    const { x, y } = useFollowPointer(ref)

    return (
        <MotionLayout title="Follow Pointer">
                <motion.div ref={ref} style={{ ...ball, position: 'absolute', x, y }} />
        </MotionLayout>
    )
}

const spring = { damping: 6, stiffness: 50, restDelta: 0.001 }

export function useFollowPointer(ref) {
    const x = useSpring(0, spring)
    const y = useSpring(0, spring)

    useEffect(() => {
        if (!ref.current) return

        const handlePointerMove = ({ clientX, clientY }) => {
            const element = ref.current
            if (!element) return

            frame.read(() => {
                x.set(clientX - element.offsetLeft - element.offsetWidth / 2)
                y.set(clientY - element.offsetTop - element.offsetHeight / 2)
            })
        }

        window.addEventListener("pointermove", handlePointerMove)
        return () => window.removeEventListener("pointermove", handlePointerMove)
    }, [ref])

    return { x, y }
}

/**
 * ==============   Styles   ================
 */

const ball = {
    width: 100,
    height: 100,
    backgroundColor: "#ff0088",
    borderRadius: "50%",
}
