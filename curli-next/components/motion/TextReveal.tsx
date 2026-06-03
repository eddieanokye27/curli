"use client"

import { motion } from "motion/react"

export function TextReveal({ children }: { children: string }) {
  const words = children.split(" ")

  return (
    <div className="flex flex-wrap gap-2 overflow-hidden">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{
            opacity: 0,
            y: 30,
            filter: "blur(8px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          viewport={{ once: true }}
          transition={{
            delay: i * 0.08,
            duration: 0.5,
          }}
        >
          {word}
        </motion.span>
      ))}
    </div>
  )
}
