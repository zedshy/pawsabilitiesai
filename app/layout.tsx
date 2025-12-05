import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "PawsAbilities AI - AI Automation & App Development",
  description: "Unlock new dimensions of human and digital capability. AI-powered workflows, modern Web/Mobile applications, and next-generation process design.",
  keywords: ["AI Automation", "App Development", "N8N", "Workflow Automation", "Web Development", "Mobile Apps"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}

