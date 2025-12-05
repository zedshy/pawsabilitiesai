"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ParallaxLayer } from "@/components/ParallaxLayer"

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="about"
      ref={ref}
      className="min-h-screen py-20 px-4 bg-black"
    >
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Cat Artwork Image */}
          <ParallaxLayer speed={0.3} direction="up">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-square rounded-lg overflow-hidden border-2 border-neon-green/30"
            >
              <img
                src="/images/cat-artwork.png"
                alt="PawsAbilities AI Cat Artwork"
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback to placeholder if image not found
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                  const parent = target.parentElement
                  if (parent) {
                    parent.innerHTML = `
                      <div class="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-neon-green/10 to-neon-magenta/10">
                        <p class="text-gray-500 text-lg">Future Cat Artwork</p>
                      </div>
                      <div class="absolute inset-0 opacity-20 bg-gradient-to-r from-neon-green/20 via-transparent to-neon-magenta/20 animate-pulse"></div>
                    `
                  }
                }}
              />
              {/* Glitch effect overlay */}
              <div className="absolute inset-0 opacity-20 bg-gradient-to-r from-neon-green/20 via-transparent to-neon-magenta/20 animate-pulse pointer-events-none" />
            </motion.div>
          </ParallaxLayer>

          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About <span className="text-neon-green">PawsAbilities AI</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              PawsAbilities AI exists to unlock new dimensions of human and digital capability. 
              We help businesses automate intelligently, build seamlessly, and scale effortlessly 
              through AI-powered workflows, modern Web/Mobile applications, and next-generation 
              process design.
            </p>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              Our mission is to transform the way organizations operate by combining cutting-edge 
              AI automation with elegant, scalable software solutions. We believe that technology 
              should enhance human potential, not replace it.
            </p>
            <div className="pt-4">
              <div className="inline-block border-l-4 border-neon-green pl-4">
                <p className="text-neon-green font-semibold text-lg">
                  "Where Glitch Becomes Growth"
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

