"use client"

import { animate, motion, useMotionValue, useTransform } from "motion/react"
import { useEffect } from "react"
import MotionLayout from "../../components/MotionLayout"

export default function HTMLContent() {
    const count = useMotionValue(0)
    const rounded = useTransform(() => Math.round(count.get()))

    useEffect(() => {
        const controls = animate(count, 100, { duration: 1 })
        return () => controls.stop()
    }, [])

    return (
        <MotionLayout title="Count Motion">
            <motion.pre style={text}>{rounded}</motion.pre>
        </MotionLayout>
    )
}

/**
 * ==============   Styles   ================
 */

const text = {
    fontSize: 64,
    color: "#8df0cc",
}
