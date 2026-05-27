import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import {
  cpuData,
  deploymentEvents,
  latencyData,
} from "@/data/observability"

export default function ObservabilityPanel() {
  return (
    <div className="space-y-6">

      {/* Latency */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

        <p className="text-xs tracking-[0.3em] text-zinc-500">
          LATENCY TELEMETRY
        </p>

        <h2 className="mt-3 text-2xl font-semibold">
          Distributed Inference Latency
        </h2>

        <div className="mt-8 h-[260px]">

          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={latencyData}>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.05)"
              />

              <XAxis
                dataKey="time"
                stroke="#71717a"
              />

              <YAxis stroke="#71717a" />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="latency"
                stroke="#fbbf24"
                strokeWidth={3}
                dot={false}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* CPU */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

        <p className="text-xs tracking-[0.3em] text-zinc-500">
          RESOURCE UTILIZATION
        </p>

        <h2 className="mt-3 text-2xl font-semibold">
          Service CPU Consumption
        </h2>

        <div className="mt-8 h-[260px]">

          <ResponsiveContainer width="100%" height="100%">

            <BarChart data={cpuData}>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.05)"
              />

              <XAxis
                dataKey="service"
                stroke="#71717a"
              />

              <YAxis stroke="#71717a" />

              <Tooltip />

              <Bar
                dataKey="cpu"
                fill="#22d3ee"
                radius={[8, 8, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Deployments */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

        <p className="text-xs tracking-[0.3em] text-zinc-500">
          DEPLOYMENT EVENTS
        </p>

        <h2 className="mt-3 text-2xl font-semibold">
          Infrastructure Activity
        </h2>

        <div className="mt-8 space-y-4">

          {deploymentEvents.map((event) => (
            <div
              key={event.id}
              className="flex items-center justify-between rounded-xl border border-white/5 bg-black/20 p-4"
            >

              <div>

                <p className="font-medium text-white">
                  {event.service}
                </p>

                <p className="mt-1 text-sm text-zinc-500">
                  {event.time}
                </p>

              </div>

              <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-400">
                {event.status}
              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  )
}