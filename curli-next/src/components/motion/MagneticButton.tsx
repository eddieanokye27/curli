"use client"

import { motion } from "motion/react"
import { useRef } from "react"

export function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()

    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    ref.current.animate(
      {
        transform: `translate(${x * 0.15}px, ${y * 0.15}px)`,
      },
      {
        duration: 300,
        fill: "forwards",
      }
    )
  }

  function handleMouseLeave() {
    if (!ref.current) return

    ref.current.animate(
      {
        transform: "translate(0px,0px)",
      },
      {
        duration: 500,
        fill: "forwards",
      }
    )
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {children}
    </motion.div>
  )
}
