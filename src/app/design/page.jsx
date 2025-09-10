"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export default function Design() {
  const stats = [
    { value: "11,000+", label: "Videos Edited" },
    { value: "54k+ Hour", label: "Client Time Saved" },
    { value: "22M+", label: "Organic Views Generated" },
    { value: "4h/Day", label: "Time Saved Per Client" },
  ]

  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  return (
    <div
      ref={containerRef}
      className="relative bg-white overflow-hidden px-4 sm:px-8 md:px-20 py-40 max-w-7xl mx-auto"
    >
      {/* Center Content */}
      <div className="relative z-10 min-h-[200vh]">
        {/* Sticky headline */}
        <div className="sticky top-32 flex flex-col items-center justify-center">
          <p className="text-xs sm:text-sm md:text-xl uppercase tracking-wider text-gray-900 mb-12 font-semibold">
            WE LET OUR WORK SPEAK FOR ITSELF
          </p>

          {/* Step by step stats */}
          <div className="space-y-24">
            {stats.map((item, i) => {
              // Control opacity for each step
              const start = i / stats.length
              const end = (i + 1) / stats.length

              const opacity = useTransform(scrollYProgress, [start, end], [0, 1])
              const y = useTransform(scrollYProgress, [start, end], [50, 0])

              return (
                <motion.div
                  key={i}
                  style={{ opacity, y }}
                  className="text-center"
                >
                  <h2 className="text-2xl sm:text-3xl md:text-6xl font-semibold text-gray-900">
                    {item.value}
                  </h2>
                  <p className="mt-2 text-gray-700 text-sm sm:text-base md:text-lg">
                    {item.label}
                  </p>
                  <hr className="border-gray-300 mt-2 max-w-3/4 mx-auto" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
