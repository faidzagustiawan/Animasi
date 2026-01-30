"use client"

import { useAnimationFrame } from "motion/react"
import { useRef } from "react"
import MotionLayout from "../../components/MotionLayout"

export default function UseAnimationFrame() {
    const ref = useRef(null)

    useAnimationFrame((t) => {
        if (!ref.current) return

        const rotate = Math.sin(t / 10000) * 200
        const y = (1 + Math.sin(t / 1000)) * -50
        ref.current.style.transform = `translateY(${y}px) rotateX(${rotate}deg) rotateY(${rotate}deg)`
    })

    return (
        <MotionLayout title="Spinning 3D Cube">
            <div className="container">
                <div className="cube" ref={ref}>
                    <div className="side front" />
                    <div className="side left" />
                    <div className="side right" />
                <div className="side top" />
                <div className="side bottom" />
                <div className="side back" />
            </div>
            <StyleSheet />
        </div>
        </MotionLayout>
    )
}

/**
 * ==============   Styles   ================
 */
function StyleSheet() {
    return (
        <style>{`
            
        :root{
                --hue-1-transparent: rgba(220,50,47,0.8);
                --hue-2-transparent: rgba(38,139,210,0.8);
                --hue-3-transparent: rgba(42,161,152,0.8);
                --hue-4-transparent: rgba(133,153,0,0.8);
                --hue-5-transparent: rgba(211,54,130,0.8);
                --hue-6-transparent: rgba(108,113,196,0.8);
            }

            /* container center + perspective */
            .container {
                    perspective: 800px;
                    width: 200px;
                    height: 200px;
                    margin: 40px auto; /* pusat horizontal */
                    display: block;
            }

            .cube {
                    width: 200px;
                    height: 200px;
                    position: relative;
                    transform-style: preserve-3d;
                    /* sedikit initial rotation supaya kelihatan 3D dari awal */
                    transform: rotateX(20deg) rotateY(20deg);
                    transition: transform 0.1s linear;
            }

            .side {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    background-color: rgba(255,255,255,0.15); /* fallback */
                    opacity: 0.95;
                    box-shadow: 0 6px 18px rgba(0,0,0,0.25);
                    border: 1px solid rgba(0,0,0,0.08);
                }

            .front {
                    transform: rotateY(0deg) translateZ(100px);
                    background-color: var(--hue-1-transparent);
            }
            .right {
                    transform: rotateY(90deg) translateZ(100px);
                    background-color: var(--hue-2-transparent);
            }
            .back {
                    transform: rotateY(180deg) translateZ(100px);
                    background-color: var(--hue-3-transparent);
            }
            .left {
                    transform: rotateY(-90deg) translateZ(100px);
                    background-color: var(--hue-4-transparent);
            }
            .top {
                    transform: rotateX(90deg) translateZ(100px);
                    background-color: var(--hue-5-transparent);
            }
            .bottom {
                    transform: rotateX(-90deg) translateZ(100px);
                    background-color: var(--hue-6-transparent);
            }
    `}</style>
    )
}
