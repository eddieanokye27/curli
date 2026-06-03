"use client"

import { motion } from "motion/react"
import { useState } from "react"

export function SpotlightCard({ children }: { children: React.ReactNode }) {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  })

  return (
    <motion.div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()

        setPosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        })
      }}
      className="relative overflow-hidden rounded-3xl border bg-card p-8"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background: `radial-gradient(
            250px circle at ${position.x}px ${position.y}px,
            rgba(255,255,255,.18),
            transparent 70%
          )`,
        }}
      />

      {children}
    </motion.div>
  )
}
