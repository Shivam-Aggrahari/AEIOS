import { motion } from "framer-motion"

import { agents } from "@/data/agents"

export default function AgentGrid() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <div className="mb-8">

        <p className="text-xs tracking-[0.3em] text-zinc-500">
          AUTONOMOUS AGENTS
        </p>

        <h2 className="mt-3 text-2xl font-semibold text-white">
          AI Orchestration Layer
        </h2>

      </div>

      <div className="grid gap-5">

        {agents.map((agent) => {
          const statusColor = {
            active: "bg-emerald-400",
            warning: "bg-amber-400",
            offline: "bg-red-500",
          }

          return (
            <motion.div
              key={agent.id}
              whileHover={{
                scale: 1.02,
              }}
              className="rounded-2xl border border-white/10 bg-black/20 p-5"
            >

              <div className="flex items-center justify-between">

                <div>

                  <div className="flex items-center gap-3">

                    <div
                      className={`h-3 w-3 rounded-full ${statusColor[agent.status]} animate-pulse`}
                    />

                    <h3 className="text-lg font-semibold text-white">
                      {agent.name}
                    </h3>

                  </div>

                  <p className="mt-2 text-sm text-zinc-400">
                    {agent.tasks}
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-sm text-zinc-500">
                    Queue
                  </p>

                  <p className="text-2xl font-bold text-white">
                    {agent.queue}
                  </p>

                </div>

              </div>

              {/* Resource Bars */}
              <div className="mt-6 space-y-4">

                <div>

                  <div className="mb-2 flex justify-between text-sm">

                    <span className="text-zinc-400">
                      CPU
                    </span>

                    <span className="text-white">
                      {agent.cpu}%
                    </span>

                  </div>

                  <div className="h-2 rounded-full bg-zinc-900">

                    <div
                      className="h-2 rounded-full bg-amber-400"
                      style={{
                        width: `${agent.cpu}%`,
                      }}
                    />

                  </div>

                </div>

                <div>

                  <div className="mb-2 flex justify-between text-sm">

                    <span className="text-zinc-400">
                      Memory
                    </span>

                    <span className="text-white">
                      {agent.memory}%
                    </span>

                  </div>

                  <div className="h-2 rounded-full bg-zinc-900">

                    <div
                      className="h-2 rounded-full bg-cyan-400"
                      style={{
                        width: `${agent.memory}%`,
                      }}
                    />

                  </div>

                </div>

              </div>

            </motion.div>
          )
        })}

      </div>

    </div>
  )
}