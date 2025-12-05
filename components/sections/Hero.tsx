"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { GlitchText } from "@/components/GlitchText"
import { ChevronDown } from "lucide-react"

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const movementTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 700 }
  const x = useSpring(useTransform(mouseX, [-0.5, 0.5], [-50, 50]), springConfig)
  const y = useSpring(useTransform(mouseY, [-0.5, 0.5], [-50, 50]), springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current && videoRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        
        const normalizedX = (e.clientX - centerX) / rect.width
        const normalizedY = (e.clientY - centerY) / rect.height
        
        mouseX.set(normalizedX)
        mouseY.set(normalizedY)

        // Play video when cursor moves
        if (videoRef.current.paused) {
          videoRef.current.play().catch(() => {
            // Handle autoplay restrictions
          })
        }

        // Clear existing timeout
        if (movementTimeoutRef.current) {
          clearTimeout(movementTimeoutRef.current)
        }

        // Pause video after 1 second of no movement
        movementTimeoutRef.current = setTimeout(() => {
          if (videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause()
          }
        }, 1000)
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      if (movementTimeoutRef.current) {
        clearTimeout(movementTimeoutRef.current)
      }
    }
  }, [mouseX, mouseY])

  const scrollToNext = () => {
    const nextSection = document.getElementById("about")
    nextSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Video Background */}
      <motion.div
        style={{ x, y }}
        className="absolute inset-0 z-0"
      >
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-110"
        >
          <source src="/video/glitch-cat.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </motion.div>

      {/* Dark Overlay Gradient */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />

      {/* Glitch Shader Overlay */}
      <motion.div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background: `
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(0, 255, 136, 0.03) 2px,
              rgba(0, 255, 136, 0.03) 4px
            )
          `,
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-30 text-center px-4 max-w-5xl mx-auto"
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
        >
          <GlitchText intensity="high" className="text-white">
            Unleash Your PawsAbilities.
          </GlitchText>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-12 font-light"
        >
          Where Glitch Becomes Growth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            size="lg"
            variant="neon"
            className="text-lg px-8 py-6"
            onClick={() => {
              const contact = document.getElementById("contact")
              contact?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            Book a Discovery Call
          </Button>
          <Button
            size="lg"
            variant="neon-magenta"
            className="text-lg px-8 py-6"
            onClick={() => {
              const services = document.getElementById("services")
              services?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            Explore Services
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll Down Arrow */}
      <motion.button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 text-white hover:text-neon-green transition-colors"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </motion.button>
    </section>
  )
}

