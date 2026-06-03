"use client"

import { motion } from "motion/react"

export function AnimatedBorderCard({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl p-px">
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-full"
        style={{
          background:
            "conic-gradient(from 0deg, transparent, white, transparent)",
        }}
      />

      <div className="relative rounded-3xl bg-background p-8">{children}</div>
    </div>
  )
}
