"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ParallaxLayer } from "@/components/ParallaxLayer"
import { GlitchText } from "@/components/GlitchText"

export function ParallaxFeature() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      ref={ref}
      className="relative min-h-screen py-20 px-4 bg-black overflow-hidden"
    >
      {/* Background Layers with Parallax */}
      <ParallaxLayer speed={0.2} direction="down">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-neon-green rounded-full blur-3xl" />
        </div>
      </ParallaxLayer>

      <ParallaxLayer speed={0.4} direction="up">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-magenta rounded-full blur-3xl" />
        </div>
      </ParallaxLayer>

      {/* Glitch Cat Silhouette */}
      <ParallaxLayer speed={0.3} direction="down">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.05 } : { opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="text-[30rem] md:text-[40rem] font-black text-white select-none">
            🐱
          </div>
        </motion.div>
      </ParallaxLayer>

      {/* Content */}
      <div className="relative z-10 container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8"
        >
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold"
          >
            <GlitchText intensity="high" className="text-white">
              Automation That Moves With You
            </GlitchText>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl lg:text-3xl text-gray-400 font-light"
          >
            Workflow intelligence engineered for speed.
          </motion.p>

          {/* Feature Cards */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid md:grid-cols-3 gap-6 mt-16"
          >
            {[
              { title: "Lightning Fast", desc: "Real-time processing" },
              { title: "Intelligent", desc: "AI-powered decisions" },
              { title: "Scalable", desc: "Grows with you" },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: 0.8 + index * 0.1 }}
                className="p-6 rounded-lg border border-gray-800 bg-black/50 backdrop-blur-sm"
              >
                <h3 className="text-xl font-bold text-neon-green mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

