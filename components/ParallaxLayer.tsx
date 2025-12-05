"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { cn } from "@/lib/utils"

interface ParallaxLayerProps {
  children: React.ReactNode
  speed?: number
  className?: string
  direction?: "up" | "down"
}

export function ParallaxLayer({
  children,
  speed = 0.5,
  className,
  direction = "down",
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "down" ? [0, 100 * speed] : [100 * speed, 0]
  )

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={cn("relative", className)}
    >
      {children}
    </motion.div>
  )
}

