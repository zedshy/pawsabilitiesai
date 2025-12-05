"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface GlitchTextProps {
  children: React.ReactNode
  className?: string
  intensity?: "low" | "medium" | "high"
}

export function GlitchText({ 
  children, 
  className,
  intensity = "medium" 
}: GlitchTextProps) {
  const intensityMap = {
    low: { filter: "blur(0.5px)", x: 1, y: 1 },
    medium: { filter: "blur(1px)", x: 2, y: 2 },
    high: { filter: "blur(2px)", x: 3, y: 3 },
  }

  const currentIntensity = intensityMap[intensity]

  return (
    <motion.span
      className={cn("relative inline-block", className)}
      animate={{
        x: [0, -currentIntensity.x, currentIntensity.x, 0],
        y: [0, currentIntensity.y, -currentIntensity.y, 0],
      }}
      transition={{
        duration: 0.1,
        repeat: Infinity,
        repeatType: "reverse",
        repeatDelay: Math.random() * 2 + 1,
      }}
    >
      <span className="relative z-10">{children}</span>
      <span
        className="absolute inset-0 z-0 text-neon-green opacity-70"
        style={{
          clipPath: "inset(0 0 0 0)",
          animation: "glitch-text 0.3s infinite",
        }}
      >
        {children}
      </span>
      <span
        className="absolute inset-0 z-0 text-neon-magenta opacity-70"
        style={{
          clipPath: "inset(0 0 0 0)",
          animation: "glitch-text 0.3s infinite 0.1s",
        }}
      >
        {children}
      </span>
    </motion.span>
  )
}

