import { motion } from "framer-motion"

const nodes = [
  {
    name: "API Gateway",
    top: "10%",
    left: "45%",
    color: "bg-cyan-400",
  },
  {
    name: "AI Orchestrator",
    top: "35%",
    left: "20%",
    color: "bg-amber-400",
  },
  {
    name: "Kubernetes Cluster",
    top: "35%",
    left: "70%",
    color: "bg-emerald-400",
  },
  {
    name: "PostgreSQL",
    top: "70%",
    left: "25%",
    color: "bg-blue-400",
  },
  {
    name: "Redis Queue",
    top: "70%",
    left: "70%",
    color: "bg-orange-400",
  },
]

export default function InfrastructureMap() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl h-[500px]">

      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] text-zinc-500">
          DISTRIBUTED INFRASTRUCTURE
        </p>

        <h2 className="mt-3 text-2xl font-semibold text-white">
          System Topology
        </h2>
      </div>

      {/* Connection Lines */}
      <svg className="absolute inset-0 h-full w-full">

        <line
          x1="50%"
          y1="18%"
          x2="28%"
          y2="42%"
          stroke="rgba(251,191,36,0.3)"
          strokeWidth="2"
        />

        <line
          x1="50%"
          y1="18%"
          x2="75%"
          y2="42%"
          stroke="rgba(34,211,238,0.3)"
          strokeWidth="2"
        />

        <line
          x1="28%"
          y1="42%"
          x2="30%"
          y2="75%"
          stroke="rgba(16,185,129,0.3)"
          strokeWidth="2"
        />

        <line
          x1="75%"
          y1="42%"
          x2="72%"
          y2="75%"
          stroke="rgba(249,115,22,0.3)"
          strokeWidth="2"
        />

      </svg>

      {/* Nodes */}
      {nodes.map((node) => (
        <motion.div
          key={node.name}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 0.5,
          }}
          className="absolute"
          style={{
            top: node.top,
            left: node.left,
            transform: "translate(-50%, -50%)",
          }}
        >

          <motion.div
            animate={{
              boxShadow: [
                "0 0 0px rgba(255,255,255,0)",
                "0 0 25px rgba(251,191,36,0.35)",
                "0 0 0px rgba(255,255,255,0)",
              ],
            }}
            transition={{
              repeat: Infinity,
              duration: 2.5,
            }}
            className="rounded-2xl border border-white/10 bg-black/40 px-6 py-5 backdrop-blur-xl"
          >

            <div className="flex items-center gap-3">

              <div
                className={`h-3 w-3 rounded-full ${node.color}`}
              />

              <span className="text-sm text-white">
                {node.name}
              </span>

            </div>

          </motion.div>

        </motion.div>
      ))}

    </div>
  )
}