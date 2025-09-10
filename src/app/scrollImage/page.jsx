'use client'
import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const images = [
  '/images/rr1.png','/images/rr2.png','/images/rr3.png','/images/rr4.png',
  '/images/rr5.png','/images/rr6.png','/images/rr7.png','/images/main.png',
  '/images/rr8.png','/images/rr9.png','/images/rr10.png','/images/rr11.png',
  '/images/rr12.png','/images/rr13.png','/images/rr14.png',
]
const MAIN_IMAGE_INDEX = 7
const COLUMNS = 5

export default function App() {
  const scrollRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ['start start', 'end end'],
  })

  // short spread window so it happens quickly (adjust endSpread to taste)
  const startSpread = 0
  const endSpread = 0.16

  // gap: compact (0) -> spread
  const gridGap = useTransform(scrollYProgress, [startSpread, endSpread], ['0px', '28px'])
  // main image shrink (wider mapping for smoother feeling)
  const mainImageWidth = useTransform(scrollYProgress, [0, 0.5], ['78%', '23%'])
  // small grid scale for subtle pop
  const gridScale = useTransform(scrollYProgress, [0, 1], [0.98, 1])
  // whole-grid opacity / fade-in while spreading
  const gridOpacity = useTransform(scrollYProgress, [startSpread * 0.2, endSpread], [0.6, 1])

  // overlay: starts dark, fades out during spread
  const overlayOpacity = useTransform(scrollYProgress, [startSpread, endSpread], [0.48, 0])

  // tile reveal opacity: keep tiles dim initially and bring to full after spread
  const tileOpacity = useTransform(
    scrollYProgress,
    [startSpread * 0.2, endSpread + 0.12],
    [0.18, 1]
  )

  // per-column stagger offsets + scale
  const baseOffsets = [-36, -8, -22, -6, -30]
  const baseScales = [0.92, 0.98, 0.95, 0.99, 0.93]

  // compute per-column y MotionValues
  const columnYs = baseOffsets.map((offset) =>
    useTransform(scrollYProgress, [startSpread, endSpread], [`${offset}px`, `${offset + 18}px`])
  )

  return (
    <div className="min-h-screen bg-black">
      <div ref={scrollRef} className="h-[300vh] relative">
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-visible">
          <div className="relative w-full h-full">
            {/* Grid behind main image */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{ scale: gridScale, opacity: gridOpacity }}
            >
              <motion.div
                className="grid"
                style={{
                  gridTemplateColumns: `repeat(${COLUMNS}, minmax(0, 1fr))`,
                  width: '66%',
                  gap: gridGap,
                  display: 'grid',
                }}
              >
                {images.map((src, i) => {
                  const col = i % COLUMNS
                  const itemScale = baseScales[col]
                  const hidden = i === MAIN_IMAGE_INDEX

                  return (
                    <motion.div
                      key={i}
                      className={hidden ? 'opacity-0' : 'opacity-100'}
                      style={{
                        y: columnYs[col],
                        scale: itemScale,
                        borderRadius: 18,
                        overflow: 'hidden',
                        transformOrigin: 'center top',
                        position: 'relative',
                        // overall tile opacity (dim -> visible)
                        opacity: tileOpacity,
                      }}
                    >
                      <img
                        src={src}
                        alt={`tile-${i}`}
                        className="w-full h-full object-cover block"
                        style={{ display: 'block' }}
                      />

                      {/* subtle black overlay that fades away */}
                      <motion.div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'rgba(0,0,0,1)',
                          pointerEvents: 'none',
                          opacity: overlayOpacity,
                        }}
                      />
                    </motion.div>
                  )
                })}
              </motion.div>
            </motion.div>

            {/* Main image on top */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 aspect-square z-40"
              style={{ width: mainImageWidth }}
            >
              <img
                src={images[MAIN_IMAGE_INDEX]}
                alt="main"
                className="w-full h-full object-center rounded-3xl shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
              />
            </motion.div>

            {/* Quick title that fades early */}
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center text-center z-50 pointer-events-none"
              style={{ opacity: useTransform(scrollYProgress, [0, 0.06], [1, 0]) }}
            >
              <h1 className="text-4xl md:text-6xl font-semibold text-white">Visual Journey</h1>
            </motion.div>
          </div>
        </div>
      </div>

      {/* footer */}
      <div className="h-screen flex flex-col items-center justify-center text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold">Discover More</h2>
        <p className="max-w-2xl mt-4 text-lg text-gray-300">
          Thank you for exploring the collection.
        </p>
      </div>
    </div>
  )
}
