import { motion } from "motion/react"

export default function TapButton({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      whileTap={{ scale: 0.97 }}
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      {children}
    </motion.div>
  )
}
