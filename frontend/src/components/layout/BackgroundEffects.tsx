import { motion } from "framer-motion"

export default function BackgroundEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">

      {/* Top Glow */}
      <motion.div
        animate={{
          opacity: [0.4, 0.7, 0.4],
          scale: [1, 1.1, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
        }}
        className="absolute left-[-200px] top-[-200px] h-[600px] w-[600px] rounded-full bg-amber-400/10 blur-[140px]"
      />

      {/* Bottom Glow */}
      <motion.div
        animate={{
          opacity: [0.3, 0.5, 0.3],
          scale: [1, 1.08, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
        }}
        className="absolute bottom-[-250px] right-[-200px] h-[700px] w-[700px] rounded-full bg-cyan-400/10 blur-[160px]"
      />

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Scanline */}
      <motion.div
        animate={{
          y: ["-10%", "110%"],
        }}
        transition={{
          repeat: Infinity,
          duration: 7,
          ease: "linear",
        }}
        className="absolute left-0 right-0 h-[120px] bg-gradient-to-b from-transparent via-amber-400/5 to-transparent blur-2xl"
      />

    </div>
  )
}