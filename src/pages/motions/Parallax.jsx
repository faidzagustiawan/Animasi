"use client"

import { motion, useScroll, useSpring, useTransform } from "motion/react"
import { useRef } from "react"
import MotionLayout from "../../components/MotionLayout"

export default function Parallax() {
    const items = [1, 2, 3, 4, 5]
    const containerRef = useRef(null)

    // scroll progress for the tall container
    const { scrollYProgress } = useScroll({ target: containerRef })

    // translateX the horizontal group from 0 to -(items.length - 1) * 100vw
    const x = useTransform(
        scrollYProgress,
        [0, 1],
        ["0vw", `-${(items.length - 1) * 100}vw`]
    )

    // progress bar
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    })

    return (
        <MotionLayout title="Lines of London">
            <article id="gallery">
                <header>
                    <h2>Lines of London</h2>
                </header>

                <section className="img-group-container" ref={containerRef}>
                    <div>
                        <motion.ul className="img-group" style={{ x }}>
                            {items.map((i) => (
                                <li key={i} className="img-container">
                                    <img src={`/parallax/${i}.jpg`} alt={`#00${i}`} />
                                    <h3>{`#00${i}`}</h3>
                                </li>
                            ))}
                        </motion.ul>
                    </div>
                </section>

                <footer>
                    <p>
                        Photos by{" "}
                        <a target="_blank" rel="noreferrer" href="https://twitter.com/mattgperry">
                            Matt Perry
                        </a>
                    </p>
                </footer>

                <motion.div className="progress" style={{ scaleX }} />

                <StyleSheet />
            </article>
        </MotionLayout>
    )
}

/**
 * ==============   Styles   ================
 */

function StyleSheet() {
    return (
        <style>{`
        #gallery {
            width: 98vw;
        }

        #gallery h3 {
            font-family: "Azeret Mono", monospace;
        }

        #gallery header,
        #gallery footer {
            height: 70vh;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .img-group-container {
            height: 500vh;
            position: relative;
        }

        .img-group-container > div {
            position: sticky;
            top: 0;
            overflow: hidden;
            height: 100vh;
        }

        .img-group {
            display: flex;
        }

        .img-container {
            display: flex;
            width: 100vw;
            height: 100vh;
            flex: 0 0 auto;
            align-items: center;
            justify-content: center;
            flex-direction: column;
        }

        #gallery header h2 {
            font-size: 56px;
            font-weight: 700;
            letter-spacing: -3px;
            line-height: 1.2;
            text-align: center;
            margin: 0;
        }

        .img-container h3 {
            margin: 0;
            font-size: 50px;
            font-weight: 700;
            letter-spacing: -3px;
            line-height: 1.2;
            position: relative;
            bottom: 30px;
            display: inline-block;
        }

        .img-container img {
            width: 300px;
            height: 400px;
        }

        .progress {
            position: fixed;
            left: 0;
            right: 0;
            height: 5px;
            background: #9911ff;
            bottom: 50px;
            transform: scaleX(0);
            transform-origin: left center;
        }
    `}</style>
    )
}
