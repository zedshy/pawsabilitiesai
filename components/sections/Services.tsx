"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Workflow, 
  Globe, 
  Smartphone, 
  Bot, 
  Network 
} from "lucide-react"

const services = [
  {
    title: "N8N Workflow Automation",
    description: "Streamline your business processes with intelligent automation workflows that connect your tools and eliminate manual tasks.",
    icon: Workflow,
    color: "neon-green",
  },
  {
    title: "Custom Web Applications",
    description: "Build modern, scalable web applications tailored to your business needs with cutting-edge technologies.",
    icon: Globe,
    color: "neon-magenta",
  },
  {
    title: "Mobile App Builds",
    description: "Create powerful mobile experiences for iOS and Android that engage users and drive business growth.",
    icon: Smartphone,
    color: "neon-green",
  },
  {
    title: "AI Agent Workflows",
    description: "Leverage AI agents to automate complex decision-making processes and enhance your operational efficiency.",
    icon: Bot,
    color: "neon-magenta",
  },
  {
    title: "Systems & Backend Architecture",
    description: "Design robust, scalable backend systems that power your applications and support your business growth.",
    icon: Network,
    color: "neon-green",
  },
]

export function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section
      id="services"
      ref={ref}
      className="min-h-screen py-20 px-4 bg-gradient-to-b from-black to-gray-900"
    >
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-neon-green">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive solutions to transform your business operations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            const isHovered = hoveredIndex === index

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <Card
                  className={`
                    relative overflow-hidden border-2 transition-all duration-300
                    ${isHovered 
                      ? service.color === "neon-green"
                        ? "border-neon-green shadow-[0_0_30px_rgba(0,255,136,0.5)] bg-black/50"
                        : "border-neon-magenta shadow-[0_0_30px_rgba(255,0,255,0.5)] bg-black/50"
                      : "border-gray-800 bg-black/30"
                    }
                  `}
                >
                  {/* Glitch overlay on hover */}
                  {isHovered && (
                    <motion.div
                      className={`absolute inset-0 opacity-20 ${
                        service.color === "neon-green" ? "bg-neon-green" : "bg-neon-magenta"
                      }`}
                      animate={{
                        clipPath: [
                          "inset(0 0 0 0)",
                          "inset(20% 0 60% 0)",
                          "inset(40% 0 20% 0)",
                          "inset(60% 0 20% 0)",
                          "inset(80% 0 5% 0)",
                          "inset(0 0 0 0)",
                        ],
                      }}
                      transition={{
                        duration: 0.3,
                        repeat: Infinity,
                      }}
                    />
                  )}

                  <CardHeader>
                    <motion.div
                      animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`inline-flex p-3 rounded-lg mb-4 ${
                        service.color === "neon-green"
                          ? "bg-neon-green/20 text-neon-green"
                          : "bg-neon-magenta/20 text-neon-magenta"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>
                    <CardTitle className="text-white text-xl mb-2">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-400 mb-4">
                      {service.description}
                    </CardDescription>
                    <Button
                      variant={service.color === "neon-green" ? "neon" : "neon-magenta"}
                      size="sm"
                      className="w-full"
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

